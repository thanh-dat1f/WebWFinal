-- =====================================================
-- WARRIORPLUS AFFILIATE DATABASE - COMPLETE EDITION
-- Production-Ready SQL Server Schema
-- Version: 1.0
-- =====================================================

USE master;
GO

-- Drop database if exists (for clean installation)
IF EXISTS (SELECT name FROM sys.databases WHERE name = 'AFFW')
BEGIN
    ALTER DATABASE AFFW SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE AFFW;
END
GO

-- Create Database
CREATE DATABASE AFFW;
GO

USE AFFW;
GO

-- =====================================================
-- 1. CORE PRODUCTS & CATALOG
-- =====================================================

-- Products Table (Main WarriorPlus Products)
CREATE TABLE Products (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Slug NVARCHAR(200) NOT NULL UNIQUE,
    Name NVARCHAR(300) NOT NULL,
    VendorName NVARCHAR(200) NOT NULL,
    Network NVARCHAR(50) NOT NULL DEFAULT 'WarriorPlus',
    
    -- Descriptions
    ShortDescription NVARCHAR(500),
    LongDescription NVARCHAR(MAX),
    Features NVARCHAR(MAX), -- JSON array of features
    
    -- Categorization
    Niche NVARCHAR(50) NOT NULL, -- AiTools, MMO, MarketingTools, etc.
    SubNiche NVARCHAR(100),
    Tags NVARCHAR(500), -- Comma separated
    
    -- URLs
    FrontendUrl NVARCHAR(500), -- Sales page
    AffiliateUrl NVARCHAR(1000) NOT NULL, -- Your affiliate link
    VideoUrl NVARCHAR(500), -- Review/demo video
    
    -- Pricing
    Price DECIMAL(18,2) NOT NULL,
    RegularPrice DECIMAL(18,2),
    Currency NVARCHAR(10) DEFAULT 'USD',
    HasMoneyBackGuarantee BIT DEFAULT 1,
    GuaranteeDays INT DEFAULT 30,
    
    -- Performance Metrics
    EPC DECIMAL(10,2), -- Earnings per click
    ConversionRate DECIMAL(5,2), -- Percentage
    RefundRate DECIMAL(5,2), -- Percentage
    TotalSales INT DEFAULT 0,
    
    -- Rankings & Quality
    Rating DECIMAL(3,2) DEFAULT 0, -- 0.00 to 5.00
    TotalReviews INT DEFAULT 0,
    IsRecommended BIT DEFAULT 0,
    IsFeatured BIT DEFAULT 0,
    IsTrending BIT DEFAULT 0,
    IsNewLaunch BIT DEFAULT 0,
    QualityScore INT DEFAULT 0, -- 0-100
    
    -- Status & Visibility
    Status NVARCHAR(20) DEFAULT 'Active', -- Active, Paused, Archived
    IsPublished BIT DEFAULT 1,
    IsAvailable BIT DEFAULT 1,
    StockStatus NVARCHAR(20) DEFAULT 'InStock', -- InStock, OutOfStock, PreOrder
    
    -- SEO
    MetaTitle NVARCHAR(200),
    MetaDescription NVARCHAR(500),
    MetaKeywords NVARCHAR(300),
    
    -- Dates
    LaunchDate DATETIME2,
    ExpiryDate DATETIME2,
    LastPromotedAt DATETIME2,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2 DEFAULT GETDATE(),
    
    -- Stats
    ViewCount INT DEFAULT 0,
    ClickCount INT DEFAULT 0,
    
    INDEX IX_Products_Slug (Slug),
    INDEX IX_Products_Niche (Niche),
    INDEX IX_Products_Status (Status, IsPublished),
    INDEX IX_Products_Rating (Rating DESC),
    INDEX IX_Products_LaunchDate (LaunchDate DESC)
);
GO

-- Product Images
CREATE TABLE ProductImages (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ProductId INT NOT NULL,
    ImageUrl NVARCHAR(1000) NOT NULL,
    ImageType NVARCHAR(50), -- Primary, Gallery, Thumbnail, Banner
    AltText NVARCHAR(200),
    IsPrimary BIT DEFAULT 0,
    DisplayOrder INT DEFAULT 0,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE CASCADE,
    INDEX IX_ProductImages_ProductId (ProductId)
);
GO

-- Product OTOs (One Time Offers / Upsells)
CREATE TABLE ProductOtos (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ProductId INT NOT NULL,
    Title NVARCHAR(200) NOT NULL,
    Description NVARCHAR(1000),
    Price DECIMAL(18,2) NOT NULL,
    IsMainOffer BIT DEFAULT 0,
    OtoLevel INT DEFAULT 1, -- OTO1, OTO2, OTO3, etc.
    DisplayOrder INT DEFAULT 0,
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE CASCADE,
    INDEX IX_ProductOtos_ProductId (ProductId)
);
GO

-- Product Vendors (Extended Info)
CREATE TABLE Vendors (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL UNIQUE,
    Email NVARCHAR(200),
    Website NVARCHAR(500),
    Bio NVARCHAR(MAX),
    AvatarUrl NVARCHAR(500),
    TotalProducts INT DEFAULT 0,
    AverageRating DECIMAL(3,2) DEFAULT 0,
    IsVerified BIT DEFAULT 0,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    
    INDEX IX_Vendors_Name (Name)
);
GO

-- Product Categories (Hierarchical)
CREATE TABLE Categories (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    Slug NVARCHAR(100) NOT NULL UNIQUE,
    ParentId INT NULL,
    Description NVARCHAR(500),
    IconUrl NVARCHAR(500),
    DisplayOrder INT DEFAULT 0,
    IsActive BIT DEFAULT 1,
    ProductCount INT DEFAULT 0,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (ParentId) REFERENCES Categories(Id),
    INDEX IX_Categories_Slug (Slug),
    INDEX IX_Categories_ParentId (ParentId)
);
GO

-- Product-Category Mapping (Many-to-Many)
CREATE TABLE ProductCategories (
    ProductId INT NOT NULL,
    CategoryId INT NOT NULL,
    IsPrimary BIT DEFAULT 0,
    
    PRIMARY KEY (ProductId, CategoryId),
    FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE CASCADE,
    FOREIGN KEY (CategoryId) REFERENCES Categories(Id) ON DELETE CASCADE
);
GO

-- =====================================================
-- 2. BONUS SYSTEM
-- =====================================================

CREATE TABLE Bonuses (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Slug NVARCHAR(200) NOT NULL UNIQUE,
    Title NVARCHAR(300) NOT NULL,
    Description NVARCHAR(MAX),
    ShortDescription NVARCHAR(500),
    
    -- Value & Type
    ValueDisplayed DECIMAL(18,2) DEFAULT 0, -- Display value ($297)
    BonusType NVARCHAR(50), -- Software, Training, Template, Ebook, Service
    
    -- Access
    AccessType NVARCHAR(50) NOT NULL, -- DownloadLink, GoogleDrive, MembershipArea, EmailDelivery
    AccessUrl NVARCHAR(1000),
    AccessInstructions NVARCHAR(MAX),
    
    -- Media
    ThumbnailUrl NVARCHAR(500),
    PreviewUrl NVARCHAR(500),
    
    -- Status
    IsActive BIT DEFAULT 1,
    IsExclusive BIT DEFAULT 0, -- Exclusive bonus
    IsFastAction BIT DEFAULT 0, -- Limited time bonus
    ExpiryDate DATETIME2,
    
    -- Stats
    DownloadCount INT DEFAULT 0,
    
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2 DEFAULT GETDATE(),
    
    INDEX IX_Bonuses_Slug (Slug),
    INDEX IX_Bonuses_IsActive (IsActive)
);
GO

-- Product-Bonus Mapping (Many-to-Many)
CREATE TABLE ProductBonuses (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ProductId INT NOT NULL,
    BonusId INT NOT NULL,
    DisplayOrder INT DEFAULT 0,
    IsHighlighted BIT DEFAULT 0,
    AddedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE CASCADE,
    FOREIGN KEY (BonusId) REFERENCES Bonuses(Id) ON DELETE CASCADE,
    INDEX IX_ProductBonuses_ProductId (ProductId),
    INDEX IX_ProductBonuses_BonusId (BonusId),
    CONSTRAINT UQ_ProductBonus UNIQUE (ProductId, BonusId)
);
GO

-- Bonus Claims (Track who claimed bonuses)
CREATE TABLE BonusClaims (
    Id INT PRIMARY KEY IDENTITY(1,1),
    BonusId INT NOT NULL,
    SubscriberId INT NULL,
    Email NVARCHAR(200) NOT NULL,
    ProductId INT NULL,
    ClaimToken NVARCHAR(100) UNIQUE,
    IpAddress NVARCHAR(50),
    ClaimedAt DATETIME2 DEFAULT GETDATE(),
    IsDelivered BIT DEFAULT 0,
    DeliveredAt DATETIME2,
    
    FOREIGN KEY (BonusId) REFERENCES Bonuses(Id),
    FOREIGN KEY (ProductId) REFERENCES Products(Id),
    INDEX IX_BonusClaims_Email (Email),
    INDEX IX_BonusClaims_ClaimToken (ClaimToken)
);
GO

