using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WarriorPlusAffiliate.Models.Entities;

[Table("BlogComments")]
public class BlogComment
{
    [Key]
    public int Id { get; set; }

    [Required]
    public int BlogPostId { get; set; }

    public int? ParentCommentId { get; set; }

    [Required]
    [MaxLength(200)]
    public string AuthorName { get; set; } = string.Empty;

    [Required]
    [MaxLength(200)]
    public string AuthorEmail { get; set; } = string.Empty;

    [Required]
    [MaxLength(2000)]
    public string Content { get; set; } = string.Empty;

    public bool IsApproved { get; set; } = false;

    public bool IsSpam { get; set; } = false;

    [MaxLength(50)]
    public string? IpAddress { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [ForeignKey("BlogPostId")]
    public virtual BlogPost BlogPost { get; set; } = null!;

    [ForeignKey("ParentCommentId")]
    public virtual BlogComment? ParentComment { get; set; }
}
