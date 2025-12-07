using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using WarriorPlusAffiliate.Data;

namespace WarriorPlusAffiliate.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AffiliateDbContext _context;
    private readonly IConfiguration _configuration;

    public AuthController(AffiliateDbContext context, IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    /// <summary>
    /// Login endpoint - returns JWT token
    /// </summary>
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        try
        {
            // Find user by username or email
            var user = await _context.Users
                .FirstOrDefaultAsync(u =>
                    (u.Username == request.UsernameOrEmail || u.Email == request.UsernameOrEmail)
                    && u.IsActive);

            if (user == null)
                return Unauthorized(new { success = false, error = new { message = "Invalid credentials" } });

            // Verify password (simplified - in production use BCrypt)
            // For now, checking if password matches (you should use BCrypt.Net.BCrypt.Verify)
            bool isPasswordValid = VerifyPassword(request.Password, user.PasswordHash);

            if (!isPasswordValid)
            {
                user.FailedLoginAttempts++;
                if (user.FailedLoginAttempts >= 5)
                {
                    user.LockedUntil = DateTime.UtcNow.AddMinutes(30);
                }
                await _context.SaveChangesAsync();

                return Unauthorized(new { success = false, error = new { message = "Invalid credentials" } });
            }

            // Check if account is locked
            if (user.LockedUntil.HasValue && user.LockedUntil > DateTime.UtcNow)
            {
                return Unauthorized(new
                {
                    success = false,
                    error = new
                    {
                        message = $"Account is locked until {user.LockedUntil.Value}. Too many failed login attempts."
                    }
                });
            }

            // Generate JWT token
            var token = GenerateJwtToken(user);

            // Update user login info
            user.LastLoginAt = DateTime.UtcNow;
            user.LastLoginIp = HttpContext.Connection.RemoteIpAddress?.ToString();
            user.LoginCount++;
            user.FailedLoginAttempts = 0;
            user.LockedUntil = null;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                success = true,
                data = new
                {
                    token,
                    expiresIn = 3600,
                    user = new
                    {
                        user.Id,
                        user.Username,
                        user.Email,
                        user.FirstName,
                        user.LastName,
                        user.Role,
                        user.AvatarUrl
                    }
                }
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    private string GenerateJwtToken(Models.Entities.User user)
    {
        var jwtSecret = _configuration["JwtSettings:Secret"] ?? throw new InvalidOperationException("JWT secret not configured");
        var jwtIssuer = _configuration["JwtSettings:Issuer"];
        var jwtAudience = _configuration["JwtSettings:Audience"];
        var expirationMinutes = int.Parse(_configuration["JwtSettings:ExpirationMinutes"] ?? "60");

        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret));
        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Username),
            new Claim(JwtRegisteredClaimNames.Email, user.Email),
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Username),
            new Claim(ClaimTypes.Role, user.Role),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var token = new JwtSecurityToken(
            issuer: jwtIssuer,
            audience: jwtAudience,
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(expirationMinutes),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    private bool VerifyPassword(string password, string passwordHash)
    {
        // SIMPLIFIED VERSION - In production, use BCrypt:
        // return BCrypt.Net.BCrypt.Verify(password, passwordHash);

        // For now, just check if they match (NOT SECURE - FOR DEVELOPMENT ONLY)
        // You should seed users with BCrypt hashed passwords
        return password == passwordHash || BCrypt.Net.BCrypt.Verify(password, passwordHash);
    }
}

public class LoginRequest
{
    public string UsernameOrEmail { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}
