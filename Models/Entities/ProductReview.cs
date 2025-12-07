using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WarriorPlusAffiliate.Models.Entities;

[Table("ProductReviews")]
public class ProductReview
{
    [Key]
    public int Id { get; set; }

    [Required]
    public int ProductId { get; set; }

    [Required]
    [MaxLength(200)]
    public string ReviewerName { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? ReviewerEmail { get; set; }

    [MaxLength(500)]
    public string? ReviewerAvatarUrl { get; set; }

    public bool IsPurchaseVerified { get; set; } = false;

    [Required]
    [Range(1, 5)]
    public int Rating { get; set; }

    [MaxLength(200)]
    public string? Title { get; set; }

    [Required]
    public string Content { get; set; } = string.Empty;

    public string? Pros { get; set; }

    public string? Cons { get; set; }

    public bool IsApproved { get; set; } = false;

    public bool IsFeatured { get; set; } = false;

    public int HelpfulCount { get; set; } = 0;

    public int NotHelpfulCount { get; set; } = 0;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    [ForeignKey("ProductId")]
    public virtual Product Product { get; set; } = null!;
}
