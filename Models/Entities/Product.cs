using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WarriorPlusAffiliate.Models.Entities;

[Table("Products")]
public class Product
{
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(200)]
    public string Slug { get; set; } = string.Empty;

    [Required]
    [MaxLength(300)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [MaxLength(200)]
    public string VendorName { get; set; } = string.Empty;

    [MaxLength(50)]
    public string Network { get; set; } = "WarriorPlus";

    [MaxLength(500)]
    public string? ShortDescription { get; set; }

    public string? LongDescription { get; set; }

    public string? Features { get; set; }

    [Required]
    [MaxLength(50)]
    public string Niche { get; set; } = string.Empty;

    [MaxLength(100)]
    public string? SubNiche { get; set; }

    [MaxLength(500)]
    public string? Tags { get; set; }

    [MaxLength(500)]
    public string? FrontendUrl { get; set; }

    [Required]
    [MaxLength(1000)]
    public string AffiliateUrl { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? VideoUrl { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal Price { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal? RegularPrice { get; set; }

    [MaxLength(10)]
    public string Currency { get; set; } = "USD";

    public bool HasMoneyBackGuarantee { get; set; } = true;

    public int GuaranteeDays { get; set; } = 30;

    [Column(TypeName = "decimal(10,2)")]
    public decimal? EPC { get; set; }

    [Column(TypeName = "decimal(5,2)")]
    public decimal? ConversionRate { get; set; }

    [Column(TypeName = "decimal(5,2)")]
    public decimal? RefundRate { get; set; }

    public int TotalSales { get; set; } = 0;

    [Column(TypeName = "decimal(3,2)")]
    public decimal Rating { get; set; } = 0;

    public int TotalReviews { get; set; } = 0;

    public bool IsRecommended { get; set; } = false;

    public bool IsFeatured { get; set; } = false;

    public bool IsTrending { get; set; } = false;

    public bool IsNewLaunch { get; set; } = false;

    public int QualityScore { get; set; } = 0;

    [MaxLength(20)]
    public string Status { get; set; } = "Active";

    public bool IsPublished { get; set; } = true;

    public bool IsAvailable { get; set; } = true;

    [MaxLength(20)]
    public string StockStatus { get; set; } = "InStock";

    [MaxLength(200)]
    public string? MetaTitle { get; set; }

    [MaxLength(500)]
    public string? MetaDescription { get; set; }

    [MaxLength(300)]
    public string? MetaKeywords { get; set; }

    public DateTime? LaunchDate { get; set; }

    public DateTime? ExpiryDate { get; set; }

    public DateTime? LastPromotedAt { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public int ViewCount { get; set; } = 0;

    public int ClickCount { get; set; } = 0;

    // Navigation Properties
    public virtual ICollection<ProductImage> Images { get; set; } = new List<ProductImage>();
    public virtual ICollection<ProductOto> Otos { get; set; } = new List<ProductOto>();
    public virtual ICollection<ProductBonus> ProductBonuses { get; set; } = new List<ProductBonus>();
    public virtual ICollection<ProductReview> Reviews { get; set; } = new List<ProductReview>();
    public virtual ICollection<ProductCategory> ProductCategories { get; set; } = new List<ProductCategory>();
}
