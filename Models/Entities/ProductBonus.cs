using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WarriorPlusAffiliate.Models.Entities;

[Table("ProductBonuses")]
public class ProductBonus
{
    [Key]
    public int Id { get; set; }

    [Required]
    public int ProductId { get; set; }

    [Required]
    public int BonusId { get; set; }

    public int DisplayOrder { get; set; } = 0;

    public bool IsHighlighted { get; set; } = false;

    public DateTime AddedAt { get; set; } = DateTime.UtcNow;

    [ForeignKey("ProductId")]
    public virtual Product Product { get; set; } = null!;

    [ForeignKey("BonusId")]
    public virtual Bonus Bonus { get; set; } = null!;
}
