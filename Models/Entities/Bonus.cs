using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WarriorPlusAffiliate.Models.Entities;

[Table("Bonuses")]
public class Bonus
{
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(200)]
    public string Slug { get; set; } = string.Empty;

    [Required]
    [MaxLength(300)]
    public string Title { get; set; } = string.Empty;

    public string? Description { get; set; }

    [MaxLength(500)]
    public string? ShortDescription { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal ValueDisplayed { get; set; } = 0;

    [MaxLength(50)]
    public string? BonusType { get; set; }

    [Required]
    [MaxLength(50)]
    public string AccessType { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string? AccessUrl { get; set; }

    public string? AccessInstructions { get; set; }

    [MaxLength(500)]
    public string? ThumbnailUrl { get; set; }

    [MaxLength(500)]
    public string? PreviewUrl { get; set; }

    public bool IsActive { get; set; } = true;

    public bool IsExclusive { get; set; } = false;

    public bool IsFastAction { get; set; } = false;

    public DateTime? ExpiryDate { get; set; }

    public int DownloadCount { get; set; } = 0;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public virtual ICollection<ProductBonus> ProductBonuses { get; set; } = new List<ProductBonus>();
}
