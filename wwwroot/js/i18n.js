/**
 * Internationalization (i18n) System
 */

const translations = {
  en: {
    // Navigation
    nav_home: 'Home',
    nav_products: 'Products',
    nav_blog: 'Blog',
    nav_about: 'About',
    nav_contact: 'Contact',
    
    // Hero Section
    hero_title: 'Discover the Best',
    hero_title_highlight: 'WarriorPlus Products',
    hero_subtitle: 'Exclusive deals, bonuses, and reviews on top digital products',
    hero_cta_primary: 'Browse Products',
    hero_cta_secondary: 'Learn More',
    
    // Features
    features_title: 'Why Choose Us',
    feature1_title: 'Exclusive Bonuses',
    feature1_desc: 'Get premium bonuses worth $1000+ with every purchase',
    feature2_title: 'Honest Reviews',
    feature2_desc: 'In-depth product reviews from real users',
    feature3_title: 'Expert Support',
    feature3_desc: '24/7 customer support to help you succeed',
    feature4_title: 'Money Back Guarantee',
    feature4_desc: '30-day money back guarantee on all products',
    
    // Products Section
    products_title: 'Featured Products',
    products_subtitle: 'Hand-picked products to help you succeed online',
    product_view_details: 'View Details',
    product_get_bonus: 'Get Bonus',
    product_rating: 'Rating',
    product_reviews: 'reviews',
    
    // Categories
    categories_title: 'Browse by Category',
    category_ai_tools: 'AI Tools',
    category_marketing: 'Marketing',
    category_seo: 'SEO',
    category_email: 'Email Marketing',
    category_social: 'Social Media',
    category_video: 'Video Marketing',
    
    // Testimonials
    testimonials_title: 'What Our Users Say',
    testimonials_subtitle: 'Join thousands of satisfied customers',
    
    // Newsletter
    newsletter_title: 'Stay Updated',
    newsletter_subtitle: 'Get the latest deals and bonuses delivered to your inbox',
    newsletter_placeholder: 'Enter your email',
    newsletter_button: 'Subscribe Now',
    newsletter_privacy: 'We respect your privacy. Unsubscribe anytime.',
    
    // Footer
    footer_about_title: 'About Us',
    footer_about_desc: 'Your trusted source for WarriorPlus product reviews and exclusive bonuses.',
    footer_quick_links: 'Quick Links',
    footer_categories: 'Categories',
    footer_legal: 'Legal',
    footer_privacy: 'Privacy Policy',
    footer_terms: 'Terms of Service',
    footer_disclaimer: 'Disclaimer',
    footer_copyright: '© 2024 WarriorPlus Affiliate. All rights reserved.',
    
    // Common
    common_learn_more: 'Learn More',
    common_read_more: 'Read More',
    common_loading: 'Loading...',
    common_error: 'Something went wrong',
    common_success: 'Success!',
    
    // Products Page
    products_page_title: 'All Products',
    products_page_subtitle: 'Browse our complete collection of digital products',
    products_search_placeholder: 'Search products...',
    products_filter_category: 'Category',
    products_filter_niche: 'Niche',
    products_filter_price: 'Price Range',
    products_filter_all: 'All',
    products_sort_latest: 'Latest',
    products_sort_popular: 'Most Popular',
    products_sort_price_low: 'Price: Low to High',
    products_sort_price_high: 'Price: High to Low',
    products_sort_rating: 'Highest Rated',
    products_no_results: 'No products found',
    products_showing: 'Showing',
    products_of: 'of',
    products_results: 'results',
    product_price: 'Price',
    product_commission: 'Commission',
    product_conversion: 'Conversion Rate',
    product_sales: 'Sales',
    product_launch_date: 'Launch Date',
    product_status_active: 'Active',
    product_status_coming_soon: 'Coming Soon',
    product_status_ended: 'Ended',
    product_badge_new: 'NEW',
    product_badge_hot: 'HOT',
    product_badge_sale: 'SALE',
    product_btn_details: 'View Details',
    product_btn_buy: 'Buy Now',
    product_btn_learn_more: 'Learn More',
    
    // Product Detail Page
    product_detail_overview: 'Overview',
    product_detail_features: 'Features',
    product_detail_bonuses: 'Bonuses',
    product_detail_reviews: 'Reviews',
    product_detail_vendor: 'Vendor',
    product_detail_launch_date: 'Launch Date',
    product_detail_category: 'Category',
    product_detail_access_type: 'Access Type',
    product_detail_description: 'Description',
    product_detail_key_features: 'Key Features',
    product_detail_exclusive_bonuses: 'Exclusive Bonuses',
    product_detail_bonus_value: 'Value',
    product_detail_customer_reviews: 'Customer Reviews',
    product_detail_rating: 'Rating',
    product_detail_verified_purchase: 'Verified Purchase',
    product_detail_helpful: 'Helpful',
    product_detail_write_review: 'Write a Review',
    product_detail_related_products: 'Related Products',
    product_detail_you_may_like: 'You May Also Like',
    product_detail_add_to_cart: 'Add to Cart',
    product_detail_buy_now: 'Buy Now',
    product_detail_guarantee: '30-Day Money Back Guarantee',
    product_detail_instant_access: 'Instant Access',
    product_detail_lifetime_updates: 'Lifetime Updates',
    product_detail_free_support: '24/7 Free Support',
    
    // Niches
    niche_ai_tools: 'AI Tools',
    niche_email_marketing: 'Email Marketing',
    niche_seo: 'SEO Tools',
    niche_social_media: 'Social Media',
    niche_video_marketing: 'Video Marketing',
    niche_ecommerce: 'E-Commerce',
    niche_affiliate_marketing: 'Affiliate Marketing',
    niche_content_creation: 'Content Creation',
    niche_graphics_design: 'Graphics & Design',
    niche_software: 'Software & Apps',
    
    // Blog Page
    blog_page_title: 'Blog & Articles',
    blog_page_subtitle: 'Tips, guides, and insights to grow your online business',
    blog_search_placeholder: 'Search articles...',
    blog_filter_category: 'Category',
    blog_filter_all: 'All Categories',
    blog_sort_latest: 'Latest',
    blog_sort_popular: 'Most Popular',
    blog_sort_oldest: 'Oldest First',
    blog_no_results: 'No articles found',
    blog_read_more: 'Read More',
    blog_min_read: 'min read',
    blog_published: 'Published',
    blog_updated: 'Updated',
    blog_author: 'By',
    blog_share: 'Share',
    blog_related: 'Related Articles',
    blog_comments: 'Comments',
    blog_leave_comment: 'Leave a Comment',
    
    // Blog Detail Page
    blog_detail_back_to_blog: 'Back to Blog',
    blog_detail_share_article: 'Share this article',
    blog_detail_table_of_contents: 'Table of Contents',
    blog_detail_published_on: 'Published on',
    blog_detail_last_updated: 'Last updated',
    blog_detail_reading_time: 'min read',
    blog_detail_views: 'views',
    blog_detail_author_bio: 'About the Author',
    blog_detail_tags: 'Tags',
    blog_detail_related_articles: 'Related Articles',
    blog_detail_comments_title: 'Comments',
    blog_detail_leave_comment: 'Leave a Comment',
    blog_detail_comment_name: 'Your Name',
    blog_detail_comment_email: 'Your Email',
    blog_detail_comment_message: 'Your Comment',
    blog_detail_comment_submit: 'Post Comment',
    blog_detail_no_comments: 'No comments yet. Be the first to comment!',
    blog_detail_share_facebook: 'Share on Facebook',
    blog_detail_share_twitter: 'Share on Twitter',
    blog_detail_share_linkedin: 'Share on LinkedIn',
    blog_detail_share_copy: 'Copy Link',
    
    // Blog Categories
    blog_cat_tutorials: 'Tutorials',
    blog_cat_reviews: 'Product Reviews',
    blog_cat_news: 'News & Updates',
    blog_cat_guides: 'Guides',
    blog_cat_tips: 'Tips & Tricks',
    blog_cat_case_studies: 'Case Studies',
    blog_cat_comparisons: 'Comparisons',
    blog_cat_make_money_online: 'Make Money Online',
    blog_cat_ai_tools: 'AI Tools',
    blog_cat_marketing: 'Marketing',
    blog_cat_product_reviews: 'Product Reviews',
    
    // Admin - Common
    admin_welcome: 'Welcome back',
    admin_logout: 'Logout',
    admin_dashboard: 'Dashboard',
    admin_products: 'Products',
    admin_blog: 'Blog',
    admin_subscribers: 'Subscribers',
    admin_analytics: 'Analytics',
    admin_settings: 'Settings',
    
    // Admin Login
    admin_login_title: 'Admin Login',
    admin_login_subtitle: 'Access your admin dashboard',
    admin_email: 'Email',
    admin_password: 'Password',
    admin_remember_me: 'Remember me',
    admin_login_button: 'Login',
    admin_forgot_password: 'Forgot password?',
    
    // Admin Dashboard
    admin_overview: 'Overview',
    admin_total_clicks: 'Total Clicks',
    admin_total_products: 'Total Products',
    admin_total_posts: 'Total Posts',
    admin_total_subscribers: 'Total Subscribers',
    admin_click_trends: 'Click Trends',
    admin_traffic_sources: 'Traffic Sources',
    admin_top_products: 'Top Products',
    admin_recent_activity: 'Recent Activity',
    admin_quick_actions: 'Quick Actions',
    admin_add_product: 'Add Product',
    admin_add_post: 'Add Post',
    admin_view_analytics: 'View Analytics',
    admin_manage_users: 'Manage Users',
    
    // Admin Products
    admin_products_title: 'Products Management',
    admin_products_subtitle: 'Manage all your affiliate products',
    admin_add_new_product: 'Add New Product',
    admin_search_products: 'Search products...',
    admin_filter_by_status: 'Filter by status',
    admin_filter_by_niche: 'Filter by niche',
    admin_all_status: 'All Status',
    admin_active: 'Active',
    admin_inactive: 'Inactive',
    admin_draft: 'Draft',
    admin_product_name: 'Product Name',
    admin_product_price: 'Price',
    admin_product_commission: 'Commission',
    admin_product_status: 'Status',
    admin_product_actions: 'Actions',
    admin_edit: 'Edit',
    admin_delete: 'Delete',
    admin_view: 'View',
    admin_confirm_delete: 'Are you sure you want to delete?',
    
    // Admin Blog
    admin_blog_title: 'Blog Management',
    admin_blog_subtitle: 'Manage all your blog posts',
    admin_add_new_post: 'Add New Post',
    admin_search_posts: 'Search posts...',
    admin_filter_by_category: 'Filter by category',
    admin_post_title: 'Title',
    admin_post_category: 'Category',
    admin_post_author: 'Author',
    admin_post_published: 'Published',
    admin_post_views: 'Views',
    admin_published: 'Published',
    
    // Admin Subscribers
    admin_subscribers_title: 'Subscribers Management',
    admin_subscribers_subtitle: 'Manage your email subscribers list',
    admin_export_csv: 'Export CSV',
    admin_search_subscribers: 'Search subscribers...',
    admin_filter_by_source: 'Filter by source',
    admin_subscriber_email: 'Email',
    admin_subscriber_name: 'Name',
    admin_subscriber_source: 'Source',
    admin_subscriber_status: 'Status',
    admin_subscriber_date: 'Subscribed Date',
    admin_verified: 'Verified',
    admin_pending: 'Pending',
    admin_unsubscribed: 'Unsubscribed',
    admin_total: 'Total',
    admin_active_subscribers: 'Active',
    admin_pending_subscribers: 'Pending',
    admin_new_this_month: 'New This Month',
    
    // Admin Actions
    admin_save: 'Save',
    admin_cancel: 'Cancel',
    admin_update: 'Update',
    admin_create: 'Create',
    admin_reset: 'Reset',
    admin_apply: 'Apply',
    admin_close: 'Close',
    admin_back: 'Back',
    admin_next: 'Next',
    admin_previous: 'Previous',
    admin_confirm: 'Confirm',
    admin_yes: 'Yes',
    admin_no: 'No',
  },
  
  vi: {
    // Navigation
    nav_home: 'Trang Chủ',
    nav_products: 'Sản Phẩm',
    nav_blog: 'Blog',
    nav_about: 'Giới Thiệu',
    nav_contact: 'Liên Hệ',
    
    // Hero Section
    hero_title: 'Khám Phá Những',
    hero_title_highlight: 'Sản Phẩm WarriorPlus Tốt Nhất',
    hero_subtitle: 'Ưu đãi độc quyền, phần thưởng và đánh giá về các sản phẩm số hàng đầu',
    hero_cta_primary: 'Xem Sản Phẩm',
    hero_cta_secondary: 'Tìm Hiểu Thêm',
    
    // Features
    features_title: 'Tại Sao Chọn Chúng Tôi',
    feature1_title: 'Phần Thưởng Độc Quyền',
    feature1_desc: 'Nhận phần thưởng cao cấp trị giá hơn $1000+ cho mỗi giao dịch',
    feature2_title: 'Đánh Giá Trung Thực',
    feature2_desc: 'Đánh giá chi tiết sản phẩm từ người dùng thực tế',
    feature3_title: 'Hỗ Trợ Chuyên Nghiệp',
    feature3_desc: 'Hỗ trợ khách hàng 24/7 giúp bạn thành công',
    feature4_title: 'Đảm Bảo Hoàn Tiền',
    feature4_desc: 'Đảm bảo hoàn tiền trong 30 ngày cho tất cả sản phẩm',
    
    // Products Section
    products_title: 'Sản Phẩm Nổi Bật',
    products_subtitle: 'Những sản phẩm được chọn lọc kỹ càng giúp bạn thành công online',
    product_view_details: 'Xem Chi Tiết',
    product_get_bonus: 'Nhận Quà',
    product_rating: 'Đánh giá',
    product_reviews: 'nhận xét',
    
    // Categories
    categories_title: 'Duyệt Theo Danh Mục',
    category_ai_tools: 'Công Cụ AI',
    category_marketing: 'Marketing',
    category_seo: 'SEO',
    category_email: 'Email Marketing',
    category_social: 'Mạng Xã Hội',
    category_video: 'Video Marketing',
    
    // Testimonials
    testimonials_title: 'Khách Hàng Nói Gì',
    testimonials_subtitle: 'Tham gia cùng hàng nghìn khách hàng hài lòng',
    
    // Newsletter
    newsletter_title: 'Cập Nhật Mới Nhất',
    newsletter_subtitle: 'Nhận ưu đãi và phần thưởng mới nhất gửi đến hộp thư của bạn',
    newsletter_placeholder: 'Nhập email của bạn',
    newsletter_button: 'Đăng Ký Ngay',
    newsletter_privacy: 'Chúng tôi tôn trọng quyền riêng tư của bạn. Hủy đăng ký bất cứ lúc nào.',
    
    // Footer
    footer_about_title: 'Về Chúng Tôi',
    footer_about_desc: 'Nguồn đáng tin cậy cho đánh giá sản phẩm WarriorPlus và phần thưởng độc quyền.',
    footer_quick_links: 'Liên Kết Nhanh',
    footer_categories: 'Danh Mục',
    footer_legal: 'Pháp Lý',
    footer_privacy: 'Chính Sách Bảo Mật',
    footer_terms: 'Điều Khoản Dịch Vụ',
    footer_disclaimer: 'Tuyên Bố Miễn Trừ',
    footer_copyright: '© 2024 WarriorPlus Affiliate. Bảo lưu mọi quyền.',
    
    // Common
    common_learn_more: 'Tìm Hiểu Thêm',
    common_read_more: 'Đọc Thêm',
    common_loading: 'Đang tải...',
    common_error: 'Đã có lỗi xảy ra',
    common_success: 'Thành công!',
    
    // Products Page
    products_page_title: 'Tất Cả Sản Phẩm',
    products_page_subtitle: 'Duyệt qua bộ sưu tập đầy đủ các sản phẩm số của chúng tôi',
    products_search_placeholder: 'Tìm kiếm sản phẩm...',
    products_filter_category: 'Danh Mục',
    products_filter_niche: 'Lĩnh Vực',
    products_filter_price: 'Khoảng Giá',
    products_filter_all: 'Tất Cả',
    products_sort_latest: 'Mới Nhất',
    products_sort_popular: 'Phổ Biến Nhất',
    products_sort_price_low: 'Giá: Thấp đến Cao',
    products_sort_price_high: 'Giá: Cao đến Thấp',
    products_sort_rating: 'Đánh Giá Cao Nhất',
    products_no_results: 'Không tìm thấy sản phẩm',
    products_showing: 'Hiển thị',
    products_of: 'trên',
    products_results: 'kết quả',
    product_price: 'Giá',
    product_commission: 'Hoa Hồng',
    product_conversion: 'Tỷ Lệ Chuyển Đổi',
    product_sales: 'Doanh Số',
    product_launch_date: 'Ngày Ra Mắt',
    product_status_active: 'Đang Bán',
    product_status_coming_soon: 'Sắp Ra Mắt',
    product_status_ended: 'Đã Kết Thúc',
    product_badge_new: 'MỚI',
    product_badge_hot: 'HOT',
    product_badge_sale: 'GIẢM GIÁ',
    product_btn_details: 'Xem Chi Tiết',
    product_btn_buy: 'Mua Ngay',
    product_btn_learn_more: 'Tìm Hiểu Thêm',
    
    // Product Detail Page
    product_detail_overview: 'Tổng Quan',
    product_detail_features: 'Tính Năng',
    product_detail_bonuses: 'Phần Thưởng',
    product_detail_reviews: 'Đánh Giá',
    product_detail_vendor: 'Nhà Cung Cấp',
    product_detail_launch_date: 'Ngày Ra Mắt',
    product_detail_category: 'Danh Mục',
    product_detail_access_type: 'Loại Truy Cập',
    product_detail_description: 'Mô Tả',
    product_detail_key_features: 'Tính Năng Chính',
    product_detail_exclusive_bonuses: 'Phần Thưởng Độc Quyền',
    product_detail_bonus_value: 'Giá Trị',
    product_detail_customer_reviews: 'Đánh Giá Khách Hàng',
    product_detail_rating: 'Xếp Hạng',
    product_detail_verified_purchase: 'Đã Xác Minh Mua Hàng',
    product_detail_helpful: 'Hữu Ích',
    product_detail_write_review: 'Viết Đánh Giá',
    product_detail_related_products: 'Sản Phẩm Liên Quan',
    product_detail_you_may_like: 'Bạn Cũng Có Thể Thích',
    product_detail_add_to_cart: 'Thêm Vào Giỏ',
    product_detail_buy_now: 'Mua Ngay',
    product_detail_guarantee: 'Đảm Bảo Hoàn Tiền 30 Ngày',
    product_detail_instant_access: 'Truy Cập Ngay',
    product_detail_lifetime_updates: 'Cập Nhật Trọn Đời',
    product_detail_free_support: 'Hỗ Trợ Miễn Phí 24/7',
    
    // Niches
    niche_ai_tools: 'Công Cụ AI',
    niche_email_marketing: 'Email Marketing',
    niche_seo: 'Công Cụ SEO',
    niche_social_media: 'Mạng Xã Hội',
    niche_video_marketing: 'Video Marketing',
    niche_ecommerce: 'Thương Mại Điện Tử',
    niche_affiliate_marketing: 'Affiliate Marketing',
    niche_content_creation: 'Tạo Nội Dung',
    niche_graphics_design: 'Đồ Họa & Thiết Kế',
    niche_software: 'Phần Mềm & Ứng Dụng',
    
    // Blog Page
    blog_page_title: 'Blog & Bài Viết',
    blog_page_subtitle: 'Mẹo, hướng dẫn và hiểu biết để phát triển doanh nghiệp trực tuyến của bạn',
    blog_search_placeholder: 'Tìm kiếm bài viết...',
    blog_filter_category: 'Danh Mục',
    blog_filter_all: 'Tất Cả Danh Mục',
    blog_sort_latest: 'Mới Nhất',
    blog_sort_popular: 'Phổ Biến Nhất',
    blog_sort_oldest: 'Cũ Nhất',
    blog_no_results: 'Không tìm thấy bài viết',
    blog_read_more: 'Đọc Thêm',
    blog_min_read: 'phút đọc',
    blog_published: 'Xuất bản',
    blog_updated: 'Cập nhật',
    blog_author: 'Bởi',
    blog_share: 'Chia Sẻ',
    blog_related: 'Bài Viết Liên Quan',
    blog_comments: 'Bình Luận',
    blog_leave_comment: 'Để Lại Bình Luận',
    
    // Blog Detail Page
    blog_detail_back_to_blog: 'Quay Lại Blog',
    blog_detail_share_article: 'Chia sẻ bài viết này',
    blog_detail_table_of_contents: 'Mục Lục',
    blog_detail_published_on: 'Xuất bản vào',
    blog_detail_last_updated: 'Cập nhật lần cuối',
    blog_detail_reading_time: 'phút đọc',
    blog_detail_views: 'lượt xem',
    blog_detail_author_bio: 'Về Tác Giả',
    blog_detail_tags: 'Thẻ',
    blog_detail_related_articles: 'Bài Viết Liên Quan',
    blog_detail_comments_title: 'Bình Luận',
    blog_detail_leave_comment: 'Để Lại Bình Luận',
    blog_detail_comment_name: 'Tên Của Bạn',
    blog_detail_comment_email: 'Email Của Bạn',
    blog_detail_comment_message: 'Nội Dung Bình Luận',
    blog_detail_comment_submit: 'Gửi Bình Luận',
    blog_detail_no_comments: 'Chưa có bình luận. Hãy là người đầu tiên!',
    blog_detail_share_facebook: 'Chia sẻ trên Facebook',
    blog_detail_share_twitter: 'Chia sẻ trên Twitter',
    blog_detail_share_linkedin: 'Chia sẻ trên LinkedIn',
    blog_detail_share_copy: 'Sao Chép Link',
    
    // Blog Categories
    blog_cat_tutorials: 'Hướng Dẫn',
    blog_cat_reviews: 'Đánh Giá Sản Phẩm',
    blog_cat_news: 'Tin Tức & Cập Nhật',
    blog_cat_guides: 'Hướng Dẫn Chi Tiết',
    blog_cat_tips: 'Mẹo & Thủ Thuật',
    blog_cat_case_studies: 'Nghiên Cứu Tình Huống',
    blog_cat_comparisons: 'So Sánh',
    blog_cat_make_money_online: 'Kiếm Tiền Online',
    blog_cat_ai_tools: 'Công Cụ AI',
    blog_cat_marketing: 'Marketing',
    blog_cat_product_reviews: 'Đánh Giá Sản Phẩm',
    
    // Admin - Common
    admin_welcome: 'Chào mừng trở lại',
    admin_logout: 'Đăng Xuất',
    admin_dashboard: 'Bảng Điều Khiển',
    admin_products: 'Sản Phẩm',
    admin_blog: 'Blog',
    admin_subscribers: 'Người Đăng Ký',
    admin_analytics: 'Phân Tích',
    admin_settings: 'Cài Đặt',
    
    // Admin Login
    admin_login_title: 'Đăng Nhập Admin',
    admin_login_subtitle: 'Truy cập vào bảng điều khiển quản trị',
    admin_email: 'Email',
    admin_password: 'Mật khẩu',
    admin_remember_me: 'Ghi nhớ đăng nhập',
    admin_login_button: 'Đăng Nhập',
    admin_forgot_password: 'Quên mật khẩu?',
    
    // Admin Dashboard
    admin_overview: 'Tổng Quan',
    admin_total_clicks: 'Tổng Click',
    admin_total_products: 'Tổng Sản Phẩm',
    admin_total_posts: 'Tổng Bài Viết',
    admin_total_subscribers: 'Tổng Người Đăng Ký',
    admin_click_trends: 'Xu Hướng Click',
    admin_traffic_sources: 'Nguồn Truy Cập',
    admin_top_products: 'Sản Phẩm Hàng Đầu',
    admin_recent_activity: 'Hoạt Động Gần Đây',
    admin_quick_actions: 'Thao Tác Nhanh',
    admin_add_product: 'Thêm Sản Phẩm',
    admin_add_post: 'Thêm Bài Viết',
    admin_view_analytics: 'Xem Phân Tích',
    admin_manage_users: 'Quản Lý Người Dùng',
    
    // Admin Products
    admin_products_title: 'Quản Lý Sản Phẩm',
    admin_products_subtitle: 'Quản lý tất cả sản phẩm affiliate của bạn',
    admin_add_new_product: 'Thêm Sản Phẩm Mới',
    admin_search_products: 'Tìm kiếm sản phẩm...',
    admin_filter_by_status: 'Lọc theo trạng thái',
    admin_filter_by_niche: 'Lọc theo lĩnh vực',
    admin_all_status: 'Tất Cả Trạng Thái',
    admin_active: 'Đang Hoạt Động',
    admin_inactive: 'Không Hoạt Động',
    admin_draft: 'Bản Nháp',
    admin_product_name: 'Tên Sản Phẩm',
    admin_product_price: 'Giá',
    admin_product_commission: 'Hoa Hồng',
    admin_product_status: 'Trạng Thái',
    admin_product_actions: 'Thao Tác',
    admin_edit: 'Sửa',
    admin_delete: 'Xóa',
    admin_view: 'Xem',
    admin_confirm_delete: 'Bạn có chắc muốn xóa?',
    
    // Admin Blog
    admin_blog_title: 'Quản Lý Blog',
    admin_blog_subtitle: 'Quản lý tất cả bài viết blog của bạn',
    admin_add_new_post: 'Thêm Bài Viết Mới',
    admin_search_posts: 'Tìm kiếm bài viết...',
    admin_filter_by_category: 'Lọc theo danh mục',
    admin_post_title: 'Tiêu Đề',
    admin_post_category: 'Danh Mục',
    admin_post_author: 'Tác Giả',
    admin_post_published: 'Xuất Bản',
    admin_post_views: 'Lượt Xem',
    admin_published: 'Đã Xuất Bản',
    admin_draft: 'Bản Nháp',
    
    // Admin Subscribers
    admin_subscribers_title: 'Quản Lý Người Đăng Ký',
    admin_subscribers_subtitle: 'Quản lý danh sách email người đăng ký',
    admin_export_csv: 'Xuất CSV',
    admin_search_subscribers: 'Tìm kiếm người đăng ký...',
    admin_filter_by_source: 'Lọc theo nguồn',
    admin_subscriber_email: 'Email',
    admin_subscriber_name: 'Tên',
    admin_subscriber_source: 'Nguồn',
    admin_subscriber_status: 'Trạng Thái',
    admin_subscriber_date: 'Ngày Đăng Ký',
    admin_verified: 'Đã Xác Minh',
    admin_pending: 'Chờ Xác Minh',
    admin_unsubscribed: 'Đã Hủy',
    admin_total: 'Tổng Số',
    admin_active_subscribers: 'Đang Hoạt Động',
    admin_pending_subscribers: 'Chờ Xác Minh',
    admin_new_this_month: 'Mới Tháng Này',
    
    // Admin Actions
    admin_save: 'Lưu',
    admin_cancel: 'Hủy',
    admin_update: 'Cập Nhật',
    admin_create: 'Tạo Mới',
    admin_reset: 'Đặt Lại',
    admin_apply: 'Áp Dụng',
    admin_close: 'Đóng',
    admin_back: 'Quay Lại',
    admin_next: 'Tiếp Theo',
    admin_previous: 'Trước',
    admin_confirm: 'Xác Nhận',
    admin_yes: 'Có',
    admin_no: 'Không',
  }
};