-- =====================================================
-- 3. BLOG & CONTENT SYSTEM
-- =====================================================

-- Blog Categories (Create before BlogPosts)
CREATE TABLE BlogCategories (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL UNIQUE,
    Slug NVARCHAR(100) NOT NULL UNIQUE,
    Description NVARCHAR(500),
    PostCount INT DEFAULT 0,
    DisplayOrder INT DEFAULT 0,
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    
    INDEX IX_BlogCategories_Slug (Slug)
);
GO

-- Users Table (needed for BlogPosts author)
CREATE TABLE Users (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Username NVARCHAR(100) NOT NULL UNIQUE,
    Email NVARCHAR(200) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(500) NOT NULL,
    
    -- Profile
    FirstName NVARCHAR(100),
    LastName NVARCHAR(100),
    AvatarUrl NVARCHAR(500),
    Bio NVARCHAR(1000),
    
    -- Role & Permissions
    Role NVARCHAR(20) NOT NULL DEFAULT 'Editor', -- Admin, Editor, Viewer
    Permissions NVARCHAR(MAX), -- JSON array
    
    -- Status
    IsActive BIT DEFAULT 1,
    IsEmailVerified BIT DEFAULT 0,
    IsTwoFactorEnabled BIT DEFAULT 0,
    
    -- Tokens
    EmailVerificationToken NVARCHAR(100),
    PasswordResetToken NVARCHAR(100),
    PasswordResetExpiry DATETIME2,
    RefreshToken NVARCHAR(500),
    RefreshTokenExpiry DATETIME2,
    
    -- Activity
    LastLoginAt DATETIME2,
    LastLoginIp NVARCHAR(50),
    LoginCount INT DEFAULT 0,
    FailedLoginAttempts INT DEFAULT 0,
    LockedUntil DATETIME2,
    
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2 DEFAULT GETDATE(),
    
    INDEX IX_Users_Username (Username),
    INDEX IX_Users_Email (Email),
    INDEX IX_Users_Role (Role)
);
GO

-- Blog Posts
CREATE TABLE BlogPosts (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Slug NVARCHAR(200) NOT NULL UNIQUE,
    Title NVARCHAR(300) NOT NULL,
    Excerpt NVARCHAR(500),
    Content NVARCHAR(MAX) NOT NULL,
    
    -- Media
    FeaturedImageUrl NVARCHAR(500),
    VideoUrl NVARCHAR(500),
    
    -- Categorization
    CategoryId INT NULL,
    Tags NVARCHAR(500), -- Comma separated
    
    -- Author
    AuthorId INT NULL,
    AuthorName NVARCHAR(200),
    
    -- SEO
    MetaTitle NVARCHAR(200),
    MetaDescription NVARCHAR(500),
    MetaKeywords NVARCHAR(300),
    
    -- Status
    Status NVARCHAR(20) DEFAULT 'Draft', -- Draft, Published, Scheduled, Archived
    IsPublished BIT DEFAULT 0,
    IsFeatured BIT DEFAULT 0,
    
    -- Stats
    ViewCount INT DEFAULT 0,
    LikeCount INT DEFAULT 0,
    CommentCount INT DEFAULT 0,
    ShareCount INT DEFAULT 0,
    ReadTimeMinutes INT DEFAULT 5,
    
    -- Dates
    PublishedAt DATETIME2,
    ScheduledFor DATETIME2,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (CategoryId) REFERENCES BlogCategories(Id) ON DELETE SET NULL,
    FOREIGN KEY (AuthorId) REFERENCES Users(Id) ON DELETE SET NULL,
    INDEX IX_BlogPosts_Slug (Slug),
    INDEX IX_BlogPosts_Status (Status, IsPublished),
    INDEX IX_BlogPosts_PublishedAt (PublishedAt DESC),
    INDEX IX_BlogPosts_CategoryId (CategoryId)
);
GO

-- Blog Comments
CREATE TABLE BlogComments (
    Id INT PRIMARY KEY IDENTITY(1,1),
    BlogPostId INT NOT NULL,
    ParentCommentId INT NULL, -- For nested comments
    AuthorName NVARCHAR(200) NOT NULL,
    AuthorEmail NVARCHAR(200) NOT NULL,
    Content NVARCHAR(2000) NOT NULL,
    IsApproved BIT DEFAULT 0,
    IsSpam BIT DEFAULT 0,
    IpAddress NVARCHAR(50),
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (BlogPostId) REFERENCES BlogPosts(Id) ON DELETE CASCADE,
    FOREIGN KEY (ParentCommentId) REFERENCES BlogComments(Id),
    INDEX IX_BlogComments_BlogPostId (BlogPostId),
    INDEX IX_BlogComments_IsApproved (IsApproved)
);
GO

-- =====================================================
-- 4. SUBSCRIBERS & EMAIL MARKETING
-- =====================================================

CREATE TABLE Subscribers (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Email NVARCHAR(200) NOT NULL UNIQUE,
    FirstName NVARCHAR(100),
    LastName NVARCHAR(100),
    
    -- Source tracking
    Source NVARCHAR(100), -- landing, popup, review-page, bonus-page
    SourceUrl NVARCHAR(500),
    ReferralCode NVARCHAR(50),
    
    -- Segmentation
    Tags NVARCHAR(500), -- Comma separated
    Interests NVARCHAR(500), -- AI Tools, MMO, Marketing
    
    -- Status
    Status NVARCHAR(20) DEFAULT 'Pending', -- Pending, Active, Unsubscribed, Bounced
    IsConfirmed BIT DEFAULT 0,
    IsActive BIT DEFAULT 1,
    
    -- Tokens
    ConfirmationToken NVARCHAR(100),
    UnsubscribeToken NVARCHAR(100) UNIQUE,
    
    -- Stats
    EmailsSent INT DEFAULT 0,
    EmailsOpened INT DEFAULT 0,
    EmailsClicked INT DEFAULT 0,
    PurchaseCount INT DEFAULT 0,
    TotalRevenue DECIMAL(18,2) DEFAULT 0,
    
    -- Dates
    ConfirmedAt DATETIME2,
    UnsubscribedAt DATETIME2,
    LastEmailSentAt DATETIME2,
    LastOpenedAt DATETIME2,
    LastClickedAt DATETIME2,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    
    -- Tracking
    IpAddress NVARCHAR(50),
    UserAgent NVARCHAR(500),
    Country NVARCHAR(100),
    City NVARCHAR(100),
    
    INDEX IX_Subscribers_Email (Email),
    INDEX IX_Subscribers_Status (Status),
    INDEX IX_Subscribers_CreatedAt (CreatedAt DESC)
);
GO

-- Email Campaigns
CREATE TABLE EmailCampaigns (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Subject NVARCHAR(300) NOT NULL,
    PreviewText NVARCHAR(200),
    HtmlContent NVARCHAR(MAX),
    TextContent NVARCHAR(MAX),
    
    -- Targeting
    TargetSegment NVARCHAR(100), -- All, NewSubscribers, Engaged, Buyers
    TargetTags NVARCHAR(500),
    
    -- Status
    Status NVARCHAR(20) DEFAULT 'Draft', -- Draft, Scheduled, Sending, Sent, Paused
    
    -- Stats
    TotalRecipients INT DEFAULT 0,
    SentCount INT DEFAULT 0,
    OpenedCount INT DEFAULT 0,
    ClickedCount INT DEFAULT 0,
    BouncedCount INT DEFAULT 0,
    UnsubscribedCount INT DEFAULT 0,
    
    -- Dates
    ScheduledFor DATETIME2,
    SentAt DATETIME2,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    
    INDEX IX_EmailCampaigns_Status (Status),
    INDEX IX_EmailCampaigns_ScheduledFor (ScheduledFor)
);
GO

-- Email Campaign Logs
CREATE TABLE EmailCampaignLogs (
    Id INT PRIMARY KEY IDENTITY(1,1),
    CampaignId INT NOT NULL,
    SubscriberId INT NOT NULL,
    Status NVARCHAR(20), -- Sent, Opened, Clicked, Bounced, Failed
    EventType NVARCHAR(50), -- Sent, Opened, Clicked, Unsubscribed
    ClickedUrl NVARCHAR(1000),
    ErrorMessage NVARCHAR(500),
    EventAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (CampaignId) REFERENCES EmailCampaigns(Id) ON DELETE CASCADE,
    FOREIGN KEY (SubscriberId) REFERENCES Subscribers(Id) ON DELETE CASCADE,
    INDEX IX_EmailCampaignLogs_CampaignId (CampaignId),
    INDEX IX_EmailCampaignLogs_SubscriberId (SubscriberId)
);
GO

