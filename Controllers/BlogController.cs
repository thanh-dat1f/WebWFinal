using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WarriorPlusAffiliate.Data;

namespace WarriorPlusAffiliate.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BlogController : ControllerBase
{
    private readonly AffiliateDbContext _context;

    public BlogController(AffiliateDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Get all blog posts
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> GetBlogPosts(
        [FromQuery] int? categoryId = null,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10)
    {
        try
        {
            var query = _context.BlogPosts
                .Include(bp => bp.Category)
                .Include(bp => bp.Author)
                .Where(bp => bp.IsPublished)
                .AsQueryable();

            if (categoryId.HasValue)
                query = query.Where(bp => bp.CategoryId == categoryId);

            var totalCount = await query.CountAsync();

            var posts = await query
                .OrderByDescending(bp => bp.PublishedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Select(bp => new
                {
                    bp.Id,
                    bp.Slug,
                    bp.Title,
                    bp.Excerpt,
                    bp.FeaturedImageUrl,
                    bp.ReadTimeMinutes,
                    bp.ViewCount,
                    bp.PublishedAt,
                    Category = bp.Category != null ? new { bp.Category.Name, bp.Category.Slug } : null,
                    Author = bp.AuthorName
                })
                .ToListAsync();

            return Ok(new
            {
                success = true,
                data = posts,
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
    /// Get blog post by slug
    /// </summary>
    [HttpGet("{slug}")]
    public async Task<IActionResult> GetBlogPostBySlug(string slug)
    {
        try
        {
            var post = await _context.BlogPosts
                .Include(bp => bp.Category)
                .Include(bp => bp.Author)
                .FirstOrDefaultAsync(bp => bp.Slug == slug && bp.IsPublished);

            if (post == null)
                return NotFound(new { success = false, error = new { message = "Blog post not found" } });

            // Increment view count asynchronously without waiting (fire and forget)
            _ = Task.Run(async () =>
            {
                try
                {
                    await _context.Database.ExecuteSqlRawAsync(
                        "UPDATE BlogPosts SET ViewCount = ViewCount + 1 WHERE Id = {0}", post.Id);
                }
                catch (Exception ex)
                {
                    // Log error but don't fail the request
                    Console.WriteLine($"Failed to increment view count: {ex.Message}");
                }
            });

            var result = new
            {
                post.Id,
                post.Slug,
                post.Title,
                post.Content,
                post.Excerpt,
                post.FeaturedImageUrl,
                post.VideoUrl,
                post.Tags,
                post.ReadTimeMinutes,
                post.ViewCount,
                post.PublishedAt,
                Category = post.Category != null ? new { post.Category.Name, post.Category.Slug } : null,
                Author = new
                {
                    Name = post.AuthorName,
                    Avatar = post.Author?.AvatarUrl
                }
            };

            return Ok(new { success = true, data = result });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Get blog categories
    /// </summary>
    [HttpGet("categories")]
    public async Task<IActionResult> GetCategories()
    {
        try
        {
            var categories = await _context.BlogCategories
                .Where(bc => bc.IsActive)
                .OrderBy(bc => bc.DisplayOrder)
                .Select(bc => new
                {
                    bc.Id,
                    bc.Name,
                    bc.Slug,
                    bc.Description,
                    bc.PostCount
                })
                .ToListAsync();

            return Ok(new { success = true, data = categories });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Get latest blog posts
    /// </summary>
    [HttpGet("latest")]
    public async Task<IActionResult> GetLatestPosts([FromQuery] int limit = 5)
    {
        try
        {
            var posts = await _context.BlogPosts
                .Where(bp => bp.IsPublished)
                .OrderByDescending(bp => bp.PublishedAt)
                .Take(limit)
                .Select(bp => new
                {
                    bp.Slug,
                    bp.Title,
                    bp.Excerpt,
                    bp.FeaturedImageUrl,
                    bp.PublishedAt
                })
                .ToListAsync();

            return Ok(new { success = true, data = posts });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }
}