class I18n {
  constructor() {
    this.currentLang = localStorage.getItem('language') || 'en';
    this.translations = translations;
  }

  /**
   * Get translation by key
   */
  t(key) {
    return this.translations[this.currentLang][key] || key;
  }

  /**
   * Change language
   */
  setLanguage(lang) {
    if (!this.translations[lang]) {
      console.error(`Language ${lang} not found`);
      return;
    }

    this.currentLang = lang;
    localStorage.setItem('language', lang);
    this.updatePage();
  }

  /**
   * Get current language
   */
  getCurrentLanguage() {
    return this.currentLang;
  }

  /**
   * Update all elements with data-i18n attribute
   */
  updatePage() {
    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      element.textContent = this.t(key);
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      element.placeholder = this.t(key);
    });

    // Update titles
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
      const key = element.getAttribute('data-i18n-title');
      element.title = this.t(key);
    });

    // Update language selector
    const langSelector = document.getElementById('language-selector');
    if (langSelector) {
      langSelector.value = this.currentLang;
    }

    // Trigger custom event
    document.dispatchEvent(new CustomEvent('languageChanged', { 
      detail: { language: this.currentLang } 
    }));
  }

  /**
   * Initialize i18n system
   */
  init() {
    this.updatePage();

    // Setup language selector if exists
    const langSelector = document.getElementById('language-selector');
    if (langSelector) {
      langSelector.value = this.currentLang;
      langSelector.addEventListener('change', (e) => {
        this.setLanguage(e.target.value);
      });
    }
  }
}

// Create global instance
window.i18n = new I18n();

// Auto initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.i18n.init();
  });
} else {
  window.i18n.init();
}
