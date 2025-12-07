-- ================================================================
-- SEED DATA SCRIPT - WarriorPlus Affiliate Backend
-- ================================================================
-- Tạo dữ liệu mẫu để test API
-- ================================================================

USE AFFW;
GO

-- ================================================================
-- 1. TẠO ADMIN USER
-- ================================================================
-- Password: Admin@123 (đã hash bằng BCrypt)
-- Bạn có thể login bằng: username="admin" hoặc email="admin@warriorplus.com"

IF NOT EXISTS (SELECT 1 FROM Users WHERE Username = 'admin')
BEGIN
    INSERT INTO Users (Username, Email, PasswordHash, FirstName, LastName, Role, IsActive, IsEmailVerified, CreatedAt, UpdatedAt)
    VALUES 
    ('admin', 'admin@warriorplus.com', '$2a$11$8qVb5vhQGX9Z3LXKZqP9uO7AqYQNp5xI7Z3tYWvHqXLxYQNp5xI7Z', 
     'Admin', 'User', 'Admin', 1, 1, GETUTCDATE(), GETUTCDATE()),
    
    ('editor', 'editor@warriorplus.com', '$2a$11$8qVb5vhQGX9Z3LXKZqP9uO7AqYQNp5xI7Z3tYWvHqXLxYQNp5xI7Z', 
     'Editor', 'User', 'Editor', 1, 1, GETUTCDATE(), GETUTCDATE());
    
    PRINT '✓ Admin users created';
END
ELSE
BEGIN
    PRINT '✓ Admin users already exist';
END
GO

-- ================================================================
-- 2. TẠO BLOG CATEGORIES
-- ================================================================
IF NOT EXISTS (SELECT 1 FROM BlogCategories)
BEGIN
    SET IDENTITY_INSERT BlogCategories ON;
    
    INSERT INTO BlogCategories (Id, Name, Slug, Description, PostCount, DisplayOrder, IsActive, CreatedAt)
    VALUES 
    (1, 'Make Money Online', 'make-money-online', 'Tips and strategies to earn money online', 0, 1, 1, GETUTCDATE()),
    (2, 'AI Tools', 'ai-tools', 'Latest AI tools and technologies', 0, 2, 1, GETUTCDATE()),
    (3, 'Marketing', 'marketing', 'Digital marketing tips and tricks', 0, 3, 1, GETUTCDATE()),
    (4, 'Product Reviews', 'product-reviews', 'Honest reviews of digital products', 0, 4, 1, GETUTCDATE());
    
    SET IDENTITY_INSERT BlogCategories OFF;
    PRINT '✓ Blog categories created';
END
GO

