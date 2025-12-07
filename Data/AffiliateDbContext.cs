using Microsoft.EntityFrameworkCore;
using WarriorPlusAffiliate.Models.Entities;

namespace WarriorPlusAffiliate.Data;

public class AffiliateDbContext : DbContext
{
    public AffiliateDbContext(DbContextOptions<AffiliateDbContext> options) : base(options)
    {
    }

    // Product Tables
    public DbSet<Product> Products { get; set; }
    public DbSet<ProductImage> ProductImages { get; set; }
    public DbSet<ProductOto> ProductOtos { get; set; }
    public DbSet<ProductBonus> ProductBonuses { get; set; }
    public DbSet<ProductCategory> ProductCategories { get; set; }
    public DbSet<ProductReview> ProductReviews { get; set; }

    // Bonus Tables
    public DbSet<Bonus> Bonuses { get; set; }

    // Blog Tables
    public DbSet<BlogPost> BlogPosts { get; set; }
    public DbSet<BlogCategory> BlogCategories { get; set; }
    public DbSet<BlogComment> BlogComments { get; set; }

    // User Tables
    public DbSet<User> Users { get; set; }
    public DbSet<Subscriber> Subscribers { get; set; }

    // Analytics Tables
    public DbSet<ClickTracking> ClickTracking { get; set; }

    // Catalog Tables
    public DbSet<Category> Categories { get; set; }
    public DbSet<Vendor> Vendors { get; set; }
    public DbSet<Testimonial> Testimonials { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configure ProductCategory composite key
        modelBuilder.Entity<ProductCategory>()
            .HasKey(pc => new { pc.ProductId, pc.CategoryId });

        // Configure relationships
        modelBuilder.Entity<Product>()
            .HasMany(p => p.Images)
            .WithOne(i => i.Product)
            .HasForeignKey(i => i.ProductId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Product>()
            .HasMany(p => p.Otos)
            .WithOne(o => o.Product)
            .HasForeignKey(o => o.ProductId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Product>()
            .HasMany(p => p.ProductBonuses)
            .WithOne(pb => pb.Product)
            .HasForeignKey(pb => pb.ProductId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Product>()
            .HasMany(p => p.Reviews)
            .WithOne(r => r.Product)
            .HasForeignKey(r => r.ProductId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Bonus>()
            .HasMany(b => b.ProductBonuses)
            .WithOne(pb => pb.Bonus)
            .HasForeignKey(pb => pb.BonusId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<BlogPost>()
            .HasOne(bp => bp.Category)
            .WithMany(bc => bc.Posts)
            .HasForeignKey(bp => bp.CategoryId)
            .OnDelete(DeleteBehavior.SetNull);

        modelBuilder.Entity<BlogPost>()
            .HasOne(bp => bp.Author)
            .WithMany(u => u.BlogPosts)
            .HasForeignKey(bp => bp.AuthorId)
            .OnDelete(DeleteBehavior.SetNull);

        modelBuilder.Entity<BlogComment>()
            .HasOne(bc => bc.BlogPost)
            .WithMany(bp => bp.Comments)
            .HasForeignKey(bc => bc.BlogPostId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Category>()
            .HasOne(c => c.ParentCategory)
            .WithMany(c => c.SubCategories)
            .HasForeignKey(c => c.ParentId)
            .OnDelete(DeleteBehavior.Restrict);

        // Configure indexes for better performance
        modelBuilder.Entity<Product>()
            .HasIndex(p => p.Slug)
            .IsUnique();

        modelBuilder.Entity<Product>()
            .HasIndex(p => p.Niche);

        modelBuilder.Entity<Product>()
            .HasIndex(p => p.Rating);

        modelBuilder.Entity<Product>()
            .HasIndex(p => new { p.Status, p.IsPublished });

        modelBuilder.Entity<BlogPost>()
            .HasIndex(bp => bp.Slug)
            .IsUnique();

        modelBuilder.Entity<BlogPost>()
            .HasIndex(bp => new { bp.Status, bp.IsPublished });

        modelBuilder.Entity<Subscriber>()
            .HasIndex(s => s.Email)
            .IsUnique();

        modelBuilder.Entity<User>()
            .HasIndex(u => u.Username)
            .IsUnique();

        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<ClickTracking>()
            .HasIndex(ct => ct.ClickedAt);

        modelBuilder.Entity<ClickTracking>()
            .HasIndex(ct => ct.ProductId);
    }
}
