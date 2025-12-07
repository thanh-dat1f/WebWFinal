using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WarriorPlusAffiliate.Data;
using WarriorPlusAffiliate.Models.Entities;

namespace WarriorPlusAffiliate.Controllers.Admin;

[Authorize(Roles = "Admin,Editor")]
[ApiController]
[Route("api/admin/[controller]")]
public class BlogController : ControllerBase
{
    private readonly AffiliateDbContext _context;

    public BlogController(AffiliateDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Get all blog posts (admin view)
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> GetAllPosts(
        [FromQuery] string? status = null,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20)
    {
        try
        {
            var query = _context.BlogPosts
                .Include(bp => bp.Category)
                .Include(bp => bp.Author)
                .AsQueryable();

            if (!string.IsNullOrEmpty(status))
                query = query.Where(bp => bp.Status == status);

            var totalCount = await query.CountAsync();

            var posts = await query
                .OrderByDescending(bp => bp.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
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
    /// Get blog post by ID
    /// </summary>
    [HttpGet("{id}")]
    public async Task<IActionResult> GetPost(int id)
    {
        try
        {
            var post = await _context.BlogPosts
                .Include(bp => bp.Category)
                .Include(bp => bp.Author)
                .FirstOrDefaultAsync(bp => bp.Id == id);

            if (post == null)
                return NotFound(new { success = false, error = new { message = "Blog post not found" } });

            return Ok(new { success = true, data = post });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Create new blog post
    /// </summary>
    [HttpPost]
    public async Task<IActionResult> CreatePost([FromBody] CreateBlogPostRequest request)
    {
        try
        {
            // Check slug uniqueness
            if (await _context.BlogPosts.AnyAsync(bp => bp.Slug == request.Slug))
                return BadRequest(new { success = false, error = new { message = "Slug already exists" } });

            var post = new BlogPost
            {
                Slug = request.Slug,
                Title = request.Title,
                Excerpt = request.Excerpt,
                Content = request.Content,
                FeaturedImageUrl = request.FeaturedImageUrl,
                VideoUrl = request.VideoUrl,
                CategoryId = request.CategoryId,
                Tags = request.Tags,
                AuthorId = request.AuthorId,
                AuthorName = request.AuthorName,
                MetaTitle = request.MetaTitle,
                MetaDescription = request.MetaDescription,
                MetaKeywords = request.MetaKeywords,
                Status = request.Status ?? "Draft",
                IsPublished = request.IsPublished,
                IsFeatured = request.IsFeatured,
                ReadTimeMinutes = request.ReadTimeMinutes,
                PublishedAt = request.IsPublished ? DateTime.UtcNow : null,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.BlogPosts.Add(post);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPost), new { id = post.Id },
                new { success = true, data = post });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Update blog post
    /// </summary>
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdatePost(int id, [FromBody] UpdateBlogPostRequest request)
    {
        try
        {
            var post = await _context.BlogPosts.FindAsync(id);
            if (post == null)
                return NotFound(new { success = false, error = new { message = "Blog post not found" } });

            // Check slug uniqueness if changed
            if (request.Slug != post.Slug && await _context.BlogPosts.AnyAsync(bp => bp.Slug == request.Slug && bp.Id != id))
                return BadRequest(new { success = false, error = new { message = "Slug already exists" } });

            post.Slug = request.Slug;
            post.Title = request.Title;
            post.Excerpt = request.Excerpt;
            post.Content = request.Content;
            post.FeaturedImageUrl = request.FeaturedImageUrl;
            post.VideoUrl = request.VideoUrl;
            post.CategoryId = request.CategoryId;
            post.Tags = request.Tags;
            post.MetaTitle = request.MetaTitle;
            post.MetaDescription = request.MetaDescription;
            post.MetaKeywords = request.MetaKeywords;
            post.Status = request.Status ?? "Draft";
            post.IsFeatured = request.IsFeatured;
            post.ReadTimeMinutes = request.ReadTimeMinutes;
            
            // Update published status
            if (request.IsPublished && !post.IsPublished)
                post.PublishedAt = DateTime.UtcNow;
            
            post.IsPublished = request.IsPublished;
            post.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return Ok(new { success = true, data = post });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Delete blog post
    /// </summary>
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeletePost(int id)
    {
        try
        {
            var post = await _context.BlogPosts.FindAsync(id);
            if (post == null)
                return NotFound(new { success = false, error = new { message = "Blog post not found" } });

            _context.BlogPosts.Remove(post);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, message = "Blog post deleted successfully" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Toggle publish status
    /// </summary>
    [HttpPatch("{id}/publish")]
    public async Task<IActionResult> TogglePublish(int id)
    {
        try
        {
            var post = await _context.BlogPosts.FindAsync(id);
            if (post == null)
                return NotFound(new { success = false, error = new { message = "Blog post not found" } });

            post.IsPublished = !post.IsPublished;
            post.Status = post.IsPublished ? "Published" : "Draft";
            
            if (post.IsPublished && post.PublishedAt == null)
                post.PublishedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return Ok(new { success = true, data = new { post.IsPublished, post.PublishedAt } });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }
}

public class CreateBlogPostRequest
{
    public string Slug { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string? Excerpt { get; set; }
    public string Content { get; set; } = string.Empty;
    public string? FeaturedImageUrl { get; set; }
    public string? VideoUrl { get; set; }
    public int? CategoryId { get; set; }
    public string? Tags { get; set; }
    public int? AuthorId { get; set; }
    public string? AuthorName { get; set; }
    public string? MetaTitle { get; set; }
    public string? MetaDescription { get; set; }
    public string? MetaKeywords { get; set; }
    public string? Status { get; set; }
    public bool IsPublished { get; set; }
    public bool IsFeatured { get; set; }
    public int ReadTimeMinutes { get; set; } = 5;
}

public class UpdateBlogPostRequest : CreateBlogPostRequest { }