-- ================================================================
-- 3. TẠO SAMPLE PRODUCTS
-- ================================================================
IF NOT EXISTS (SELECT 1 FROM Products)
BEGIN
    SET IDENTITY_INSERT Products ON;
    
    INSERT INTO Products (Id, Slug, Name, VendorName, Network, ShortDescription, LongDescription, 
                         Niche, AffiliateUrl, Price, RegularPrice, Currency, Rating, TotalReviews,
                         IsRecommended, IsFeatured, IsTrending, IsPublished, Status, 
                         LaunchDate, CreatedAt, UpdatedAt)
    VALUES 
    -- Product 1: AI Content Creator
    (1, 'ai-content-genius-pro', 'AI Content Genius Pro', 'John Smith', 'WarriorPlus',
     'Create unlimited AI-powered content in seconds',
     '<p>AI Content Genius Pro is the ultimate solution for creating high-quality content using artificial intelligence. Perfect for bloggers, marketers, and business owners.</p>',
     'AiTools', 'https://warriorplus.com/o2/a/xyz123', 27.00, 97.00, 'USD', 4.8, 156,
     1, 1, 1, 1, 'Active', DATEADD(day, -15, GETUTCDATE()), GETUTCDATE(), GETUTCDATE()),
    
    -- Product 2: Email Marketing Suite
    (2, 'email-profits-blueprint', 'Email Profits Blueprint', 'Sarah Johnson', 'WarriorPlus',
     'Build profitable email lists and automate your campaigns',
     '<p>Learn the exact blueprint for building highly profitable email lists. Includes templates, swipes, and automation strategies.</p>',
     'EmailMarketing', 'https://warriorplus.com/o2/a/abc456', 47.00, 197.00, 'USD', 4.6, 234,
     1, 1, 0, 1, 'Active', DATEADD(day, -30, GETUTCDATE()), GETUTCDATE(), GETUTCDATE()),
    
    -- Product 3: SEO Master Course
    (3, 'seo-domination-2024', 'SEO Domination 2024', 'Mike Chen', 'WarriorPlus',
     'Dominate Google rankings with cutting-edge SEO strategies',
     '<p>The complete SEO course for 2024. Learn the latest Google algorithm updates and ranking strategies.</p>',
     'SEO', 'https://warriorplus.com/o2/a/def789', 37.00, 147.00, 'USD', 4.9, 412,
     1, 0, 1, 1, 'Active', DATEADD(day, -7, GETUTCDATE()), GETUTCDATE(), GETUTCDATE()),
    
    -- Product 4: Social Media Automation
    (4, 'social-media-autopilot', 'Social Media Autopilot', 'Lisa Anderson', 'WarriorPlus',
     'Automate your social media posting across all platforms',
     '<p>Save hours every day with automated social media posting. Schedule unlimited posts, track engagement, and grow your following.</p>',
     'SocialMedia', 'https://warriorplus.com/o2/a/ghi012', 17.00, 67.00, 'USD', 4.5, 89,
     0, 1, 1, 1, 'Active', DATEADD(day, -3, GETUTCDATE()), GETUTCDATE(), GETUTCDATE()),
    
    -- Product 5: Video Marketing Secrets
    (5, 'video-traffic-explosion', 'Video Traffic Explosion', 'David Lee', 'WarriorPlus',
     'Get massive traffic from YouTube and video platforms',
     '<p>Discover the secrets to ranking videos on YouTube and driving massive free traffic to your offers.</p>',
     'VideoMarketing', 'https://warriorplus.com/o2/a/jkl345', 27.00, 97.00, 'USD', 4.7, 178,
     1, 0, 0, 1, 'Active', DATEADD(day, -20, GETUTCDATE()), GETUTCDATE(), GETUTCDATE());
    
    SET IDENTITY_INSERT Products OFF;
    PRINT '✓ Sample products created';
END
GO

-- ================================================================
-- 4. TẠO PRODUCT IMAGES
-- ================================================================
IF NOT EXISTS (SELECT 1 FROM ProductImages)
BEGIN
    INSERT INTO ProductImages (ProductId, ImageUrl, ImageType, AltText, IsPrimary, DisplayOrder, CreatedAt)
    VALUES 
    -- Product 1 images
    (1, '/images/products/ai-content-genius-pro.jpg', 'cover', 'AI Content Genius Pro', 1, 1, GETUTCDATE()),
    (1, '/images/products/ai-content-genius-pro-2.jpg', 'screenshot', 'Dashboard screenshot', 0, 2, GETUTCDATE()),
    
    -- Product 2 images
    (2, '/images/products/email-profits-blueprint.jpg', 'cover', 'Email Profits Blueprint', 1, 1, GETUTCDATE()),
    
    -- Product 3 images
    (3, '/images/products/seo-domination-2024.jpg', 'cover', 'SEO Domination 2024', 1, 1, GETUTCDATE()),
    
    -- Product 4 images
    (4, '/images/products/social-media-autopilot.jpg', 'cover', 'Social Media Autopilot', 1, 1, GETUTCDATE()),
    
    -- Product 5 images
    (5, '/images/products/video-traffic-explosion.jpg', 'cover', 'Video Traffic Explosion', 1, 1, GETUTCDATE());
    
    PRINT '✓ Product images created';
END
GO