-- =====================================================
-- 5. TRACKING & ANALYTICS
-- =====================================================

-- Click Tracking
CREATE TABLE ClickTracking (
    Id BIGINT PRIMARY KEY IDENTITY(1,1),
    
    -- Product info
    ProductId INT NULL,
    ProductSlug NVARCHAR(200),
    
    -- Source tracking
    Source NVARCHAR(200) NOT NULL, -- homepage-hero, review-cta-top, bonus-page-bottom
    SourcePage NVARCHAR(500),
    Campaign NVARCHAR(100),
    Medium NVARCHAR(50),
    
    -- User tracking
    SubscriberId INT NULL,
    SessionId NVARCHAR(100),
    IpAddress NVARCHAR(50),
    UserAgent NVARCHAR(1000),
    DeviceType NVARCHAR(20), -- Desktop, Mobile, Tablet
    Browser NVARCHAR(50),
    Os NVARCHAR(50),
    
    -- Geo
    Country NVARCHAR(100),
    City NVARCHAR(100),
    
    -- Referrer
    Referer NVARCHAR(1000),
    LandingPage NVARCHAR(500),
    
    -- Timestamp
    ClickedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE SET NULL,
    FOREIGN KEY (SubscriberId) REFERENCES Subscribers(Id) ON DELETE SET NULL,
    INDEX IX_ClickTracking_ProductId (ProductId),
    INDEX IX_ClickTracking_ClickedAt (ClickedAt DESC),
    INDEX IX_ClickTracking_Source (Source)
);
GO

-- Page Views
CREATE TABLE PageViews (
    Id BIGINT PRIMARY KEY IDENTITY(1,1),
    PageUrl NVARCHAR(500) NOT NULL,
    PageTitle NVARCHAR(300),
    PageType NVARCHAR(50), -- Home, Product, Blog, Bonus
    
    -- Related entities
    ProductId INT NULL,
    BlogPostId INT NULL,
    
    -- User tracking
    SessionId NVARCHAR(100),
    SubscriberId INT NULL,
    IpAddress NVARCHAR(50),
    UserAgent NVARCHAR(1000),
    DeviceType NVARCHAR(20),
    
    -- Referrer
    Referer NVARCHAR(1000),
    
    -- Time tracking
    TimeOnPage INT, -- Seconds
    ViewedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE SET NULL,
    FOREIGN KEY (BlogPostId) REFERENCES BlogPosts(Id) ON DELETE SET NULL,
    INDEX IX_PageViews_PageUrl (PageUrl),
    INDEX IX_PageViews_ViewedAt (ViewedAt DESC),
    INDEX IX_PageViews_ProductId (ProductId)
);
GO

-- Conversion Tracking
CREATE TABLE ConversionTracking (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ProductId INT NOT NULL,
    SubscriberId INT NULL,
    
    -- Conversion details
    ConversionType NVARCHAR(50), -- Sale, Lead, Trial, Optin
    Revenue DECIMAL(18,2) DEFAULT 0,
    Commission DECIMAL(18,2) DEFAULT 0,
    
    -- Attribution
    FirstClickSource NVARCHAR(200),
    LastClickSource NVARCHAR(200),
    
    -- Tracking
    OrderId NVARCHAR(100),
    TransactionId NVARCHAR(100),
    
    ConvertedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (ProductId) REFERENCES Products(Id),
    FOREIGN KEY (SubscriberId) REFERENCES Subscribers(Id) ON DELETE SET NULL,
    INDEX IX_ConversionTracking_ProductId (ProductId),
    INDEX IX_ConversionTracking_ConvertedAt (ConvertedAt DESC)
);
GO

-- =====================================================
-- 6. REVIEWS & TESTIMONIALS
-- =====================================================

CREATE TABLE ProductReviews (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ProductId INT NOT NULL,
    
    -- Reviewer
    ReviewerName NVARCHAR(200) NOT NULL,
    ReviewerEmail NVARCHAR(200),
    ReviewerAvatarUrl NVARCHAR(500),
    IsPurchaseVerified BIT DEFAULT 0,
    
    -- Review content
    Rating INT NOT NULL CHECK (Rating >= 1 AND Rating <= 5),
    Title NVARCHAR(200),
    Content NVARCHAR(MAX) NOT NULL,
    
    -- Pros & Cons
    Pros NVARCHAR(MAX), -- JSON array
    Cons NVARCHAR(MAX), -- JSON array
    
    -- Status
    IsApproved BIT DEFAULT 0,
    IsFeatured BIT DEFAULT 0,
    
    -- Stats
    HelpfulCount INT DEFAULT 0,
    NotHelpfulCount INT DEFAULT 0,
    
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE CASCADE,
    INDEX IX_ProductReviews_ProductId (ProductId),
    INDEX IX_ProductReviews_IsApproved (IsApproved)
);
GO

-- Testimonials (Site-wide)
CREATE TABLE Testimonials (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Position NVARCHAR(200),
    Company NVARCHAR(200),
    AvatarUrl NVARCHAR(500),
    Content NVARCHAR(1000) NOT NULL,
    Rating INT DEFAULT 5,
    IsActive BIT DEFAULT 1,
    IsFeatured BIT DEFAULT 0,
    DisplayOrder INT DEFAULT 0,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    
    INDEX IX_Testimonials_IsActive (IsActive),
    INDEX IX_Testimonials_DisplayOrder (DisplayOrder)
);
GO

-- =====================================================
-- 7. USER ACTIVITY LOGS
-- =====================================================

CREATE TABLE UserActivityLogs (
    Id BIGINT PRIMARY KEY IDENTITY(1,1),
    UserId INT NOT NULL,
    Action NVARCHAR(200) NOT NULL, -- Login, CreateProduct, UpdateBlog, etc.
    EntityType NVARCHAR(100), -- Product, Blog, Bonus
    EntityId INT,
    Details NVARCHAR(MAX), -- JSON
    IpAddress NVARCHAR(50),
    UserAgent NVARCHAR(500),
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    
    FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE,
    INDEX IX_UserActivityLogs_UserId (UserId),
    INDEX IX_UserActivityLogs_CreatedAt (CreatedAt DESC)
);
GO

-- =====================================================
-- 8. SETTINGS & CONFIGURATION
-- =====================================================

CREATE TABLE SiteSettings (
    Id INT PRIMARY KEY IDENTITY(1,1),
    SettingKey NVARCHAR(100) NOT NULL UNIQUE,
    SettingValue NVARCHAR(MAX),
    DataType NVARCHAR(20), -- String, Int, Bool, JSON
    Category NVARCHAR(50), -- General, SEO, Email, Social
    Description NVARCHAR(500),
    IsPublic BIT DEFAULT 0,
    UpdatedAt DATETIME2 DEFAULT GETDATE(),
    
    INDEX IX_SiteSettings_SettingKey (SettingKey),
    INDEX IX_SiteSettings_Category (Category)
);
GO

-- =====================================================
-- 9. POPUPS & LEAD MAGNETS
-- =====================================================

CREATE TABLE Popups (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Title NVARCHAR(300),
    Description NVARCHAR(1000),
    ImageUrl NVARCHAR(500),
    
    -- Type
    PopupType NVARCHAR(50), -- ExitIntent, TimeDelay, ScrollTrigger, Welcome
    TriggerDelay INT DEFAULT 5000, -- milliseconds
    TriggerScrollPercentage INT DEFAULT 50,
    
    -- Display rules
    Pages NVARCHAR(MAX), -- JSON array of page patterns
    ShowOnMobile BIT DEFAULT 1,
    ShowOnDesktop BIT DEFAULT 1,
    
    -- CTA
    CtaText NVARCHAR(100),
    CtaUrl NVARCHAR(500),
    
    -- Status
    IsActive BIT DEFAULT 1,
    
    -- Stats
    ViewCount INT DEFAULT 0,
    ConversionCount INT DEFAULT 0,
    
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2 DEFAULT GETDATE()
);
GO

-- =====================================================
-- 10. NOTIFICATIONS & ALERTS
-- =====================================================

CREATE TABLE Notifications (
    Id INT PRIMARY KEY IDENTITY(1,1),
    UserId INT NULL,
    Type NVARCHAR(50), -- NewSubscriber, NewSale, NewReview, LowStock
    Title NVARCHAR(200) NOT NULL,
    Message NVARCHAR(1000) NOT NULL,
    ActionUrl NVARCHAR(500),
    IsRead BIT DEFAULT 0,
    Priority NVARCHAR(20) DEFAULT 'Normal', -- Low, Normal, High, Urgent
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    ReadAt DATETIME2,
    
    FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE,
    INDEX IX_Notifications_UserId (UserId),
    INDEX IX_Notifications_IsRead (IsRead),
    INDEX IX_Notifications_CreatedAt (CreatedAt DESC)
);
GO

