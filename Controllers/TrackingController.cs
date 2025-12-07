using Microsoft.AspNetCore.Mvc;
using WarriorPlusAffiliate.Data;
using WarriorPlusAffiliate.Models.Entities;

namespace WarriorPlusAffiliate.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TrackingController : ControllerBase
{
    private readonly AffiliateDbContext _context;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public TrackingController(AffiliateDbContext context, IHttpContextAccessor httpContextAccessor)
    {
        _context = context;
        _httpContextAccessor = httpContextAccessor;
    }

    /// <summary>
    /// Track affiliate click
    /// </summary>
    [HttpPost("click")]
    public async Task<IActionResult> TrackClick([FromBody] ClickRequest request)
    {
        try
        {
            var httpContext = _httpContextAccessor.HttpContext;
            if (httpContext == null)
                return BadRequest(new { success = false, error = new { message = "Invalid request context" } });

            var clickTracking = new ClickTracking
            {
                ProductId = request.ProductId,
                ProductSlug = request.ProductSlug,
                Source = request.Source ?? "unknown",
                SourcePage = request.SourcePage,
                Campaign = request.Campaign,
                Medium = request.Medium,
                IpAddress = httpContext.Connection.RemoteIpAddress?.ToString(),
                UserAgent = httpContext.Request.Headers["User-Agent"].ToString(),
                Referer = httpContext.Request.Headers["Referer"].ToString(),
                SessionId = httpContext.Session?.Id,
                ClickedAt = DateTime.UtcNow
            };

            _context.ClickTracking.Add(clickTracking);

            // Increment product click count if product ID provided
            if (request.ProductId.HasValue)
            {
                var product = await _context.Products.FindAsync(request.ProductId.Value);
                if (product != null)
                {
                    product.ClickCount++;
                }
            }

            await _context.SaveChangesAsync();

            return Ok(new { success = true, message = "Click tracked successfully" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }
}

public class ClickRequest
{
    public int? ProductId { get; set; }
    public string? ProductSlug { get; set; }
    public string? Source { get; set; }
    public string? SourcePage { get; set; }
    public string? Campaign { get; set; }
    public string? Medium { get; set; }
}
