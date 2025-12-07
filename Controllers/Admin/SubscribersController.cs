using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Text;
using WarriorPlusAffiliate.Data;

namespace WarriorPlusAffiliate.Controllers.Admin;

[Authorize(Roles = "Admin,Editor")]
[ApiController]
[Route("api/admin/[controller]")]
public class SubscribersController : ControllerBase
{
    private readonly AffiliateDbContext _context;

    public SubscribersController(AffiliateDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Get all subscribers
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> GetSubscribers(
        [FromQuery] string? status = null,
        [FromQuery] string? search = null,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 50)
    {
        try
        {
            var query = _context.Subscribers.AsQueryable();

            if (!string.IsNullOrEmpty(status))
                query = query.Where(s => s.Status == status);

            if (!string.IsNullOrEmpty(search))
                query = query.Where(s => s.Email.Contains(search) ||
                                       (s.FirstName != null && s.FirstName.Contains(search)) ||
                                       (s.LastName != null && s.LastName.Contains(search)));

            var totalCount = await query.CountAsync();

            var subscribers = await query
                .OrderByDescending(s => s.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Select(s => new
                {
                    s.Id,
                    s.Email,
                    s.FirstName,
                    s.LastName,
                    s.Source,
                    s.Status,
                    s.IsConfirmed,
                    s.EmailsSent,
                    s.EmailsOpened,
                    s.EmailsClicked,
                    s.PurchaseCount,
                    s.TotalRevenue,
                    s.CreatedAt,
                    s.ConfirmedAt,
                    OpenRate = s.EmailsSent > 0 ? (s.EmailsOpened * 100.0 / s.EmailsSent) : 0,
                    ClickRate = s.EmailsOpened > 0 ? (s.EmailsClicked * 100.0 / s.EmailsOpened) : 0
                })
                .ToListAsync();

            return Ok(new
            {
                success = true,
                data = subscribers,
                pagination = new
                {
                    page,
                    pageSize,
                    totalCount,
                    totalPages = (int)Math.Ceiling(totalCount / (double)pageSize)
                }
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Get subscriber stats
    /// </summary>
    [HttpGet("stats")]
    public async Task<IActionResult> GetStats()
    {
        try
        {
            var stats = new
            {
                Total = await _context.Subscribers.CountAsync(),
                Active = await _context.Subscribers.CountAsync(s => s.Status == "Active"),
                Pending = await _context.Subscribers.CountAsync(s => s.Status == "Pending"),
                Unsubscribed = await _context.Subscribers.CountAsync(s => s.Status == "Unsubscribed"),
                Confirmed = await _context.Subscribers.CountAsync(s => s.IsConfirmed),
                Today = await _context.Subscribers.CountAsync(s => s.CreatedAt.Date == DateTime.UtcNow.Date),
                ThisWeek = await _context.Subscribers.CountAsync(s => s.CreatedAt >= DateTime.UtcNow.AddDays(-7)),
                ThisMonth = await _context.Subscribers.CountAsync(s => s.CreatedAt >= DateTime.UtcNow.AddDays(-30)),
                TopSources = await _context.Subscribers
                    .Where(s => s.Source != null)
                    .GroupBy(s => s.Source)
                    .Select(g => new { Source = g.Key, Count = g.Count() })
                    .OrderByDescending(x => x.Count)
                    .Take(5)
                    .ToListAsync()
            };

            return Ok(new { success = true, data = stats });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Export subscribers to CSV
    /// </summary>
    [HttpGet("export")]
    public async Task<IActionResult> ExportSubscribers([FromQuery] string? status = null)
    {
        try
        {
            var query = _context.Subscribers.AsQueryable();

            if (!string.IsNullOrEmpty(status))
                query = query.Where(s => s.Status == status);

            var subscribers = await query
                .OrderBy(s => s.Email)
                .ToListAsync();

            var csv = new StringBuilder();
            csv.AppendLine("Email,FirstName,LastName,Source,Status,IsConfirmed,EmailsSent,EmailsOpened,EmailsClicked,PurchaseCount,TotalRevenue,CreatedAt");

            foreach (var subscriber in subscribers)
            {
                csv.AppendLine($"\"{subscriber.Email}\",\"{subscriber.FirstName}\",\"{subscriber.LastName}\",\"{subscriber.Source}\",\"{subscriber.Status}\",{subscriber.IsConfirmed},{subscriber.EmailsSent},{subscriber.EmailsOpened},{subscriber.EmailsClicked},{subscriber.PurchaseCount},{subscriber.TotalRevenue},\"{subscriber.CreatedAt:yyyy-MM-dd HH:mm:ss}\"");
            }

            var bytes = Encoding.UTF8.GetBytes(csv.ToString());
            return File(bytes, "text/csv", $"subscribers_{DateTime.UtcNow:yyyyMMdd_HHmmss}.csv");
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Delete subscriber
    /// </summary>
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteSubscriber(int id)
    {
        try
        {
            var subscriber = await _context.Subscribers.FindAsync(id);
            if (subscriber == null)
                return NotFound(new { success = false, error = new { message = "Subscriber not found" } });

            _context.Subscribers.Remove(subscriber);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, message = "Subscriber deleted successfully" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Update subscriber status
    /// </summary>
    [HttpPatch("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateStatusRequest request)
    {
        try
        {
            var subscriber = await _context.Subscribers.FindAsync(id);
            if (subscriber == null)
                return NotFound(new { success = false, error = new { message = "Subscriber not found" } });

            subscriber.Status = request.Status;
            
            if (request.Status == "Active")
                subscriber.IsActive = true;
            else if (request.Status == "Unsubscribed")
            {
                subscriber.IsActive = false;
                subscriber.UnsubscribedAt = DateTime.UtcNow;
            }

            await _context.SaveChangesAsync();

            return Ok(new { success = true, data = subscriber });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }
}

public class UpdateStatusRequest
{
    public string Status { get; set; } = string.Empty;
}
