using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WarriorPlusAffiliate.Data;

namespace WarriorPlusAffiliate.Controllers.Admin;

[Authorize(Roles = "Admin,Editor")]
[ApiController]
[Route("api/admin/[controller]")]
public class AnalyticsController : ControllerBase
{
    private readonly AffiliateDbContext _context;

    public AnalyticsController(AffiliateDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Get dashboard overview statistics
    /// </summary>
    [HttpGet("overview")]
    public async Task<IActionResult> GetOverview([FromQuery] int days = 30)
    {
        try
        {
            var dateFrom = DateTime.UtcNow.AddDays(-days);

            // Flatten the response to match dashboard JavaScript expectations
            var totalProducts = await _context.Products.CountAsync();
            var activeProducts = await _context.Products.CountAsync(p => p.IsPublished);
            var totalSubscribers = await _context.Subscribers.CountAsync();
            var activeSubscribers = await _context.Subscribers.CountAsync(s => s.Status == "Active");
            var totalPosts = await _context.BlogPosts.CountAsync();
            var publishedPosts = await _context.BlogPosts.CountAsync(bp => bp.IsPublished);
            var totalClicks = await _context.ClickTracking.CountAsync(ct => ct.ClickedAt >= dateFrom);

            var stats = new
            {
                totalProducts,
                activeProducts,
                totalSubscribers,
                activeSubscribers,
                totalPosts,
                publishedPosts,
                totalClicks,
                totalViews = await _context.BlogPosts.SumAsync(bp => bp.ViewCount),
                clicksToday = await _context.ClickTracking.CountAsync(ct => ct.ClickedAt.Date == DateTime.UtcNow.Date)
            };

            return Ok(new { success = true, data = stats });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Get top performing products
    /// </summary>
    [HttpGet("top-products")]
    public async Task<IActionResult> GetTopProducts([FromQuery] int limit = 10, [FromQuery] int days = 30)
    {
        try
        {
            var dateFrom = DateTime.UtcNow.AddDays(-days);

            var topProducts = await _context.Products
                .Where(p => p.IsPublished)
                .Select(p => new
                {
                    p.Id,
                    productName = p.Name,
                    vendorName = p.VendorName,
                    p.Slug,
                    p.Price,
                    p.Rating,
                    p.ViewCount,
                    p.ClickCount,
                    clicks = _context.ClickTracking
                        .Count(ct => ct.ProductId == p.Id && ct.ClickedAt >= dateFrom),
                    conversionRate = p.ClickCount > 0 ? (p.TotalSales * 100.0 / p.ClickCount) : 0,
                    BonusCount = p.ProductBonuses.Count
                })
                .OrderByDescending(p => p.clicks)
                .ThenByDescending(p => p.ClickCount)
                .Take(limit)
                .ToListAsync();

            return Ok(new { success = true, data = topProducts });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Get traffic sources breakdown
    /// </summary>
    [HttpGet("traffic-sources")]
    public async Task<IActionResult> GetTrafficSources([FromQuery] int days = 30)
    {
        try
        {
            var dateFrom = DateTime.UtcNow.AddDays(-days);

            var sources = await _context.ClickTracking
                .Where(ct => ct.ClickedAt >= dateFrom)
                .GroupBy(ct => ct.Source)
                .Select(g => new
                {
                    source = g.Key,
                    clicks = g.Count(),
                    UniqueProducts = g.Where(ct => ct.ProductId != null).Select(ct => ct.ProductId).Distinct().Count()
                })
                .OrderByDescending(x => x.clicks)
                .ToListAsync();

            return Ok(new { success = true, data = sources });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Get daily clicks trend
    /// </summary>
    [HttpGet("daily-clicks")]
    public async Task<IActionResult> GetDailyClicks([FromQuery] int days = 30)
    {
        try
        {
            var dateFrom = DateTime.UtcNow.AddDays(-days).Date;

            var dailyClicks = await _context.ClickTracking
                .Where(ct => ct.ClickedAt >= dateFrom)
                .GroupBy(ct => ct.ClickedAt.Date)
                .Select(g => new
                {
                    date = g.Key,
                    clicks = g.Count()
                })
                .OrderBy(x => x.date)
                .ToListAsync();

            return Ok(new { success = true, data = dailyClicks });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Get product-specific analytics
    /// </summary>
    [HttpGet("product/{id}")]
    public async Task<IActionResult> GetProductAnalytics(int id, [FromQuery] int days = 30)
    {
        try
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null)
                return NotFound(new { success = false, error = new { message = "Product not found" } });

            var dateFrom = DateTime.UtcNow.AddDays(-days);

            var analytics = new
            {
                ProductInfo = new
                {
                    product.Id,
                    product.Name,
                    product.Price,
                    product.Rating,
                    product.TotalReviews
                },
                OverallStats = new
                {
                    product.ViewCount,
                    product.ClickCount,
                    product.TotalSales,
                    ConversionRate = product.ClickCount > 0 ? (product.TotalSales * 100.0 / product.ClickCount) : 0
                },
                RecentActivity = new
                {
                    ClicksInPeriod = await _context.ClickTracking
                        .CountAsync(ct => ct.ProductId == id && ct.ClickedAt >= dateFrom),
                    DailyClicks = await _context.ClickTracking
                        .Where(ct => ct.ProductId == id && ct.ClickedAt >= dateFrom)
                        .GroupBy(ct => ct.ClickedAt.Date)
                        .Select(g => new { Date = g.Key, Clicks = g.Count() })
                        .OrderBy(x => x.Date)
                        .ToListAsync(),
                    TopSources = await _context.ClickTracking
                        .Where(ct => ct.ProductId == id && ct.ClickedAt >= dateFrom)
                        .GroupBy(ct => ct.Source)
                        .Select(g => new { Source = g.Key, Clicks = g.Count() })
                        .OrderByDescending(x => x.Clicks)
                        .Take(5)
                        .ToListAsync()
                }
            };

            return Ok(new { success = true, data = analytics });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Get recent activity log
    /// </summary>
    [HttpGet("recent-activity")]
    public async Task<IActionResult> GetRecentActivity([FromQuery] int limit = 20)
    {
        try
        {
            var recentClicks = await _context.ClickTracking
                .Include(ct => ct.Product)
                .OrderByDescending(ct => ct.ClickedAt)
                .Take(limit)
                .Select(ct => new
                {
                    ct.Id,
                    ct.ProductId,
                    ProductName = ct.Product != null ? ct.Product.Name : null,
                    ct.Source,
                    ct.IpAddress,
                    ct.DeviceType,
                    ct.Browser,
                    ct.ClickedAt
                })
                .ToListAsync();

            return Ok(new { success = true, data = recentClicks });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }
}
