using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WarriorPlusAffiliate.Models.Entities;

[Table("Subscribers")]
public class Subscriber
{
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(200)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(100)]
    public string? FirstName { get; set; }

    [MaxLength(100)]
    public string? LastName { get; set; }

    [MaxLength(100)]
    public string? Source { get; set; }

    [MaxLength(500)]
    public string? SourceUrl { get; set; }

    [MaxLength(50)]
    public string? ReferralCode { get; set; }

    [MaxLength(500)]
    public string? Tags { get; set; }

    [MaxLength(500)]
    public string? Interests { get; set; }

    [MaxLength(20)]
    public string Status { get; set; } = "Pending";

    public bool IsConfirmed { get; set; } = false;

    public bool IsActive { get; set; } = true;

    [MaxLength(100)]
    public string? ConfirmationToken { get; set; }

    [MaxLength(100)]
    public string? UnsubscribeToken { get; set; }

    public int EmailsSent { get; set; } = 0;

    public int EmailsOpened { get; set; } = 0;

    public int EmailsClicked { get; set; } = 0;

    public int PurchaseCount { get; set; } = 0;

    [Column(TypeName = "decimal(18,2)")]
    public decimal TotalRevenue { get; set; } = 0;

    public DateTime? ConfirmedAt { get; set; }

    public DateTime? UnsubscribedAt { get; set; }

    public DateTime? LastEmailSentAt { get; set; }

    public DateTime? LastOpenedAt { get; set; }

    public DateTime? LastClickedAt { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [MaxLength(50)]
    public string? IpAddress { get; set; }

    [MaxLength(500)]
    public string? UserAgent { get; set; }

    [MaxLength(100)]
    public string? Country { get; set; }

    [MaxLength(100)]
    public string? City { get; set; }
}