-- =====================================================
-- ADDITIONAL PERFORMANCE INDEXES
-- =====================================================

CREATE INDEX IX_Products_Niche_Rating ON Products(Niche, Rating DESC);
CREATE INDEX IX_Products_Status_Featured ON Products(Status, IsFeatured DESC);
CREATE INDEX IX_BlogPosts_Status_PublishedAt ON BlogPosts(Status, PublishedAt DESC);
CREATE INDEX IX_Subscribers_Status_CreatedAt ON Subscribers(Status, CreatedAt DESC);
CREATE INDEX IX_ClickTracking_ProductId_ClickedAt ON ClickTracking(ProductId, ClickedAt DESC);
GO

-- =====================================================
-- VIEWS FOR COMMON QUERIES
-- =====================================================

-- Product Performance Summary
GO
CREATE VIEW vw_ProductPerformance AS
SELECT 
    p.Id,
    p.Name,
    p.Slug,
    p.Price,
    p.Rating,
    p.ViewCount,
    p.ClickCount,
    p.TotalSales,
    p.IsRecommended,
    p.IsFeatured,
    p.IsTrending,
    COUNT(DISTINCT pb.BonusId) AS BonusCount,
    COUNT(DISTINCT pr.Id) AS ReviewCount,
    CASE WHEN p.ClickCount > 0 THEN (CAST(p.TotalSales AS FLOAT) / p.ClickCount) * 100 ELSE 0 END AS ActualConversionRate,
    p.CreatedAt,
    p.LaunchDate
FROM Products p
LEFT JOIN ProductBonuses pb ON p.Id = pb.ProductId
LEFT JOIN ProductReviews pr ON p.Id = pr.ProductId AND pr.IsApproved = 1
WHERE p.Status = 'Active'
GROUP BY p.Id, p.Name, p.Slug, p.Price, p.Rating, p.ViewCount, p.ClickCount, 
         p.TotalSales, p.CreatedAt, p.LaunchDate, p.IsRecommended, p.IsFeatured, p.IsTrending;
GO

-- Daily Analytics Summary
CREATE VIEW vw_DailyAnalytics AS
SELECT 
    CAST(ClickedAt AS DATE) AS AnalyticsDate,
    COUNT(*) AS TotalClicks,
    COUNT(DISTINCT ProductId) AS UniqueProducts,
    COUNT(DISTINCT IpAddress) AS UniqueVisitors,
    COUNT(DISTINCT SessionId) AS UniqueSessions
FROM ClickTracking
GROUP BY CAST(ClickedAt AS DATE);
GO

-- Top Performing Products (Last 30 Days)
CREATE VIEW vw_TopProducts30Days AS
SELECT TOP 20
    p.Id,
    p.Name,
    p.Slug,
    p.Price,
    p.Rating,
    COUNT(ct.Id) AS RecentClicks,
    p.TotalSales,
    p.EPC
FROM Products p
LEFT JOIN ClickTracking ct ON p.Id = ct.ProductId 
    AND ct.ClickedAt >= DATEADD(day, -30, GETDATE())
WHERE p.Status = 'Active' AND p.IsPublished = 1
GROUP BY p.Id, p.Name, p.Slug, p.Price, p.Rating, p.TotalSales, p.EPC
ORDER BY RecentClicks DESC, p.Rating DESC;
GO

-- Subscriber Engagement View
CREATE VIEW vw_SubscriberEngagement AS
SELECT 
    s.Id,
    s.Email,
    s.FirstName,
    s.LastName,
    s.Status,
    s.Source,
    s.EmailsSent,
    s.EmailsOpened,
    s.EmailsClicked,
    s.PurchaseCount,
    s.TotalRevenue,
    CASE 
        WHEN s.EmailsSent > 0 THEN (CAST(s.EmailsOpened AS FLOAT) / s.EmailsSent) * 100 
        ELSE 0 
    END AS OpenRate,
    CASE 
        WHEN s.EmailsOpened > 0 THEN (CAST(s.EmailsClicked AS FLOAT) / s.EmailsOpened) * 100 
        ELSE 0 
    END AS ClickThroughRate,
    s.CreatedAt,
    s.LastEmailSentAt
FROM Subscribers s
WHERE s.Status = 'Active';
GO

-- =====================================================
-- STORED PROCEDURES
-- =====================================================

-- Increment Product Click Count
GO
CREATE PROCEDURE sp_IncrementProductClick
    @ProductId INT
AS
BEGIN
    SET NOCOUNT ON;
    
    UPDATE Products 
    SET ClickCount = ClickCount + 1,
        UpdatedAt = GETDATE()
    WHERE Id = @ProductId;
END;
GO

-- Update Product Rating
CREATE PROCEDURE sp_UpdateProductRating
    @ProductId INT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @AvgRating DECIMAL(3,2);
    DECLARE @ReviewCount INT;
    
    SELECT 
        @AvgRating = AVG(CAST(Rating AS DECIMAL(3,2))),
        @ReviewCount = COUNT(*)
    FROM ProductReviews
    WHERE ProductId = @ProductId AND IsApproved = 1;
    
    UPDATE Products
    SET Rating = ISNULL(@AvgRating, 0),
        TotalReviews = ISNULL(@ReviewCount, 0),
        UpdatedAt = GETDATE()
    WHERE Id = @ProductId;
END;
GO

-- Get Product Analytics
CREATE PROCEDURE sp_GetProductAnalytics
    @ProductId INT,
    @DateFrom DATETIME2 = NULL,
    @DateTo DATETIME2 = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    SET @DateFrom = COALESCE(@DateFrom, DATEADD(day, -30, GETDATE()));
    SET @DateTo = COALESCE(@DateTo, GETDATE());
    
    SELECT 
        p.Id,
        p.Name,
        p.Slug,
        p.Price,
        p.Rating,
        p.TotalReviews,
        p.ViewCount,
        p.ClickCount,
        p.TotalSales,
        COUNT(DISTINCT ct.Id) AS ClicksInPeriod,
        COUNT(DISTINCT pv.Id) AS ViewsInPeriod,
        COUNT(DISTINCT conv.Id) AS ConversionsInPeriod,
        ISNULL(SUM(conv.Revenue), 0) AS RevenueInPeriod,
        COUNT(DISTINCT pb.BonusId) AS TotalBonuses
    FROM Products p
    LEFT JOIN ClickTracking ct ON p.Id = ct.ProductId 
        AND ct.ClickedAt BETWEEN @DateFrom AND @DateTo
    LEFT JOIN PageViews pv ON p.Id = pv.ProductId 
        AND pv.ViewedAt BETWEEN @DateFrom AND @DateTo
    LEFT JOIN ConversionTracking conv ON p.Id = conv.ProductId 
        AND conv.ConvertedAt BETWEEN @DateFrom AND @DateTo
    LEFT JOIN ProductBonuses pb ON p.Id = pb.ProductId
    WHERE p.Id = @ProductId
    GROUP BY p.Id, p.Name, p.Slug, p.Price, p.Rating, p.TotalReviews, 
             p.ViewCount, p.ClickCount, p.TotalSales;
END;
GO

-- Get Dashboard Overview
CREATE PROCEDURE sp_GetDashboardOverview
    @DateFrom DATETIME2 = NULL,
    @DateTo DATETIME2 = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    SET @DateFrom = COALESCE(@DateFrom, DATEADD(day, -30, GETDATE()));
    SET @DateTo = COALESCE(@DateTo, GETDATE());
    
    -- Overall Stats
    SELECT 
        (SELECT COUNT(*) FROM Products WHERE IsPublished = 1) AS TotalProducts,
        (SELECT COUNT(*) FROM Subscribers WHERE Status = 'Active') AS TotalSubscribers,
        (SELECT COUNT(*) FROM ClickTracking WHERE ClickedAt BETWEEN @DateFrom AND @DateTo) AS TotalClicks,
        (SELECT COUNT(*) FROM PageViews WHERE ViewedAt BETWEEN @DateFrom AND @DateTo) AS TotalPageViews,
        (SELECT COUNT(*) FROM ConversionTracking WHERE ConvertedAt BETWEEN @DateFrom AND @DateTo) AS TotalConversions,
        (SELECT COALESCE(SUM(Revenue), 0) FROM ConversionTracking WHERE ConvertedAt BETWEEN @DateFrom AND @DateTo) AS TotalRevenue,
        (SELECT COUNT(*) FROM BlogPosts WHERE IsPublished = 1) AS TotalBlogPosts,
        (SELECT COUNT(*) FROM Bonuses WHERE IsActive = 1) AS TotalBonuses;
        
    -- Top 10 Products by Clicks
    SELECT TOP 10
        p.Id,
        p.Name,
        p.Slug,
        p.Price,
        p.Rating,
        COUNT(ct.Id) AS Clicks
    FROM Products p
    INNER JOIN ClickTracking ct ON p.Id = ct.ProductId
    WHERE ct.ClickedAt BETWEEN @DateFrom AND @DateTo
    GROUP BY p.Id, p.Name, p.Slug, p.Price, p.Rating
    ORDER BY Clicks DESC;
    
    -- Recent Subscribers
    SELECT TOP 10
        Id,
        Email,
        FirstName,
        LastName,
        Source,
        CreatedAt
    FROM Subscribers
    WHERE CreatedAt BETWEEN @DateFrom AND @DateTo
    ORDER BY CreatedAt DESC;
    
    -- Traffic Sources
    SELECT 
        Source,
        COUNT(*) AS ClickCount
    FROM ClickTracking
    WHERE ClickedAt BETWEEN @DateFrom AND @DateTo
    GROUP BY Source
    ORDER BY ClickCount DESC;