-- ================================================================
-- 5. TẠO BONUSES
-- ================================================================
IF NOT EXISTS (SELECT 1 FROM Bonuses)
BEGIN
    SET IDENTITY_INSERT Bonuses ON;
    
    INSERT INTO Bonuses (Id, Slug, Title, Description, ValueDisplayed, AccessType, IsActive, IsExclusive, CreatedAt, UpdatedAt)
    VALUES 
    (1, 'content-templates-pack', '500+ Content Templates', 'Ready-to-use content templates for all niches', 297.00, 'DownloadLink', 1, 1, GETUTCDATE(), GETUTCDATE()),
    (2, 'email-swipe-files', '100 High-Converting Email Swipes', 'Proven email templates that convert', 197.00, 'DownloadLink', 1, 1, GETUTCDATE(), GETUTCDATE()),
    (3, 'seo-checklist', 'Complete SEO Checklist 2024', '50-point checklist for perfect on-page SEO', 97.00, 'DownloadLink', 1, 0, GETUTCDATE(), GETUTCDATE()),
    (4, 'social-media-graphics', '1000+ Social Media Graphics', 'Professional graphics for all platforms', 247.00, 'DownloadLink', 1, 1, GETUTCDATE(), GETUTCDATE());
    
    SET IDENTITY_INSERT Bonuses OFF;
    PRINT '✓ Bonuses created';
END
GO

-- ================================================================
-- 6. LINK BONUSES TO PRODUCTS
-- ================================================================
IF NOT EXISTS (SELECT 1 FROM ProductBonuses)
BEGIN
    INSERT INTO ProductBonuses (ProductId, BonusId, DisplayOrder, IsHighlighted, AddedAt)
    VALUES 
    (1, 1, 1, 1, GETUTCDATE()), -- AI Content Genius gets Templates
    (2, 2, 1, 1, GETUTCDATE()), -- Email Profits gets Swipes
    (3, 3, 1, 1, GETUTCDATE()), -- SEO Domination gets Checklist
    (4, 4, 1, 1, GETUTCDATE()); -- Social Media gets Graphics
    
    PRINT '✓ Product bonuses linked';
END
GO

-- ================================================================
-- 7. TẠO SAMPLE BLOG POSTS
-- ================================================================
IF NOT EXISTS (SELECT 1 FROM BlogPosts)
BEGIN
    DECLARE @AuthorId INT = (SELECT TOP 1 Id FROM Users WHERE Role = 'Admin');
    
    SET IDENTITY_INSERT BlogPosts ON;
    
    INSERT INTO BlogPosts (Id, Slug, Title, Excerpt, Content, CategoryId, AuthorId, AuthorName,
                          Status, IsPublished, IsFeatured, ViewCount, ReadTimeMinutes,
                          PublishedAt, CreatedAt, UpdatedAt)
    VALUES 
    (1, 'how-to-make-money-with-ai-tools-2024', 
     '10 Ways to Make Money with AI Tools in 2024',
     'Discover the top methods to generate income using AI-powered tools and automation.',
     '<h2>Introduction</h2><p>Artificial Intelligence is revolutionizing how we make money online...</p>',
     2, @AuthorId, 'Admin User', 'Published', 1, 1, 1245, 8,
     DATEADD(day, -10, GETUTCDATE()), DATEADD(day, -10, GETUTCDATE()), GETUTCDATE()),
    
    (2, 'email-marketing-strategies-that-work',
     '5 Email Marketing Strategies That Actually Work in 2024',
     'Learn the proven email marketing tactics that are driving results right now.',
     '<h2>Strategy #1: Personalization</h2><p>Personalized emails get 6x higher transaction rates...</p>',
     3, @AuthorId, 'Admin User', 'Published', 1, 1, 892, 6,
     DATEADD(day, -5, GETUTCDATE()), DATEADD(day, -5, GETUTCDATE()), GETUTCDATE());
    
    SET IDENTITY_INSERT BlogPosts OFF;
    
    -- Update category post counts
    UPDATE BlogCategories SET PostCount = 1 WHERE Id = 2;
    UPDATE BlogCategories SET PostCount = 1 WHERE Id = 3;
    
    PRINT '✓ Blog posts created';
END
GO

