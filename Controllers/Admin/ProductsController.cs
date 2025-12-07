using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WarriorPlusAffiliate.Data;
using WarriorPlusAffiliate.Models.Entities;

namespace WarriorPlusAffiliate.Controllers.Admin;

[Authorize(Roles = "Admin,Editor")]
[ApiController]
[Route("api/admin/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly AffiliateDbContext _context;

    public ProductsController(AffiliateDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Get all products (admin view with all fields)
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> GetAllProducts(
        [FromQuery] string? status = null,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20)
    {
        try
        {
            var query = _context.Products
                .Include(p => p.Images)
                .Include(p => p.Otos)
                .Include(p => p.ProductBonuses)
                .AsQueryable();

            if (!string.IsNullOrEmpty(status))
                query = query.Where(p => p.Status == status);

            var totalCount = await query.CountAsync();

            var products = await query
                .OrderByDescending(p => p.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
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
    /// Get product by ID (admin)
    /// </summary>
    [HttpGet("{id}")]
    public async Task<IActionResult> GetProduct(int id)
    {
        try
        {
            var product = await _context.Products
                .Include(p => p.Images)
                .Include(p => p.Otos)
                .Include(p => p.ProductBonuses)
                    .ThenInclude(pb => pb.Bonus)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (product == null)
                return NotFound(new { success = false, error = new { message = "Product not found" } });

            return Ok(new { success = true, data = product });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Create new product
    /// </summary>
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> CreateProduct([FromBody] CreateProductRequest request)
    {
        try
        {
            // Check if slug already exists
            if (await _context.Products.AnyAsync(p => p.Slug == request.Slug))
                return BadRequest(new { success = false, error = new { message = "Slug already exists" } });

            var product = new Product
            {
                Slug = request.Slug,
                Name = request.Name,
                VendorName = request.VendorName,
                Network = request.Network ?? "WarriorPlus",
                ShortDescription = request.ShortDescription,
                LongDescription = request.LongDescription,
                Features = request.Features,
                Niche = request.Niche,
                SubNiche = request.SubNiche,
                Tags = request.Tags,
                FrontendUrl = request.FrontendUrl,
                AffiliateUrl = request.AffiliateUrl,
                VideoUrl = request.VideoUrl,
                Price = request.Price,
                RegularPrice = request.RegularPrice,
                Currency = request.Currency ?? "USD",
                EPC = request.EPC,
                ConversionRate = request.ConversionRate,
                IsRecommended = request.IsRecommended,
                IsFeatured = request.IsFeatured,
                IsTrending = request.IsTrending,
                LaunchDate = request.LaunchDate,
                Status = request.Status ?? "Active",
                IsPublished = request.IsPublished,
                MetaTitle = request.MetaTitle,
                MetaDescription = request.MetaDescription,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetProduct), new { id = product.Id },
                new { success = true, data = product });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Update existing product
    /// </summary>
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateProduct(int id, [FromBody] UpdateProductRequest request)
    {
        try
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null)
                return NotFound(new { success = false, error = new { message = "Product not found" } });

            // Check slug uniqueness if changed
            if (request.Slug != product.Slug && await _context.Products.AnyAsync(p => p.Slug == request.Slug && p.Id != id))
                return BadRequest(new { success = false, error = new { message = "Slug already exists" } });

            // Update fields
            product.Slug = request.Slug;
            product.Name = request.Name;
            product.VendorName = request.VendorName;
            product.ShortDescription = request.ShortDescription;
            product.LongDescription = request.LongDescription;
            product.Features = request.Features;
            product.Niche = request.Niche;
            product.SubNiche = request.SubNiche;
            product.Tags = request.Tags;
            product.FrontendUrl = request.FrontendUrl;
            product.AffiliateUrl = request.AffiliateUrl;
            product.VideoUrl = request.VideoUrl;
            product.Price = request.Price;
            product.RegularPrice = request.RegularPrice;
            product.Currency = request.Currency ?? "USD";
            product.EPC = request.EPC;
            product.ConversionRate = request.ConversionRate;
            product.IsRecommended = request.IsRecommended;
            product.IsFeatured = request.IsFeatured;
            product.IsTrending = request.IsTrending;
            product.Status = request.Status ?? "Active";
            product.IsPublished = request.IsPublished;
            product.MetaTitle = request.MetaTitle;
            product.MetaDescription = request.MetaDescription;
            product.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return Ok(new { success = true, data = product });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Delete product
    /// </summary>
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteProduct(int id)
    {
        try
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null)
                return NotFound(new { success = false, error = new { message = "Product not found" } });

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, message = "Product deleted successfully" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }

    /// <summary>
    /// Add image to product
    /// </summary>
    [HttpPost("{id}/images")]
    public async Task<IActionResult> AddProductImage(int id, [FromBody] AddImageRequest request)
    {
        try
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null)
                return NotFound(new { success = false, error = new { message = "Product not found" } });

            var image = new ProductImage
            {
                ProductId = id,
                ImageUrl = request.ImageUrl,
                ImageType = request.ImageType,
                AltText = request.AltText,
                IsPrimary = request.IsPrimary,
                DisplayOrder = request.DisplayOrder
            };

            _context.ProductImages.Add(image);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, data = image });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, error = new { message = ex.Message } });
        }
    }
}

// Request DTOs
public class CreateProductRequest
{
    public string Slug { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string VendorName { get; set; } = string.Empty;
    public string? Network { get; set; }
    public string? ShortDescription { get; set; }
    public string? LongDescription { get; set; }
    public string? Features { get; set; }
    public string Niche { get; set; } = string.Empty;
    public string? SubNiche { get; set; }
    public string? Tags { get; set; }
    public string? FrontendUrl { get; set; }
    public string AffiliateUrl { get; set; } = string.Empty;
    public string? VideoUrl { get; set; }
    public decimal Price { get; set; }
    public decimal? RegularPrice { get; set; }
    public string? Currency { get; set; }
    public decimal? EPC { get; set; }
    public decimal? ConversionRate { get; set; }
    public bool IsRecommended { get; set; }
    public bool IsFeatured { get; set; }
    public bool IsTrending { get; set; }
    public DateTime? LaunchDate { get; set; }
    public string? Status { get; set; }
    public bool IsPublished { get; set; }
    public string? MetaTitle { get; set; }
    public string? MetaDescription { get; set; }
}

public class UpdateProductRequest : CreateProductRequest { }

public class AddImageRequest
{
    public string ImageUrl { get; set; } = string.Empty;
    public string? ImageType { get; set; }
    public string? AltText { get; set; }
    public bool IsPrimary { get; set; }
    public int DisplayOrder { get; set; }
}
