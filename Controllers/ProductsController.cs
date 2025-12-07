using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WarriorPlusAffiliate.Data;
using WarriorPlusAffiliate.Models.Entities;

namespace WarriorPlusAffiliate.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly AffiliateDbContext _context;

    public ProductsController(AffiliateDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Get all products with optional filtering
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> GetProducts(
        [FromQuery] string? niche = null,
        [FromQuery] decimal? minPrice = null,
        [FromQuery] decimal? maxPrice = null,
        [FromQuery] decimal? minRating = null,
        [FromQuery] string? search = null,
        [FromQuery] string sortBy = "launchDate",
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20)
    {
        try
        {
            var query = _context.Products
                .Include(p => p.Images)
                .Include(p => p.ProductBonuses)
                .Where(p => p.IsPublished && p.Status == "Active")
                .AsQueryable();

            // Apply filters
            if (!string.IsNullOrEmpty(niche))
                query = query.Where(p => p.Niche == niche);

            if (minPrice.HasValue)
                query = query.Where(p => p.Price >= minPrice.Value);

            if (maxPrice.HasValue)
                query = query.Where(p => p.Price <= maxPrice.Value);

            if (minRating.HasValue)
                query = query.Where(p => p.Rating >= minRating.Value);

            if (!string.IsNullOrEmpty(search))
                query = query.Where(p => p.Name.Contains(search) || p.ShortDescription!.Contains(search));

            // Apply sorting
            query = sortBy.ToLower() switch
            {
                "rating" => query.OrderByDescending(p => p.Rating),
                "price" => query.OrderBy(p => p.Price),
                "epc" => query.OrderByDescending(p => p.EPC),
                "name" => query.OrderBy(p => p.Name),
                _ => query.OrderByDescending(p => p.LaunchDate)
            };

            // Get total count
            var totalCount = await query.CountAsync();

            // Apply pagination
            var products = await query
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Select(p => new
                {
                    p.Id,
                    p.Slug,
                    p.Name,
                    p.VendorName,
                    p.ShortDescription,
                    p.Price,
                    p.RegularPrice,
                    p.Currency,
                    p.Rating,
                    p.TotalReviews,
                    p.IsRecommended,
                    p.IsFeatured,
                    p.IsTrending,
                    p.EPC,
                    p.ConversionRate,
                    PrimaryImage = p.Images.FirstOrDefault(i => i.IsPrimary)!.ImageUrl ?? p.Images.FirstOrDefault()!.ImageUrl,
                    BonusCount = p.ProductBonuses.Count
                })
                .ToListAsync();

            return Ok(new
            {
                success = true,
                data = products,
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
    /// Get trending products
    /// </summary>
    [HttpGet("trending")]
    public async Task<IActionResult> GetTrendingProducts([FromQuery] int limit = 10)
    {
        try
        {
            var products = await _context.Products
                .Include(p => p.Images)
                .Where(p => p.IsPublished && p.IsTrending)
                .OrderByDescending(p => p.ClickCount)
                .Take(limit)
                .Select(p => new
                {
                    p.Id,
                    p.Slug,
                    p.Name,
                    p.Price,
                    p.Rating,
                    PrimaryImage = p.Images.FirstOrDefault(i => i.IsPrimary)!.ImageUrl
                })
                .ToListAsync();

            return Ok(new { success = true, data = products });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Get product details by slug
    /// </summary>
    [HttpGet("{slug}")]
    public async Task<IActionResult> GetProductBySlug(string slug)
    {
        try
        {
            var product = await _context.Products
                .Include(p => p.Images)
                .Include(p => p.Otos)
                .Include(p => p.ProductBonuses)
                    .ThenInclude(pb => pb.Bonus)
                .Include(p => p.Reviews.Where(r => r.IsApproved))
                .FirstOrDefaultAsync(p => p.Slug == slug && p.IsPublished);

            if (product == null)
                return NotFound(new { success = false, error = new { message = "Product not found" } });

            // Increment view count
            product.ViewCount++;
            await _context.SaveChangesAsync();

            var result = new
            {
                product.Id,
                product.Slug,
                product.Name,
                product.VendorName,
                product.ShortDescription,
                product.LongDescription,
                product.Features,
                product.Niche,
                product.Tags,
                product.FrontendUrl,
                product.AffiliateUrl,
                product.VideoUrl,
                product.Price,
                product.RegularPrice,
                product.Currency,
                product.HasMoneyBackGuarantee,
                product.GuaranteeDays,
                product.EPC,
                product.ConversionRate,
                product.Rating,
                product.TotalReviews,
                product.IsRecommended,
                product.LaunchDate,
                product.ViewCount,
                Images = product.Images.OrderBy(i => i.DisplayOrder).Select(i => new
                {
                    i.ImageUrl,
                    i.ImageType,
                    i.AltText,
                    i.IsPrimary
                }),
                Otos = product.Otos.Where(o => o.IsActive).OrderBy(o => o.DisplayOrder).Select(o => new
                {
                    o.Title,
                    o.Description,
                    o.Price,
                    o.OtoLevel
                }),
                Bonuses = product.ProductBonuses.OrderBy(pb => pb.DisplayOrder).Select(pb => new
                {
                    pb.Bonus.Title,
                    pb.Bonus.Description,
                    pb.Bonus.ValueDisplayed,
                    pb.Bonus.ThumbnailUrl,
                    pb.IsHighlighted
                }),
                ReviewStats = new
                {
                    AverageRating = product.Rating,
                    TotalReviews = product.TotalReviews,
                    RecentReviews = product.Reviews.OrderByDescending(r => r.CreatedAt).Take(5).Select(r => new
                    {
                        r.ReviewerName,
                        r.Rating,
                        r.Title,
                        r.Content,
                        r.CreatedAt
                    })
                }
            };

            return Ok(new { success = true, data = result });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }
}