-- ================================================================
-- 8. TẠO SAMPLE SUBSCRIBERS
-- ================================================================
IF NOT EXISTS (SELECT 1 FROM Subscribers)
BEGIN
    INSERT INTO Subscribers (Email, FirstName, LastName, Source, Status, IsConfirmed, IsActive, CreatedAt)
    VALUES 
    ('subscriber1@example.com', 'John', 'Doe', 'homepage-hero', 'Active', 1, 1, DATEADD(day, -30, GETUTCDATE())),
    ('subscriber2@example.com', 'Jane', 'Smith', 'blog-post', 'Active', 1, 1, DATEADD(day, -25, GETUTCDATE())),
    ('subscriber3@example.com', 'Mike', 'Johnson', 'product-page', 'Active', 1, 1, DATEADD(day, -20, GETUTCDATE())),
    ('subscriber4@example.com', 'Sarah', 'Williams', 'homepage-hero', 'Pending', 0, 1, DATEADD(day, -2, GETUTCDATE())),
    ('subscriber5@example.com', 'Tom', 'Brown', 'blog-post', 'Active', 1, 1, DATEADD(day, -15, GETUTCDATE()));
    
    PRINT '✓ Subscribers created';
END
GO

-- ================================================================
-- 9. TẠO SAMPLE CLICK TRACKING DATA
-- ================================================================
IF NOT EXISTS (SELECT 1 FROM ClickTracking)
BEGIN
    DECLARE @i INT = 1;
    DECLARE @DaysAgo INT;
    DECLARE @ClicksPerDay INT;
    
    -- Tạo click tracking data cho 30 ngày gần nhất
    WHILE @i <= 150
    BEGIN
        SET @DaysAgo = (@i % 30);
        SET @ClicksPerDay = 3 + (@i % 8); -- Random 3-10 clicks per entry
        
        INSERT INTO ClickTracking (ProductId, Source, SourcePage, IpAddress, DeviceType, Browser, ClickedAt)
        VALUES 
        (((@i % 5) + 1), -- Random product 1-5
         CASE (@i % 4) 
            WHEN 0 THEN 'homepage-hero' 
            WHEN 1 THEN 'blog-post' 
            WHEN 2 THEN 'category-page'
            ELSE 'search-results'
         END,
         CASE (@i % 4) 
            WHEN 0 THEN '/index.html' 
            WHEN 1 THEN '/blog.html' 
            WHEN 2 THEN '/products.html'
            ELSE '/search.html'
         END,
         '192.168.1.' + CAST((@i % 255) AS VARCHAR),
         CASE (@i % 3) 
            WHEN 0 THEN 'Desktop' 
            WHEN 1 THEN 'Mobile' 
            ELSE 'Tablet' 
         END,
         CASE (@i % 3) 
            WHEN 0 THEN 'Chrome' 
            WHEN 1 THEN 'Firefox' 
            ELSE 'Safari' 
         END,
         DATEADD(day, -@DaysAgo, DATEADD(hour, -(@i % 24), GETUTCDATE())));
        
        SET @i = @i + 1;
    END
    
    PRINT '✓ Click tracking data created (150 clicks over 30 days)';
END
GO

-- ================================================================
-- 10. CẬP NHẬT PRODUCT STATS
-- ================================================================
UPDATE Products SET 
    ViewCount = 1200, ClickCount = 450, TotalSales = 23 WHERE Id = 1;
UPDATE Products SET 
    ViewCount = 980, ClickCount = 320, TotalSales = 18 WHERE Id = 2;
UPDATE Products SET 
    ViewCount = 1560, ClickCount = 680, TotalSales = 45 WHERE Id = 3;
UPDATE Products SET 
    ViewCount = 780, ClickCount = 210, TotalSales = 12 WHERE Id = 4;
UPDATE Products SET 
    ViewCount = 1100, ClickCount = 380, TotalSales = 27 WHERE Id = 5;

PRINT '✓ Product stats updated';
GO