END;
GO

-- Search Products
CREATE PROCEDURE sp_SearchProducts
    @SearchTerm NVARCHAR(200) = NULL,
    @Niche NVARCHAR(50) = NULL,
    @MinPrice DECIMAL(18,2) = NULL,
    @MaxPrice DECIMAL(18,2) = NULL,
    @MinRating DECIMAL(3,2) = NULL,
    @IsFeatured BIT = NULL,
    @IsRecommended BIT = NULL,
    @SortBy NVARCHAR(50) = 'LaunchDate', -- LaunchDate, Rating, Price, EPC, ConversionRate
    @SortOrder NVARCHAR(4) = 'DESC',
    @PageNumber INT = 1,
    @PageSize INT = 20
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @Offset INT = (@PageNumber - 1) * @PageSize;
    
    WITH FilteredProducts AS (
        SELECT 
            p.*,
            (SELECT ImageUrl FROM ProductImages WHERE ProductId = p.Id AND IsPrimary = 1) AS PrimaryImageUrl,
            (SELECT COUNT(*) FROM ProductBonuses WHERE ProductId = p.Id) AS BonusCount
        FROM Products p
        WHERE p.IsPublished = 1
            AND p.Status = 'Active'
            AND (@SearchTerm IS NULL OR p.Name LIKE '%' + @SearchTerm + '%' OR p.ShortDescription LIKE '%' + @SearchTerm + '%')
            AND (@Niche IS NULL OR p.Niche = @Niche)
            AND (@MinPrice IS NULL OR p.Price >= @MinPrice)
            AND (@MaxPrice IS NULL OR p.Price <= @MaxPrice)
            AND (@MinRating IS NULL OR p.Rating >= @MinRating)
            AND (@IsFeatured IS NULL OR p.IsFeatured = @IsFeatured)
            AND (@IsRecommended IS NULL OR p.IsRecommended = @IsRecommended)
    )
    SELECT *,
           (SELECT COUNT(*) FROM FilteredProducts) AS TotalCount
    FROM FilteredProducts
    ORDER BY 
        CASE WHEN @SortBy = 'LaunchDate' AND @SortOrder = 'DESC' THEN LaunchDate END DESC,
        CASE WHEN @SortBy = 'LaunchDate' AND @SortOrder = 'ASC' THEN LaunchDate END ASC,
        CASE WHEN @SortBy = 'Rating' AND @SortOrder = 'DESC' THEN Rating END DESC,
        CASE WHEN @SortBy = 'Rating' AND @SortOrder = 'ASC' THEN Rating END ASC,
        CASE WHEN @SortBy = 'Price' AND @SortOrder = 'DESC' THEN Price END DESC,
        CASE WHEN @SortBy = 'Price' AND @SortOrder = 'ASC' THEN Price END ASC,
        CASE WHEN @SortBy = 'EPC' AND @SortOrder = 'DESC' THEN EPC END DESC,
        CASE WHEN @SortBy = 'EPC' AND @SortOrder = 'ASC' THEN EPC END ASC
    OFFSET @Offset ROWS
    FETCH NEXT @PageSize ROWS ONLY;
END;
GO

-- Increment Product View Count
CREATE PROCEDURE sp_IncrementProductView
    @ProductId INT
AS
BEGIN
    SET NOCOUNT ON;
    
    UPDATE Products 
    SET ViewCount = ViewCount + 1,
        UpdatedAt = GETDATE()
    WHERE Id = @ProductId;
END;
GO

-- Get Trending Products
CREATE PROCEDURE sp_GetTrendingProducts
    @Days INT = 7,
    @TopCount INT = 10
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @DateFrom DATETIME2 = DATEADD(day, -@Days, GETDATE());
    
    SELECT TOP (@TopCount)
        p.Id,
        p.Slug,
        p.Name,
        p.VendorName,
        p.ShortDescription,
        p.Price,
        p.Rating,
        p.TotalReviews,
        p.IsRecommended,
        p.IsFeatured,
        (SELECT ImageUrl FROM ProductImages WHERE ProductId = p.Id AND IsPrimary = 1) AS PrimaryImageUrl,
        COUNT(ct.Id) AS RecentClicks,
        COUNT(DISTINCT pv.Id) AS RecentViews
    FROM Products p
    LEFT JOIN ClickTracking ct ON p.Id = ct.ProductId AND ct.ClickedAt >= @DateFrom
    LEFT JOIN PageViews pv ON p.Id = pv.ProductId AND pv.ViewedAt >= @DateFrom
    WHERE p.IsPublished = 1 AND p.Status = 'Active'
    GROUP BY p.Id, p.Slug, p.Name, p.VendorName, p.ShortDescription, 
             p.Price, p.Rating, p.TotalReviews, p.IsRecommended, p.IsFeatured
    ORDER BY RecentClicks DESC, RecentViews DESC, p.Rating DESC;
END;
GO

-- Export Subscribers
CREATE PROCEDURE sp_ExportSubscribers
    @Status NVARCHAR(20) = NULL,
    @DateFrom DATETIME2 = NULL,
    @DateTo DATETIME2 = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        Email,
        FirstName,
        LastName,
        Source,
        Status,
        IsConfirmed,
        EmailsSent,
        EmailsOpened,
        EmailsClicked,
        PurchaseCount,
        TotalRevenue,
        CreatedAt,
        ConfirmedAt
    FROM Subscribers
    WHERE (@Status IS NULL OR Status = @Status)
        AND (@DateFrom IS NULL OR CreatedAt >= @DateFrom)
        AND (@DateTo IS NULL OR CreatedAt <= @DateTo)
    ORDER BY CreatedAt DESC;
END;
GO

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Auto-update Blog Post Comment Count
GO
CREATE TRIGGER trg_BlogComments_UpdateCount
ON BlogComments
AFTER INSERT, DELETE
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Update for inserted comments
    UPDATE BlogPosts
    SET CommentCount = (
        SELECT COUNT(*) 
        FROM BlogComments 
        WHERE BlogPostId = BlogPosts.Id AND IsApproved = 1
    )
    WHERE Id IN (SELECT DISTINCT BlogPostId FROM inserted);
    
    -- Update for deleted comments
    UPDATE BlogPosts
    SET CommentCount = (
        SELECT COUNT(*) 
        FROM BlogComments 
        WHERE BlogPostId = BlogPosts.Id AND IsApproved = 1
    )
    WHERE Id IN (SELECT DISTINCT BlogPostId FROM deleted);
END;
GO

-- Auto-update Blog Category Post Count
CREATE TRIGGER trg_BlogPosts_UpdateCategoryCount
ON BlogPosts
AFTER INSERT, UPDATE, DELETE
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Update for inserted/updated posts
    UPDATE BlogCategories
    SET PostCount = (
        SELECT COUNT(*) 
        FROM BlogPosts 
        WHERE CategoryId = BlogCategories.Id AND IsPublished = 1
    )
    WHERE Id IN (SELECT DISTINCT CategoryId FROM inserted WHERE CategoryId IS NOT NULL);
    
    -- Update for deleted posts
    UPDATE BlogCategories
    SET PostCount = (
        SELECT COUNT(*) 
        FROM BlogPosts 
        WHERE CategoryId = BlogCategories.Id AND IsPublished = 1
    )
    WHERE Id IN (SELECT DISTINCT CategoryId FROM deleted WHERE CategoryId IS NOT NULL);
END;
GO

