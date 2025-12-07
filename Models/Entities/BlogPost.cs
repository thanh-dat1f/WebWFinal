using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WarriorPlusAffiliate.Models.Entities;

[Table("BlogPosts")]
public class BlogPost
{
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(200)]
    public string Slug { get; set; } = string.Empty;

    [Required]
    [MaxLength(300)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Excerpt { get; set; }

    [Required]
    public string Content { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? FeaturedImageUrl { get; set; }

    [MaxLength(500)]
    public string? VideoUrl { get; set; }

    public int? CategoryId { get; set; }

    [MaxLength(500)]
    public string? Tags { get; set; }

    public int? AuthorId { get; set; }

    [MaxLength(200)]
    public string? AuthorName { get; set; }

    [MaxLength(200)]
    public string? MetaTitle { get; set; }

    [MaxLength(500)]
    public string? MetaDescription { get; set; }

    [MaxLength(300)]
    public string? MetaKeywords { get; set; }

    [MaxLength(20)]
    public string Status { get; set; } = "Draft";

    public bool IsPublished { get; set; } = false;

    public bool IsFeatured { get; set; } = false;

    public int ViewCount { get; set; } = 0;

    public int LikeCount { get; set; } = 0;

    public int CommentCount { get; set; } = 0;

    public int ShareCount { get; set; } = 0;

    public int ReadTimeMinutes { get; set; } = 5;

    public DateTime? PublishedAt { get; set; }

    public DateTime? ScheduledFor { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    [ForeignKey("CategoryId")]
    public virtual BlogCategory? Category { get; set; }

    [ForeignKey("AuthorId")]
    public virtual User? Author { get; set; }

    public virtual ICollection<BlogComment> Comments { get; set; } = new List<BlogComment>();
}
