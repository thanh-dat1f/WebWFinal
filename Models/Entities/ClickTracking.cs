using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WarriorPlusAffiliate.Models.Entities;

[Table("ClickTracking")]
public class ClickTracking
{
    [Key]
    public long Id { get; set; }

    public int? ProductId { get; set; }

    [MaxLength(200)]
    public string? ProductSlug { get; set; }

    [Required]
    [MaxLength(200)]
    public string Source { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? SourcePage { get; set; }

    [MaxLength(100)]
    public string? Campaign { get; set; }

    [MaxLength(50)]
    public string? Medium { get; set; }

    public int? SubscriberId { get; set; }

    [MaxLength(100)]
    public string? SessionId { get; set; }

    [MaxLength(50)]
    public string? IpAddress { get; set; }

    [MaxLength(1000)]
    public string? UserAgent { get; set; }

    [MaxLength(20)]
    public string? DeviceType { get; set; }

    [MaxLength(50)]
    public string? Browser { get; set; }

    [MaxLength(50)]
    public string? Os { get; set; }

    [MaxLength(100)]
    public string? Country { get; set; }

    [MaxLength(100)]
    public string? City { get; set; }

    [MaxLength(1000)]
    public string? Referer { get; set; }

    [MaxLength(500)]
    public string? LandingPage { get; set; }

    public DateTime ClickedAt { get; set; } = DateTime.UtcNow;

    [ForeignKey("ProductId")]
    public virtual Product? Product { get; set; }

    [ForeignKey("SubscriberId")]
    public virtual Subscriber? Subscriber { get; set; }
}