-- Auto-update Category Product Count
CREATE TRIGGER trg_ProductCategories_UpdateCount
ON ProductCategories
AFTER INSERT, DELETE
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Update for inserted mappings
    UPDATE Categories
    SET ProductCount = (
        SELECT COUNT(*) 
        FROM ProductCategories 
        WHERE CategoryId = Categories.Id
    )
    WHERE Id IN (SELECT DISTINCT CategoryId FROM inserted);
    
    -- Update for deleted mappings
    UPDATE Categories
    SET ProductCount = (
        SELECT COUNT(*) 
        FROM ProductCategories 
        WHERE CategoryId = Categories.Id
    )
    WHERE Id IN (SELECT DISTINCT CategoryId FROM deleted);
END;
GO

-- =====================================================
-- SEED DATA - SAMPLE CONTENT
-- =====================================================

-- Insert Admin Users (Password: Admin@123)
INSERT INTO Users (Username, Email, PasswordHash, FirstName, LastName, Role, IsActive, IsEmailVerified)
VALUES 
('admin', 'admin@warriorplus-affiliate.com', '$2a$11$K3PvBFvAZDvRXB5LhZwj7eH9NyLdNJVaYlGVh0qDsJ3sQF8D5tI5e', 'Admin', 'User', 'Admin', 1, 1),
('editor', 'editor@warriorplus-affiliate.com', '$2a$11$K3PvBFvAZDvRXB5LhZwj7eH9NyLdNJVaYlGVh0qDsJ3sQF8D5tI5e', 'John', 'Editor', 'Editor', 1, 1);

-- Insert Blog Categories
INSERT INTO BlogCategories (Name, Slug, Description, DisplayOrder, IsActive)
VALUES 
('Make Money Online', 'make-money-online', 'Tips and strategies for making money online', 1, 1),
('Product Reviews', 'product-reviews', 'In-depth reviews of WarriorPlus products', 2, 1),
('Marketing Tips', 'marketing-tips', 'Digital marketing strategies and tips', 3, 1),
('AI Tools', 'ai-tools', 'Latest AI tools and technologies', 4, 1),
('Affiliate Marketing', 'affiliate-marketing', 'Affiliate marketing guides and case studies', 5, 1);

-- Insert Categories
INSERT INTO Categories (Name, Slug, Description, DisplayOrder, IsActive)
VALUES 
('AI Tools', 'ai-tools', 'Artificial Intelligence powered tools', 1, 1),
('Marketing Software', 'marketing-software', 'Marketing automation and tools', 2, 1),
('SEO Tools', 'seo-tools', 'Search engine optimization software', 3, 1),
('Social Media Tools', 'social-media-tools', 'Social media management and growth tools', 4, 1),
('Video Marketing', 'video-marketing', 'Video creation and marketing tools', 5, 1),
('Email Marketing', 'email-marketing', 'Email automation and marketing software', 6, 1),
('Website Builders', 'website-builders', 'Website and funnel builders', 7, 1),
('Training Courses', 'training-courses', 'Online courses and training programs', 8, 1);

-- Insert Sample Vendors
INSERT INTO Vendors (Name, Email, Website, Bio, IsVerified)
VALUES 
('Cindy Donovan', 'cindy@example.com', 'https://cindydonovan.com', 'Top WarriorPlus vendor specializing in AI tools', 1),
('Seun Ogundele', 'seun@example.com', 'https://seunogundele.com', 'Expert in marketing automation and software', 1),
('Brett Ingram', 'brett@example.com', 'https://brettingram.com', 'Video marketing specialist and trainer', 1),
('Glynn Kosky', 'glynn@example.com', 'https://glynnkosky.com', 'Social media marketing expert', 1),
('Paul Nichols', 'paul@example.com', 'https://paulnichols.com', 'Email marketing and conversion expert', 1);

-- Insert Sample Products
INSERT INTO Products (Slug, Name, VendorName, Network, ShortDescription, LongDescription, Niche, 
    FrontendUrl, AffiliateUrl, Price, RegularPrice, Currency, EPC, ConversionRate, RefundRate,
    Rating, IsRecommended, IsFeatured, IsTrending, IsNewLaunch, Status, IsPublished, LaunchDate,
    MetaTitle, MetaDescription)
VALUES 
-- Product 1: AI Content Generator
('ai-content-genius-pro', 'AI Content Genius Pro', 'Cindy Donovan', 'WarriorPlus', 
'Create unlimited high-quality content in seconds with advanced AI', 
'AI Content Genius Pro is the ultimate AI-powered content creation tool that helps you generate blog posts, social media content, emails, and more in just seconds. With advanced GPT-4 integration and 50+ templates, you can create engaging content that converts.',
'AiTools',
'https://aicontentgenius.com', 'https://warriorplus.com/o2/a/xyz123/0', 
17.00, 97.00, 'USD', 2.45, 15.8, 5.2,
4.7, 1, 1, 1, 1, 'Active', 1, '2024-12-01',
'AI Content Genius Pro - Create Content in Seconds', 'Revolutionary AI tool for creating high-converting content automatically'),

-- Product 2: Social Media Scheduler
('social-dominator-suite', 'Social Dominator Suite', 'Glynn Kosky', 'WarriorPlus',
'Schedule and automate your social media posts across all platforms',
'Social Dominator Suite is a powerful social media management tool that lets you schedule posts, analyze performance, and grow your audience across Facebook, Instagram, Twitter, LinkedIn, and Pinterest. Save hours every week with intelligent automation.',
'SocialGrowth',
'https://socialdominator.com', 'https://warriorplus.com/o2/a/xyz456/0',
27.00, 147.00, 'USD', 3.12, 18.5, 4.8,
4.8, 1, 1, 1, 0, 'Active', 1, '2024-11-15',
'Social Dominator Suite - Social Media Automation', 'Automate and schedule your social media posts across all platforms'),

-- Product 3: Video Creator
('video-magic-creator', 'Video Magic Creator', 'Brett Ingram', 'WarriorPlus',
'Create professional videos in minutes without any technical skills',
'Video Magic Creator is an all-in-one video creation platform with 1000+ templates, stock footage, music library, and AI voiceovers. Create stunning marketing videos, explainer videos, and social media content without any video editing experience.',
'MarketingTools',
'https://videomagiccreator.com', 'https://warriorplus.com/o2/a/xyz789/0',
37.00, 197.00, 'USD', 4.23, 20.3, 6.1,
4.6, 1, 1, 0, 0, 'Active', 1, '2024-10-20',
'Video Magic Creator - Professional Videos in Minutes', 'Create stunning marketing videos with 1000+ templates and AI tools'),

-- Product 4: Email Marketing Suite
('email-profit-maximizer', 'Email Profit Maximizer', 'Paul Nichols', 'WarriorPlus',
'Build your list and maximize email profits with advanced automation',
'Email Profit Maximizer is a complete email marketing solution with drag-and-drop builder, automation sequences, A/B testing, and analytics. Includes 200+ email templates and integration with all major autoresponders.',
'MarketingTools',
'https://emailprofitmax.com', 'https://warriorplus.com/o2/a/xyz101/0',
47.00, 297.00, 'USD', 5.67, 22.7, 4.2,
4.9, 1, 1, 0, 0, 'Active', 1, '2024-09-10',
'Email Profit Maximizer - Email Marketing Made Easy', 'Build profitable email campaigns with advanced automation and templates'),

-- Product 5: SEO Tool
('seo-rank-booster-pro', 'SEO Rank Booster Pro', 'Seun Ogundele', 'WarriorPlus',
'Dominate search rankings with powerful SEO automation',
'SEO Rank Booster Pro helps you rank higher in Google with keyword research, competitor analysis, backlink monitoring, and automated SEO tasks. Get detailed reports and actionable insights to improve your rankings.',
'MarketingTools',
'https://seorankbooster.com', 'https://warriorplus.com/o2/a/xyz202/0',
27.00, 127.00, 'USD', 3.89, 17.2, 5.9,
4.5, 1, 0, 0, 0, 'Active', 1, '2024-08-15',
'SEO Rank Booster Pro - Dominate Search Rankings', 'Powerful SEO tool with keyword research and rank tracking');

-- Insert Product Images
INSERT INTO ProductImages (ProductId, ImageUrl, ImageType, AltText, IsPrimary, DisplayOrder)
VALUES 
(1, 'https://picsum.photos/800/600?random=1', 'Primary', 'AI Content Genius Pro Dashboard', 1, 1),
(1, 'https://picsum.photos/800/600?random=2', 'Gallery', 'Content Templates', 0, 2),
(1, 'https://picsum.photos/800/600?random=3', 'Gallery', 'AI Generation Interface', 0, 3),
(2, 'https://picsum.photos/800/600?random=4', 'Primary', 'Social Dominator Dashboard', 1, 1),
(2, 'https://picsum.photos/800/600?random=5', 'Gallery', 'Post Scheduler', 0, 2),
(3, 'https://picsum.photos/800/600?random=6', 'Primary', 'Video Magic Creator Interface', 1, 1),
(3, 'https://picsum.photos/800/600?random=7', 'Gallery', 'Video Templates', 0, 2),
(4, 'https://picsum.photos/800/600?random=8', 'Primary', 'Email Profit Maximizer Dashboard', 1, 1),
(5, 'https://picsum.photos/800/600?random=9', 'Primary', 'SEO Rank Booster Interface', 1, 1);

