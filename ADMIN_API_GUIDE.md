# Admin Controllers - API Documentation

## 🔐 Authentication Required

Tất cả admin endpoints yêu cầu JWT token trong header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

Roles được phép:
- **Admin**: Full access
- **Editor**: Read + Create + Update (không Delete)

---

## 1. Admin Products Controller

Base URL: `/api/admin/products`

### GET /api/admin/products
Lấy danh sách tất cả sản phẩm (admin view)

**Query Parameters:**
- `status` (string, optional): Filter theo status (Active, Paused, Archived)
- `page` (int, default: 1)
- `pageSize` (int, default: 20)

**Response:**
```json
{
  "success": true,
  "data": [...],
  "pagination": { "page": 1, "pageSize": 20, "totalCount": 100, "totalPages": 5 }
}
```

### GET /api/admin/products/{id}
Lấy chi tiết sản phẩm theo ID

### POST /api/admin/products
Tạo sản phẩm mới (Admin only)

**Request Body:**
```json
{
  "slug": "ai-content-pro",
  "name": "AI Content Pro",
  "vendorName": "John Doe",
  "affiliateUrl": "https://...",
  "price": 27.00,
  "niche": "AiTools",
  "isPublished": true
}
```

### PUT /api/admin/products/{id}
Cập nhật sản phẩm (Admin only)

### DELETE /api/admin/products/{id}
Xóa sản phẩm (Admin only)

### POST /api/admin/products/{id}/images
Thêm hình ảnh cho sản phẩm

---

## 2. Admin Blog Controller

Base URL: `/api/admin/blog`

### GET /api/admin/blog
Lấy tất cả blog posts

**Query Parameters:**
- `status` (string): Draft, Published, Scheduled
- `page`, `pageSize`

### GET /api/admin/blog/{id}
Chi tiết blog post

### POST /api/admin/blog
Tạo blog post mới

**Request Body:**
```json
{
  "slug": "how-to-make-money-online",
  "title": "10 Ways to Make Money Online in 2024",
  "content": "<p>...</p>",
  "excerpt": "Short description",
  "categoryId": 1,
  "isPublished": true
}
```

### PUT /api/admin/blog/{id}
Cập nhật blog post

### DELETE /api/admin/blog/{id}
Xóa blog post (Admin only)

### PATCH /api/admin/blog/{id}/publish
Toggle trạng thái publish/unpublish

---

## 3. Admin Subscribers Controller

Base URL: `/api/admin/subscribers`

### GET /api/admin/subscribers
Lấy danh sách subscribers

**Query Parameters:**
- `status` (string): Pending, Active, Unsubscribed
- `search` (string): Tìm theo email hoặc tên
- `page`, `pageSize` (default: 50)

**Response bao gồm:**
- Open Rate, Click Rate tính toán sẵn
- Stats về emails sent/opened/clicked
- Purchase history

### GET /api/admin/subscribers/stats
Thống kê subscribers

**Response:**
```json
{
  "success": true,
  "data": {
    "Total": 1250,
    "Active": 980,
    "Pending": 150,
    "Unsubscribed": 120,
    "Today": 15,
    "ThisWeek": 85,
    "ThisMonth": 320,
    "TopSources": [...]
  }
}
```

### GET /api/admin/subscribers/export
Export subscribers ra file CSV

**Query Parameters:**
- `status` (optional): Filter trước khi export

**Returns:** File CSV download

### DELETE /api/admin/subscribers/{id}
Xóa subscriber (Admin only)

### PATCH /api/admin/subscribers/{id}/status
Cập nhật status của subscriber

**Request Body:**
```json
{
  "status": "Active" // hoặc "Unsubscribed", "Pending"
}
```

---

## 4. Admin Analytics Controller

Base URL: `/api/admin/analytics`

### GET /api/admin/analytics/overview
Dashboard overview statistics

**Query Parameters:**
- `days` (int, default: 30): Số ngày để tính stats

**Response:**
```json
{
  "success": true,
  "data": {
    "Products": {
      "Total": 45,
      "Published": 38,
      "Featured": 12,
      "NewThisMonth": 5
    },
    "Subscribers": {
      "Total": 1250,
      "Active": 980,
      "NewThisMonth": 320,
      "TotalRevenue": 15420.50
    },
    "Blog": {
      "TotalPosts": 78,
      "Published": 65,
      "TotalViews": 45230,
      "TotalComments": 892
    },
    "Traffic": {
      "TotalClicks": 8934,
      "UniqueProducts": 35,
      "ClicksToday": 245,
      "ClicksThisWeek": 1823
    },
    "Bonuses": {
      "Total": 156,
      "Active": 142,
      "TotalValue": 85420.00
    }
  }
}
```

### GET /api/admin/analytics/top-products
Top performing products

**Query Parameters:**
- `limit` (int, default: 10)
- `days` (int, default: 30)

**Returns:** Danh sách products sorted by clicks

### GET /api/admin/analytics/traffic-sources
Breakdown traffic theo sources

**Query Parameters:**
- `days` (int, default: 30)

**Response:**
```json
{
  "data": [
    { "Source": "homepage-hero", "Clicks": 2341, "UniqueProducts": 15 },
    { "Source": "blog-post", "Clicks": 1823, "UniqueProducts": 22 },
    ...
  ]
}
```

### GET /api/admin/analytics/daily-clicks
Daily clicks trend (cho charts)

**Returns:** Array of { Date, Clicks } for last N days

### GET /api/admin/analytics/product/{id}
Analytics chi tiết cho 1 product

**Query Parameters:**
- `days` (int, default: 30)

**Response:**
```json
{
  "data": {
    "ProductInfo": { ... },
    "OverallStats": {
      "ViewCount": 3452,
      "ClickCount": 892,
      "TotalSales": 67,
      "ConversionRate": 7.51
    },
    "RecentActivity": {
      "ClicksInPeriod": 234,
      "DailyClicks": [...],
      "TopSources": [...]
    }
  }
}
```

### GET /api/admin/analytics/recent-activity
Recent activity log (latest clicks)

**Query Parameters:**
- `limit` (int, default: 20)

---

## 🔒 Authorization Examples

### Lấy JWT Token trước:
```http
POST /api/auth/login
{
  "usernameOrEmail": "admin",
  "password": "your-password"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": { ... }
  }
}
```

### Dùng Token cho Admin Endpoints:
```http
GET /api/admin/products
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

---

## 📊 Features Nổi Bật

1. **Full CRUD Operations**: Tất cả các entities chính
2. **CSV Export**: Export subscribers để email marketing
3. **Real-time Analytics**: Dashboard stats update theo thời gian thực
4. **Role-based Access**: Admin vs Editor permissions
5. **Pagination**: Tất cả list endpoints đều có pagination
6. **Search & Filter**: Powerful search và filter options
7. **Stats Calculation**: Open rates, click rates tính tự động

---

## 🎯 Next Steps

Để sử dụng Admin Panel:

1. **Tạo user admin** trong database:
```sql
INSERT INTO Users (Username, Email, PasswordHash, Role, IsActive)
VALUES ('admin', 'admin@example.com', '$2a$11$...', 'Admin', 1);
```

2. **Login** để lấy JWT token
3. **Test endpoints** qua Swagger UI
4. **Connect frontend** admin panel với các endpoints này