-- ================================================================
-- 11. TẠO THÊM SUBSCRIBERS CHO DASHBOARD
-- ================================================================
IF (SELECT COUNT(*) FROM Subscribers) < 20
BEGIN
    INSERT INTO Subscribers (Email, FirstName, LastName, Source, Status, IsConfirmed, IsActive, CreatedAt)
    VALUES 
    ('subscriber6@example.com', 'Emily', 'Davis', 'homepage-hero', 'Active', 1, 1, DATEADD(day, -28, GETUTCDATE())),
    ('subscriber7@example.com', 'David', 'Wilson', 'blog-post', 'Active', 1, 1, DATEADD(day, -26, GETUTCDATE())),
    ('subscriber8@example.com', 'Lisa', 'Martinez', 'product-page', 'Active', 1, 1, DATEADD(day, -24, GETUTCDATE())),
    ('subscriber9@example.com', 'James', 'Taylor', 'category-page', 'Active', 1, 1, DATEADD(day, -22, GETUTCDATE())),
    ('subscriber10@example.com', 'Emma', 'Anderson', 'homepage-hero', 'Active', 1, 1, DATEADD(day, -21, GETUTCDATE())),
    ('subscriber11@example.com', 'Robert', 'Thomas', 'blog-post', 'Active', 1, 1, DATEADD(day, -19, GETUTCDATE())),
    ('subscriber12@example.com', 'Olivia', 'Jackson', 'product-page', 'Active', 1, 1, DATEADD(day, -18, GETUTCDATE())),
    ('subscriber13@example.com', 'William', 'White', 'search-results', 'Active', 1, 1, DATEADD(day, -16, GETUTCDATE())),
    ('subscriber14@example.com', 'Sophia', 'Harris', 'homepage-hero', 'Active', 1, 1, DATEADD(day, -14, GETUTCDATE())),
    ('subscriber15@example.com', 'Daniel', 'Martin', 'blog-post', 'Active', 1, 1, DATEADD(day, -12, GETUTCDATE())),
    ('subscriber16@example.com', 'Ava', 'Thompson', 'product-page', 'Pending', 0, 1, DATEADD(day, -10, GETUTCDATE())),
    ('subscriber17@example.com', 'Matthew', 'Garcia', 'category-page', 'Active', 1, 1, DATEADD(day, -8, GETUTCDATE())),
    ('subscriber18@example.com', 'Isabella', 'Martinez', 'homepage-hero', 'Active', 1, 1, DATEADD(day, -6, GETUTCDATE())),
    ('subscriber19@example.com', 'Joseph', 'Robinson', 'blog-post', 'Active', 1, 1, DATEADD(day, -4, GETUTCDATE())),
    ('subscriber20@example.com', 'Mia', 'Clark', 'product-page', 'Active', 1, 1, DATEADD(day, -1, GETUTCDATE()));
    
    PRINT '✓ Additional subscribers created';
END
GO

