/**
 * Admin Blog Management
 */

let currentPage = 1;
let currentFilters = { search: '', isPublished: '', categoryId: '' };
let categories = [];

document.addEventListener('DOMContentLoaded', async () => {
    // Check authentication
    if (!api.isAuthenticated()) {
        window.location.href = '/admin/login.html';
        return;
    }

    // Setup logout
    document.getElementById('logout-btn').addEventListener('click', (e) => {
        e.preventDefault();
        api.logout();
        window.location.href = '/admin/login.html';
    });

    // Load categories for filter
    await loadCategories();

    // Load blog posts
    await loadBlogPosts();

    // Setup filters
    setupFilters();

    // Setup add post button
    document.getElementById('add-post-btn').addEventListener('click', () => {
        utils.showToast('Write new post feature coming soon!', 'info');
    });
});

/**
 * Load categories
 */
async function loadCategories() {
    try {
        const response = await api.getBlogCategories();

        if (response.success && response.data.length > 0) {
            categories = response.data;

            const categoryFilter = document.getElementById('category-filter');
            categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category.id;
                option.textContent = category.name;
                categoryFilter.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

/**
 * Load blog posts
 */
async function loadBlogPosts() {
    const tbody = document.getElementById('blog-tbody');

    try {
        // Show loading
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: var(--space-12);">Loading posts...</td></tr>';

        // Build query params
        const params = {
            page: currentPage,
            pageSize: 20,
            ...currentFilters
        };

        // Fetch from admin endpoint
        const response = await api.adminGetBlogPosts(params);

        if (response.success && response.data.length > 0) {
            tbody.innerHTML = '';

            response.data.forEach(post => {
                const row = document.createElement('tr');
                row.innerHTML = `
          <td>
            <div style="font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-1);">${post.title}</div>
            <div style="font-size: var(--text-sm); color: var(--text-muted);">${utils.truncateText(post.excerpt || '', 80)}</div>
          </td>
          <td>
            <span class="badge badge-primary">${post.category?.name || 'Uncategorized'}</span>
          </td>
          <td>
            <div style="color: var(--text-secondary);">${post.authorName || 'Admin'}</div>
          </td>
          <td>
            <span class="badge ${post.isPublished ? 'badge-success' : 'badge-secondary'}">
              ${post.isPublished ? '✓ Published' : 'Draft'}
            </span>
          </td>
          <td>
            <div style="color: var(--text-secondary); font-size: var(--text-sm);">
              ${post.publishedAt ? utils.formatDate(post.publishedAt) : 'Not published'}
            </div>
          </td>
          <td>
            <div class="action-buttons">
              <button class="btn btn-sm btn-outline" onclick="editPost(${post.id})">✏️ Edit</button>
              <button class="btn btn-sm btn-secondary" onclick="togglePublish(${post.id}, ${post.isPublished})">
                ${post.isPublished ? '📥 Unpublish' : '📤 Publish'}
              </button>
              <button class="btn btn-sm btn-ghost" onclick="deletePost(${post.id}, '${post.title.replace(/'/g, "\\'")}')">🗑️ Delete</button>
            </div>
          </td>
        `;
                tbody.appendChild(row);
            });

            // Render pagination
            if (response.pagination && response.pagination.totalPages > 1) {
                const paginationContainer = document.getElementById('pagination');
                paginationContainer.innerHTML = '';
                const pagination = components.createPagination(
                    response.pagination.page,
                    response.pagination.totalPages,
                    (page) => {
                        currentPage = page;
                        loadBlogPosts();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                );
                paginationContainer.appendChild(pagination);
            }
        } else {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: var(--space-12); color: var(--text-muted);">No blog posts found</td></tr>';
        }
    } catch (error) {
        console.error('Error loading blog posts:', error);
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: var(--space-12); color: var(--error);">Failed to load blog posts</td></tr>';
    }
}

/**
 * Setup filters
 */
function setupFilters() {
    const searchInput = document.getElementById('search-input');
    const publishedFilter = document.getElementById('published-filter');
    const categoryFilter = document.getElementById('category-filter');

    searchInput.addEventListener('input', utils.debounce((e) => {
        currentFilters.search = e.target.value.trim();
        currentPage = 1;
        loadBlogPosts();
    }, 500));

    publishedFilter.addEventListener('change', (e) => {
        currentFilters.isPublished = e.target.value;
        currentPage = 1;
        loadBlogPosts();
    });

    categoryFilter.addEventListener('change', (e) => {
        currentFilters.categoryId = e.target.value;
        currentPage = 1;
        loadBlogPosts();
    });
}

/**
 * Edit post
 */
function editPost(postId) {
    utils.showToast(`Edit post #${postId} - Feature coming soon!`, 'info');
}

/**
 * Toggle publish status
 */
async function togglePublish(postId, currentStatus) {
    try {
        const response = await api.adminToggleBlogPublish(postId);

        if (response.success) {
            utils.showToast(`Post ${currentStatus ? 'unpublished' : 'published'} successfully!`, 'success');
            loadBlogPosts();
        } else {
            utils.showToast(response.error?.message || 'Failed to update post', 'error');
        }
    } catch (error) {
        console.error('Error toggling publish status:', error);
        utils.showToast('Error updating post', 'error');
    }
}

/**
 * Delete post
 */
async function deletePost(postId, postTitle) {
    if (!confirm(`Are you sure you want to delete "${postTitle}"? This action cannot be undone.`)) {
        return;
    }

    try {
        const response = await api.adminDeleteBlogPost(postId);

        if (response.success) {
            utils.showToast('Blog post deleted successfully!', 'success');
            loadBlogPosts();
        } else {
            utils.showToast(response.error?.message || 'Failed to delete post', 'error');
        }
    } catch (error) {
        console.error('Error deleting post:', error);
        utils.showToast('Error deleting post', 'error');
    }
}
