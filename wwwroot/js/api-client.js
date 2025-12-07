/**
 * API Client - Central module for backend communication
 * Handles all HTTP requests to ASP.NET Core API
 */

class APIClient {
  constructor() {
    // API base URL - same origin since frontend served from wwwroot
    this.baseURL = window.location.origin;
    this.token = localStorage.getItem('auth_token');
  }

  /**
   * Set authentication token
   */
  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('auth_token', token);
    } else {
      localStorage.removeItem('auth_token');
    }
  }

  /**
   * Get authorization headers
   */
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  /**
   * Handle API response
   */
  async handleResponse(response) {
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'API request failed');
    }

    return data;
  }

  /**
   * GET request
   */
  async get(endpoint, params = {}) {
    const url = new URL(`${this.baseURL}${endpoint}`);
    Object.keys(params).forEach(key => {
      if (params[key] !== null && params[key] !== undefined) {
        url.searchParams.append(key, params[key]);
      }
    });

    const response = await fetch(url, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  /**
   * POST request
   */
  async post(endpoint, data = {}) {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });

    return this.handleResponse(response);
  }

  /**
   * PUT request
   */
  async put(endpoint, data = {}) {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });

    return this.handleResponse(response);
  }

  /**
   * DELETE request
   */
  async delete(endpoint) {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  // =============================================
  // PRODUCTS API
  // =============================================

  /**
   * Get all products with filters
   */
  async getProducts(filters = {}) {
    return this.get('/api/products', filters);
  }

  /**
   * Get product by slug
   */
  async getProduct(slug) {
    return this.get(`/api/products/${slug}`);
  }

  /**
   * Get trending products
   */
  async getTrendingProducts(limit = 10) {
    return this.get('/api/products/trending', { limit });
  }

  // =============================================
  // BLOG API
  // =============================================

  /**
   * Get blog posts
   */
  async getBlogPosts(params = {}) {
    return this.get('/api/blog', params);
  }

  /**
   * Get blog post by slug
   */
  async getBlogPost(slug) {
    return this.get(`/api/blog/${slug}`);
  }

  /**
   * Get blog categories
   */
  async getBlogCategories() {
    return this.get('/api/blog/categories');
  }

  /**
   * Get latest blog posts
   */
  async getLatestPosts(limit = 5) {
    return this.get('/api/blog/latest', { limit });
  }

  // =============================================
  // SUBSCRIBERS API
  // =============================================

  /**
   * Subscribe to newsletter
   */
  async subscribe(email, firstName = '', lastName = '', source = 'website') {
    return this.post('/api/subscribers', {
      email,
      firstName,
      lastName,
      source
    });
  }

  // =============================================
  // TRACKING API
  // =============================================

  /**
   * Track click
   */
  async trackClick(productId, source, sourcePage = window.location.pathname) {
    return this.post('/api/tracking/click', {
      productId,
      source,
      sourcePage
    });
  }

  // =============================================
  // AUTH API
  // =============================================

  /**
   * Login
   */
  async login(usernameOrEmail, password) {
    const response = await this.post('/api/auth/login', {
      usernameOrEmail,
      password
    });

    if (response.success && response.data.token) {
      this.setToken(response.data.token);
    }

    return response;
  }

  /**
   * Logout
   */
  logout() {
    this.setToken(null);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated() {
    return !!this.token;
  }

  // =============================================
  // ADMIN PRODUCTS API
  // =============================================

  /**
   * Admin: Get all products
   */
  async adminGetProducts(params = {}) {
    return this.get('/api/admin/products', params);
  }

  /**
   * Admin: Create product
   */
  async adminCreateProduct(data) {
    return this.post('/api/admin/products', data);
  }

  /**
   * Admin: Update product
   */
  async adminUpdateProduct(id, data) {
    return this.put(`/api/admin/products/${id}`, data);
  }

  /**
   * Admin: Delete product
   */
  async adminDeleteProduct(id) {
    return this.delete(`/api/admin/products/${id}`);
  }

  // =============================================
  // ADMIN BLOG API
  // =============================================

  /**
   * Admin: Get all blog posts
   */
  async adminGetBlogPosts(params = {}) {
    return this.get('/api/admin/blog', params);
  }

  /**
   * Admin: Create blog post
   */
  async adminCreateBlogPost(data) {
    return this.post('/api/admin/blog', data);
  }

  /**
   * Admin: Update blog post
   */
  async adminUpdateBlogPost(id, data) {
    return this.put(`/api/admin/blog/${id}`, data);
  }

  /**
   * Admin: Delete blog post
   */
  async adminDeleteBlogPost(id) {
    return this.delete(`/api/admin/blog/${id}`);
  }

  /**
   * Admin: Toggle publish
   */
  async adminTogglePublish(id) {
    return this.put(`/api/admin/blog/${id}/publish`, {});
  }

  // =============================================
  // ADMIN SUBSCRIBERS API
  // =============================================

  /**
   * Admin: Get subscribers
   */
  async adminGetSubscribers(params = {}) {
    return this.get('/api/admin/subscribers', params);
  }

  /**
   * Admin: Get subscriber stats
   */
  async adminGetSubscriberStats() {
    return this.get('/api/admin/subscribers/stats');
  }

  /**
   * Admin: Export subscribers
   */
  async adminExportSubscribers(status = null) {
    const params = status ? { status } : {};
    const url = new URL(`${this.baseURL}/api/admin/subscribers/export`);
    Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

    const response = await fetch(url, {
      headers: this.getHeaders(),
    });

    if (!response.ok) throw new Error('Export failed');

    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = `subscribers_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(downloadUrl);
  }

  // =============================================
  // ADMIN ANALYTICS API
  // =============================================

  /**
   * Admin: Get overview analytics
   */
  async adminGetOverview(days = 30) {
    return this.get('/api/admin/analytics/overview', { days });
  }

  /**
   * Admin: Get top products
   */
  async adminGetTopProducts(limit = 10, days = 30) {
    return this.get('/api/admin/analytics/top-products', { limit, days });
  }

  /**
   * Admin: Get traffic sources
   */
  async adminGetTrafficSources(days = 30) {
    return this.get('/api/admin/analytics/traffic-sources', { days });
  }

  /**
   * Admin: Get daily clicks
   */
  async adminGetDailyClicks(days = 30) {
    return this.get('/api/admin/analytics/daily-clicks', { days });
  }

  /**
   * Admin: Get product analytics
   */
  async adminGetProductAnalytics(id, days = 30) {
    return this.get(`/api/admin/analytics/product/${id}`, { days });
  }

  /**
   * Admin: Get all subscribers
   */
  async adminGetSubscribers() {
    return this.get('/api/admin/subscribers');
  }

  /**
   * Admin: Delete subscriber
   */
  async adminDeleteSubscriber(id) {
    return this.delete(`/api/admin/subscribers/${id}`);
  }
}

// Create global instance
window.api = new APIClient();