-- ================================================================
-- 12. TẠO THÊM BLOG POSTS CHO DASHBOARD
-- ================================================================
IF (SELECT COUNT(*) FROM BlogPosts) < 8
BEGIN
    DECLARE @AuthorId2 INT = (SELECT TOP 1 Id FROM Users WHERE Role = 'Admin');
    
    INSERT INTO BlogPosts (Slug, Title, Excerpt, Content, CategoryId, AuthorId, AuthorName,
                          Status, IsPublished, IsFeatured, ViewCount, ReadTimeMinutes,
                          PublishedAt, CreatedAt, UpdatedAt)
    VALUES 
    ('seo-tips-for-beginners-2024', 
     'SEO Tips for Beginners: Complete Guide 2024',
     'Master the basics of SEO and start ranking on Google today.',
     '<h2>What is SEO?</h2><p>Search Engine Optimization helps your content rank higher...</p>',
     3, @AuthorId2, 'Admin User', 'Published', 1, 0, 567, 10,
     DATEADD(day, -8, GETUTCDATE()), DATEADD(day, -8, GETUTCDATE()), GETUTCDATE()),
    
    ('best-ai-tools-for-content-creation',
     'Best AI Tools for Content Creation in 2024',
     'Discover the top AI tools that will transform your content creation workflow.',
     '<h2>Top AI Tools</h2><p>These AI-powered tools will save you hours every day...</p>',
     2, @AuthorId2, 'Admin User', 'Published', 1, 1, 1089, 7,
     DATEADD(day, -12, GETUTCDATE()), DATEADD(day, -12, GETUTCDATE()), GETUTCDATE()),
    
    ('affiliate-marketing-mistakes-to-avoid',
     '7 Affiliate Marketing Mistakes to Avoid',
     'Learn from these common mistakes and improve your affiliate earnings.',
     '<h2>Mistake #1</h2><p>Not building an email list is the biggest mistake...</p>',
     1, @AuthorId2, 'Admin User', 'Published', 1, 0, 734, 6,
     DATEADD(day, -6, GETUTCDATE()), DATEADD(day, -6, GETUTCDATE()), GETUTCDATE()),
    
    ('video-marketing-trends-2024',
     'Video Marketing Trends You Need to Know',
     'Stay ahead with these video marketing trends dominating 2024.',
     '<h2>Trend #1: Short-Form Video</h2><p>Short videos are taking over social media...</p>',
     3, @AuthorId2, 'Admin User', 'Published', 1, 0, 456, 8,
     DATEADD(day, -4, GETUTCDATE()), DATEADD(day, -4, GETUTCDATE()), GETUTCDATE()),
    
    ('social-media-automation-guide',
     'Complete Social Media Automation Guide',
     'Learn how to automate your social media and save hours every week.',
     '<h2>Why Automate?</h2><p>Automation lets you focus on creating great content...</p>',
     3, @AuthorId2, 'Admin User', 'Published', 1, 0, 623, 9,
     DATEADD(day, -2, GETUTCDATE()), DATEADD(day, -2, GETUTCDATE()), GETUTCDATE()),
    
    ('passive-income-ideas-2024',
     '10 Passive Income Ideas That Actually Work',
     'Build real passive income streams with these proven methods.',
     '<h2>Idea #1: Affiliate Marketing</h2><p>Start promoting products you believe in...</p>',
     1, @AuthorId2, 'Admin User', 'Published', 1, 1, 1456, 12,
     DATEADD(day, -14, GETUTCDATE()), DATEADD(day, -14, GETUTCDATE()), GETUTCDATE());
    
    -- Update category post counts
    UPDATE BlogCategories SET PostCount = (SELECT COUNT(*) FROM BlogPosts WHERE CategoryId = 1 AND IsPublished = 1) WHERE Id = 1;
    UPDATE BlogCategories SET PostCount = (SELECT COUNT(*) FROM BlogPosts WHERE CategoryId = 2 AND IsPublished = 1) WHERE Id = 2;
    UPDATE BlogCategories SET PostCount = (SELECT COUNT(*) FROM BlogPosts WHERE CategoryId = 3 AND IsPublished = 1) WHERE Id = 3;
    UPDATE BlogCategories SET PostCount = (SELECT COUNT(*) FROM BlogPosts WHERE CategoryId = 4 AND IsPublished = 1) WHERE Id = 4;
    
    PRINT '✓ Additional blog posts created';
END
GO

-- ================================================================
-- HOÀN TẤT
-- ================================================================
PRINT '';
PRINT '================================================================';
PRINT '  SEED DATA COMPLETED SUCCESSFULLY!';
PRINT '================================================================';
PRINT '';
PRINT 'Login credentials:';
PRINT '  Admin User:';
PRINT '    Username: admin';
PRINT '    Email: admin@warriorplus.com';
PRINT '    Password: Admin@123';
PRINT '';
PRINT '  Editor User:';
PRINT '    Username: editor';
PRINT '    Email: editor@warriorplus.com';
PRINT '    Password: Admin@123';
PRINT '';
PRINT 'Created:';
PRINT '  - 2 Users (admin, editor)';
PRINT '  - 4 Blog Categories';
PRINT '  - 5 Products with images and bonuses';
PRINT '  - 4 Bonuses';
PRINT '  - 8+ Blog Posts';
PRINT '  - 20+ Subscribers';
PRINT '  - 150+ Click Tracking records (30 days)';
PRINT '';
PRINT 'Dashboard Analytics:';
PRINT '  - Total Clicks: 150+';
PRINT '  - Total Products: 5 (all active)';
PRINT '  - Total Blog Posts: 8+';
PRINT '  - Total Subscribers: 20+';
PRINT '  - Click trends over 30 days';
PRINT '  - Traffic sources (homepage, blog, products, search)';
PRINT '  - Top performing products with conversion rates';
PRINT '';
PRINT 'Next steps:';
PRINT '  1. Run the backend: dotnet run';
PRINT '  2. Login at: http://localhost:5000/admin/login.html';
PRINT '  3. View dashboard: http://localhost:5000/admin/dashboard.html';
PRINT '  4. Check Swagger: http://localhost:5000/swagger';
PRINT '';
PRINT '================================================================';
GO
