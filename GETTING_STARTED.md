# 🚀 Hướng Dẫn Chạy Backend - WarriorPlus Affiliate API

## ✅ Bạn Đang Ở Đây

Backend đang chạy thành công! Database đã kết nối.

---

## 📝 Bước Tiếp Theo

### 1. Chạy SQL Seed Data Script

Mở **SQL Server Management Studio** (SSMS) và chạy file `SeedData.sql`:

```sql
-- File: SeedData.sql đã được tạo sẵn
-- Chứa:
-- - 2 Admin users (admin/editor)
-- - 5 Sample products
-- - 4 Bonuses
-- - 2 Blog posts
-- - 5 Subscribers
-- - 50 Click tracking records
```

**Cách chạy:**
1. Mở SSMS
2. Kết nối tới server `localhost,1434`
3. File → Open → `d:\GoogleAi\WebWFinal\SeedData.sql`
4. Execute (F5)

Hoặc dùng command line:
```bash
sqlcmd -S localhost,1434 -U sa -P 123 -i "d:\GoogleAi\WebWFinal\SeedData.sql"
```

---

### 2. Kiểm Tra Backend Đang Chạy

Backend của bạn đang chạy tại: `https://localhost:XXXX`

Mở trình duyệt và truy cập:
```
https://localhost:7XXX/swagger
```
hoặc
```
http://localhost:5XXX/swagger
```

**Port number** sẽ hiện trong console output của `dotnet run`.

---

### 3. Test API Qua Swagger

#### A. Login Để Lấy JWT Token

1. Trong Swagger UI, tìm endpoint: `POST /api/auth/login`
2. Click "Try it out"
3. Nhập:
```json
{
  "usernameOrEmail": "admin",
  "password": "Admin@123"
}
```
4. Execute
5. Copy JWT token từ response

#### B. Authorize Trong Swagger

1. Click nút **"Authorize"** ở góc trên bên phải
2. Nhập: `Bearer YOUR_JWT_TOKEN_HERE`
3. Click "Authorize"
4. Bây giờ bạn có thể test tất cả admin endpoints!

---

### 4. Test Các Endpoints Chính

#### Public Endpoints (No auth required):

**GET /api/products**
```
Lấy danh sách sản phẩm
Query params: ?niche=AiTools&minRating=4.5&sortBy=rating
```

**GET /api/products/{slug}**
```
Chi tiết sản phẩm: /api/products/ai-content-genius-pro
```

**GET /api/products/trending**
```
Sản phẩm trending
```

**GET /api/blog**
```
Danh sách blog posts
```

**POST /api/subscribers**
```json
{
  "email": "test@example.com",
  "firstName": "Test",
  "lastName": "User"
}
```

**POST /api/tracking/click**
```json
{
  "productId": 1,
  "source": "homepage-hero"
}
```

#### Admin Endpoints (Requires JWT):

**GET /api/admin/products**
```
Tất cả sản phẩm (admin view)
```

**POST /api/admin/products**
```json
{
  "slug": "new-product",
  "name": "New Amazing Product",
  "vendorName": "John Doe",
  "affiliateUrl": "https://example.com",
  "price": 27.00,
  "niche": "AiTools",
  "isPublished": true
}
```

**GET /api/admin/analytics/overview**
```
Dashboard statistics
```

**GET /api/admin/subscribers/stats**
```
Subscriber analytics
```

**GET /api/admin/subscribers/export**
```
Download CSV file
```

---

## 🔐 Login Credentials

### Admin User:
- **Username:** `admin`
- **Email:** `admin@warriorplus.com`
- **Password:** `Admin@123`
- **Role:** Admin (full access)

### Editor User:
- **Username:** `editor`
- **Email:** `editor@warriorplus.com`
- **Password:** `Admin@123`
- **Role:** Editor (no delete permissions)

---

## 📊 Sample Data Created

- ✅ **2 Users** (Admin, Editor)
- ✅ **5 Products** with images and bonuses
- ✅ **4 Bonuses**
- ✅ **4 Blog Categories**
- ✅ **2 Blog Posts**
- ✅ **5 Subscribers**
- ✅ **50 Click Tracking Records**

---

## 🎯 Kiểm Tra Database

```sql
-- Check users
SELECT * FROM Users;

-- Check products
SELECT * FROM Products;

-- Check subscribers
SELECT * FROM Subscribers;

-- Check click tracking
SELECT TOP 10 * FROM ClickTracking ORDER BY ClickedAt DESC;
```

---

## 🐛 Troubleshooting

### Backend không chạy?
```bash
# Check port conflicts
netstat -ano | findstr :7000
netstat -ano | findstr :5000

# Rebuild
dotnet clean
dotnet build
dotnet run
```

### Database connection error?
```
Kiểm tra lại appsettings.json:
- Server name đúng chưa? (localhost,1434)
- Username/Password đúng chưa? (sa/123)
- SQL Server có đang chạy không?
```

### Swagger không hiện?
```
Đảm bảo đang trong Development mode:
dotnet run --environment Development
```

---

## ✅ Checklist Hoàn Thành

- [x] Backend build thành công
- [x] Database connected
- [ ] SQL seed data chạy xong
- [ ] Swagger UI mở được
- [ ] Login thành công và lấy được JWT token
- [ ] Test public endpoints (products, blog)
- [ ] Test admin endpoints với JWT token
- [ ] Analytics dashboard hoạt động

---

## 📞 Next Steps

Sau khi test API xong, bạn có thể:

1. **Kết nối Frontend** với backend qua các endpoints này
2. **Customize seed data** trong SeedData.sql nếu cần
3. **Add more products/content** qua Admin API endpoints
4. **Test tracking** - click vào products và xem analytics

---

**Backend API đã sẵn sàng sử dụng!** 🎉