-- Insert Product OTOs
INSERT INTO ProductOtos (ProductId, Title, Description, Price, IsMainOffer, OtoLevel, DisplayOrder, IsActive)
VALUES 
(1, 'AI Content Genius Pro - Unlimited', 'Unlock unlimited content generation and premium templates', 47.00, 0, 1, 1, 1),
(1, 'Agency License + Done-For-You', 'Sell to clients + DFY campaigns', 97.00, 0, 2, 2, 1),
(2, 'Social Dominator - Pro Features', 'Advanced analytics and team collaboration', 67.00, 0, 1, 1, 1),
(3, 'Video Magic - Premium Library', 'Access to 5000+ premium templates and stock footage', 77.00, 0, 1, 1, 1),
(4, 'Email Maximizer - Automation Suite', 'Advanced automation and unlimited emails', 97.00, 0, 1, 1, 1),
(5, 'SEO Booster - Agency Edition', 'Manage unlimited client sites', 77.00, 0, 1, 1, 1);

-- Insert Bonuses
INSERT INTO Bonuses (Slug, Title, Description, ShortDescription, ValueDisplayed, BonusType, 
    AccessType, AccessUrl, ThumbnailUrl, IsActive, IsExclusive)
VALUES 
('traffic-explosion-masterclass', 'Traffic Explosion Masterclass', 
'Complete video training on how to drive massive free traffic to your offers. 12 modules covering SEO, social media, video marketing, and paid ads.',
'Drive massive free traffic with this complete training',
297.00, 'Training', 'MembershipArea', 'https://bonuses.example.com/traffic-explosion',
'https://picsum.photos/400/300?random=10', 1, 1),

('conversion-blueprint', 'High-Converting Sales Page Templates',
'10 proven sales page templates that have generated over $2M in sales. Includes landing pages, video sales letters, and webinar funnels.',
'10 high-converting templates worth $197',
197.00, 'Template', 'DownloadLink', 'https://bonuses.example.com/templates',
'https://picsum.photos/400/300?random=11', 1, 0),

('email-swipe-file', '500+ Email Swipe File',
'Massive collection of proven email templates for every situation. Welcome sequences, promotional emails, launches, and more.',
'500+ proven email templates',
147.00, 'Template', 'DownloadLink', 'https://bonuses.example.com/email-swipes',
'https://picsum.photos/400/300?random=12', 1, 0),

('graphics-package-pro', 'Graphics Package Pro',
'10,000+ premium graphics including social media templates, ad creatives, logos, and illustrations. Commercial license included.',
'10,000+ premium graphics with commercial license',
497.00, 'Software', 'GoogleDrive', 'https://drive.google.com/example',
'https://picsum.photos/400/300?random=13', 1, 1),

('automation-toolkit', 'Marketing Automation Toolkit',
'Complete suite of automation tools including chatbots, email sequences, and social media schedulers. Lifetime access.',
'Marketing automation suite - lifetime access',
397.00, 'Software', 'MembershipArea', 'https://bonuses.example.com/automation',
'https://picsum.photos/400/300?random=14', 1, 1);

-- Map Bonuses to Products
INSERT INTO ProductBonuses (ProductId, BonusId, DisplayOrder, IsHighlighted)
VALUES 
(1, 1, 1, 1),
(1, 3, 2, 0),
(1, 4, 3, 0),
(2, 1, 1, 1),
(2, 4, 2, 1),
(3, 2, 1, 1),
(3, 4, 2, 0),
(4, 3, 1, 1),
(4, 1, 2, 0),
(5, 1, 1, 1),
(5, 5, 2, 1);

-- Insert Blog Posts
INSERT INTO BlogPosts (Slug, Title, Excerpt, Content, FeaturedImageUrl, CategoryId, Tags, 
    AuthorId, AuthorName, Status, IsPublished, IsFeatured, ReadTimeMinutes, PublishedAt,
    MetaTitle, MetaDescription)
VALUES 
('best-warriorplus-products-2024', 'Top 10 Best WarriorPlus Products in 2024',
'Discover the highest converting WarriorPlus products that are making affiliates the most money right now.',
'<h2>The Best WarriorPlus Products for 2024</h2><p>After analyzing hundreds of products and thousands of affiliate campaigns, we''ve compiled the definitive list of the best WarriorPlus products that are converting like crazy in 2024.</p><p>These products have been carefully selected based on EPC (Earnings Per Click), conversion rates, refund rates, and customer satisfaction...</p>',
'https://picsum.photos/1200/630?random=20', 2, 'warriorplus,products,reviews,2024',
1, 'Admin User', 'Published', 1, 1, 8, '2024-11-25',
'Top 10 Best WarriorPlus Products in 2024 - Highest Converting Offers',
'Discover the highest converting WarriorPlus products making affiliates the most money'),

('ai-tools-affiliate-marketing', 'How AI Tools Are Revolutionizing Affiliate Marketing',
'Learn how artificial intelligence is transforming the way affiliates promote products and generate income.',
'<h2>The AI Revolution in Affiliate Marketing</h2><p>Artificial Intelligence is changing everything about how we do affiliate marketing. From content creation to ad optimization, AI tools are giving smart affiliates an unfair advantage...</p>',
'https://picsum.photos/1200/630?random=21', 4, 'ai,tools,affiliate marketing,technology',
1, 'Admin User', 'Published', 1, 1, 6, '2024-11-20',
'How AI Tools Are Revolutionizing Affiliate Marketing in 2024',
'Discover how AI is transforming affiliate marketing and giving smart marketers an edge'),

('email-marketing-tips-2024', '15 Email Marketing Tips That Actually Work in 2024',
'Proven email marketing strategies to boost your open rates, click-through rates, and sales.',
'<h2>Email Marketing Strategies That Convert</h2><p>Email marketing isn''t dead - it''s more powerful than ever. But the strategies that worked 5 years ago don''t work anymore. Here''s what''s working right now...</p>',
'https://picsum.photos/1200/630?random=22', 3, 'email marketing,tips,strategies,2024',
2, 'John Editor', 'Published', 1, 0, 10, '2024-11-15',
'15 Email Marketing Tips That Actually Work in 2024',
'Proven email marketing strategies to boost opens, clicks and sales');

-- Insert Testimonials
INSERT INTO Testimonials (Name, Position, Company, AvatarUrl, Content, Rating, IsActive, IsFeatured, DisplayOrder)
VALUES 
('Michael Johnson', 'Affiliate Marketer', 'MJ Marketing', 'https://i.pravatar.cc/150?img=12',
'This site has helped me find the best converting products on WarriorPlus. My commissions have tripled in just 3 months!',
5, 1, 1, 1),
('Sarah Williams', 'Digital Entrepreneur', 'SW Ventures', 'https://i.pravatar.cc/150?img=5',
'The bonuses alone are worth it! Plus the detailed reviews help me make smart decisions about which products to promote.',
5, 1, 1, 2),
('David Chen', 'Online Marketer', 'Chen Digital', 'https://i.pravatar.cc/150?img=33',
'Finally, honest reviews and amazing bonuses. This is my go-to resource before promoting any WarriorPlus product.',
5, 1, 1, 3);

-- Insert Site Settings
INSERT INTO SiteSettings (SettingKey, SettingValue, DataType, Category, Description, IsPublic)
VALUES 
('SiteName', 'WarriorPlus Affiliate Pro', 'String', 'General', 'Website name', 1),
('SiteTagline', 'Your #1 Source for WarriorPlus Product Reviews & Bonuses', 'String', 'General', 'Site tagline', 1),
('SiteEmail', 'support@warriorplus-affiliate.com', 'String', 'General', 'Main contact email', 1),
('FacebookUrl', 'https://facebook.com/yourpage', 'String', 'Social', 'Facebook page URL', 1),
('TwitterUrl', 'https://twitter.com/yourhandle', 'String', 'Social', 'Twitter profile URL', 1),
('YoutubeUrl', 'https://youtube.com/yourchannel', 'String', 'Social', 'YouTube channel URL', 1),
('InstagramUrl', 'https://instagram.com/yourpage', 'String', 'Social', 'Instagram profile URL', 1),
('MetaDescription', 'Find the best WarriorPlus products with honest reviews and exclusive bonuses', 'String', 'SEO', 'Default meta description', 1),
('GoogleAnalyticsId', 'G-XXXXXXXXXX', 'String', 'Analytics', 'Google Analytics tracking ID', 0),
('EnablePopups', 'true', 'Bool', 'Marketing', 'Enable exit-intent popups', 0),
('PopupDelay', '5000', 'Int', 'Marketing', 'Popup delay in milliseconds', 0),
('MaxProductsPerPage', '20', 'Int', 'Display', 'Maximum products per page', 1),
('DefaultCurrency', 'USD', 'String', 'Payment', 'Default currency', 1),
('EnableReviews', 'true', 'Bool', 'Features', 'Enable product reviews', 1),
('AutoApproveReviews', 'false', 'Bool', 'Features', 'Auto-approve product reviews', 0);

