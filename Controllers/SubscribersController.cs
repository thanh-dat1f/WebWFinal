using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WarriorPlusAffiliate.Data;
using WarriorPlusAffiliate.Models.Entities;

namespace WarriorPlusAffiliate.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SubscribersController : ControllerBase
{
    private readonly AffiliateDbContext _context;

    public SubscribersController(AffiliateDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Subscribe to newsletter
    /// </summary>
    [HttpPost]
    public async Task<IActionResult> Subscribe([FromBody] SubscribeRequest request)
    {
        try
        {
            // Check if email already exists
            var existing = await _context.Subscribers
                .FirstOrDefaultAsync(s => s.Email == request.Email);

            if (existing != null)
            {
                if (existing.Status == "Active")
                    return BadRequest(new { success = false, error = new { message = "Email already subscribed" } });

                // Reactivate if previously unsubscribed
                existing.Status = "Pending";
                existing.IsActive = true;
                existing.CreatedAt = DateTime.UtcNow;
            }
            else
            {
                var subscriber = new Subscriber
                {
                    Email = request.Email,
                    FirstName = request.FirstName,
                    LastName = request.LastName,
                    Source = request.Source ?? "website",
                    Status = "Pending",
                    IsConfirmed = false,
                    ConfirmationToken = Guid.NewGuid().ToString(),
                    UnsubscribeToken = Guid.NewGuid().ToString()
                };

                _context.Subscribers.Add(subscriber);
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                success = true,
                message = "Successfully subscribed! Please check your email to confirm."
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }
}

public class SubscribeRequest
{
    public string Email { get; set; } = string.Empty;
    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public string? Source { get; set; }
}