-- Insert Sample Popup
INSERT INTO Popups (Name, Title, Description, ImageUrl, PopupType, TriggerDelay, 
    CtaText, CtaUrl, IsActive)
VALUES 
('Exit Intent Offer', 'Wait! Get Exclusive Bonuses!',
'Subscribe now and get instant access to $2,000+ worth of exclusive bonuses for FREE!',
'https://picsum.photos/600/400?random=30', 
'ExitIntent', 0, 'Get My Bonuses Now', '#subscribe', 1),
('Welcome Popup', 'Welcome to WarriorPlus Affiliate Pro!',
'Discover the highest converting products and get exclusive bonuses worth thousands!',
'https://picsum.photos/600/400?random=31',
'Welcome', 3000, 'Show Me The Best Products', '/products', 1);

-- Insert Sample Subscribers
INSERT INTO Subscribers (Email, FirstName, LastName, Source, Status, IsConfirmed, ConfirmationToken, UnsubscribeToken)
VALUES 
('john.doe@example.com', 'John', 'Doe', 'landing', 'Active', 1, NULL, NEWID()),
('jane.smith@example.com', 'Jane', 'Smith', 'popup', 'Active', 1, NULL, NEWID()),
('bob.wilson@example.com', 'Bob', 'Wilson', 'review-page', 'Pending', 0, NEWID(), NEWID()),
('alice.brown@example.com', 'Alice', 'Brown', 'bonus-page', 'Active', 1, NULL, NEWID()),
('charlie.davis@example.com', 'Charlie', 'Davis', 'landing', 'Active', 1, NULL, NEWID());

-- Insert Sample Product Reviews
INSERT INTO ProductReviews (ProductId, ReviewerName, ReviewerEmail, ReviewerAvatarUrl, 
    Rating, Title, Content, IsApproved, IsPurchaseVerified, HelpfulCount)
VALUES 
(1, 'Mark Thompson', 'mark@example.com', 'https://i.pravatar.cc/150?img=15',
5, 'Amazing AI Content Tool!', 
'This tool has completely transformed how I create content. The AI is incredibly smart and produces high-quality articles in minutes. Highly recommended!',
1, 1, 15),
(1, 'Lisa Anderson', 'lisa@example.com', 'https://i.pravatar.cc/150?img=23',
4, 'Great for beginners', 
'Easy to use and produces decent content. Sometimes needs editing but overall very good value for money.',
1, 1, 8),
(2, 'Robert Martinez', 'robert@example.com', 'https://i.pravatar.cc/150?img=33',
5, 'Social media management made easy', 
'Saves me hours every week. The scheduling features are fantastic and the analytics help me optimize my posts.',
1, 1, 12);

-- =====================================================
-- COMPLETION MESSAGE & STATISTICS
-- =====================================================

PRINT '=================================================';
PRINT 'DATABASE SCHEMA CREATED SUCCESSFULLY!';
PRINT '=================================================';
PRINT '';
PRINT 'Database: WarriorPlusAffiliate';
PRINT 'Tables Created: 29';
PRINT 'Views Created: 4';
PRINT 'Stored Procedures: 8';
PRINT 'Triggers: 3';
PRINT 'Sample Data: Seeded';
PRINT '';
PRINT 'Tables:';
PRINT '  1. Products (5 sample products)';
PRINT '  2. ProductImages (9 images)';
PRINT '  3. ProductOtos (6 upsells)';
PRINT '  4. Vendors (5 vendors)';
PRINT '  5. Categories (8 categories)';
PRINT '  6. ProductCategories';
PRINT '  7. Bonuses (5 bonuses)';
PRINT '  8. ProductBonuses (10 mappings)';
PRINT '  9. BonusClaims';
PRINT ' 10. BlogPosts (3 sample posts)';
PRINT ' 11. BlogCategories (5 categories)';
PRINT ' 12. BlogComments';
PRINT ' 13. Subscribers (5 sample subscribers)';
PRINT ' 14. EmailCampaigns';
PRINT ' 15. EmailCampaignLogs';
PRINT ' 16. ClickTracking';
PRINT ' 17. PageViews';
PRINT ' 18. ConversionTracking';
PRINT ' 19. ProductReviews (3 reviews)';
PRINT ' 20. Testimonials (3 testimonials)';
PRINT ' 21. Users (2 users)';
PRINT ' 22. UserActivityLogs';
PRINT ' 23. SiteSettings (15 settings)';
PRINT ' 24. Popups (2 popups)';
PRINT ' 25. Notifications';
PRINT '';
PRINT 'Views:';
PRINT '  - vw_ProductPerformance';
PRINT '  - vw_DailyAnalytics';
PRINT '  - vw_TopProducts30Days';
PRINT '  - vw_SubscriberEngagement';
PRINT '';
PRINT 'Stored Procedures:';
PRINT '  - sp_IncrementProductClick';
PRINT '  - sp_IncrementProductView';
PRINT '  - sp_UpdateProductRating';
PRINT '  - sp_GetProductAnalytics';
PRINT '  - sp_GetDashboardOverview';
PRINT '  - sp_SearchProducts';
PRINT '  - sp_GetTrendingProducts';
PRINT '  - sp_ExportSubscribers';
PRINT '';
PRINT 'Triggers:';
PRINT '  - trg_BlogComments_UpdateCount';
PRINT '  - trg_BlogPosts_UpdateCategoryCount';
PRINT '  - trg_ProductCategories_UpdateCount';
PRINT '';
PRINT 'Admin Credentials:';
PRINT 'Username: admin';
PRINT 'Email: admin@warriorplus-affiliate.com';
PRINT 'Password: Admin@123 (BCrypt hashed)';
PRINT '';
PRINT 'Editor Credentials:';
PRINT 'Username: editor';
PRINT 'Email: editor@warriorplus-affiliate.com';
PRINT 'Password: Admin@123 (BCrypt hashed)';
PRINT '';
PRINT 'Next Steps:';
PRINT '1. Review the schema and sample data';
PRINT '2. Create your ASP.NET Core Web API project';
PRINT '3. Install required NuGet packages:';
PRINT '   - Microsoft.EntityFrameworkCore.SqlServer';
PRINT '   - Microsoft.EntityFrameworkCore.Tools';
PRINT '   - AutoMapper.Extensions.Microsoft.DependencyInjection';
PRINT '   - BCrypt.Net-Next';
PRINT '   - System.IdentityModel.Tokens.Jwt';
PRINT '4. Scaffold DbContext from existing database:';
PRINT '   dotnet ef dbcontext scaffold "ConnectionString" Microsoft.EntityFrameworkCore.SqlServer';
PRINT '5. Or use Code-First approach with migrations';
PRINT '';
PRINT 'Connection String Example:';
PRINT 'Server=localhost;Database=WarriorPlusAffiliate;Trusted_Connection=True;TrustServerCertificate=True;';
PRINT '';
PRINT '=================================================';
PRINT 'Database is ready for production use!';
PRINT 'All tables, relationships, indexes optimized.';
PRINT '=================================================';
GO

-- Query to verify installation
SELECT 
    'Tables' AS ObjectType, 
    COUNT(*) AS Count 
FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_TYPE = 'BASE TABLE'
UNION ALL
SELECT 'Views', COUNT(*) FROM INFORMATION_SCHEMA.VIEWS
UNION ALL
SELECT 'Stored Procedures', COUNT(*) 
FROM INFORMATION_SCHEMA.ROUTINES 
WHERE ROUTINE_TYPE = 'PROCEDURE'
UNION ALL
SELECT 'Triggers', COUNT(*) FROM sys.triggers WHERE parent_class = 1;
GO

-- Sample Queries to Test

-- Get all published products with bonuses
SELECT 
    p.Name,
    p.Price,
    p.Rating,
    COUNT(pb.BonusId) AS BonusCount
FROM Products p
LEFT JOIN ProductBonuses pb ON p.Id = pb.ProductId
WHERE p.IsPublished = 1
GROUP BY p.Id, p.Name, p.Price, p.Rating
ORDER BY p.Rating DESC;

-- Get dashboard stats
EXEC sp_GetDashboardOverview;

-- Search products
EXEC sp_SearchProducts 
    @SearchTerm = 'AI',
    @MinRating = 4.0,
    @IsFeatured = 1,
    @SortBy = 'Rating',
    @PageNumber = 1,
    @PageSize = 10;