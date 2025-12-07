/**
 * Blog Listing Page Logic
 */

let currentPage = 1;
let currentCategory = null;
let currentSearch = '';
let categories = [];

document.addEventListener('DOMContentLoaded', async () => {
    await loadCategories();
    await loadBlogPosts();
    setupSearch();
    
    // Listen for language change to update category buttons
    document.addEventListener('languageChanged', () => {
        updateCategoryLabels();
    });
});

/**
 * Update category button labels after language change
 */
function updateCategoryLabels() {
    const buttons = document.querySelectorAll('.category-filter[data-i18n]');
    buttons.forEach(btn => {
        const key = btn.dataset.i18n;
        const categoryId = btn.dataset.category;
        const category = categories.find(c => c.id == categoryId);
        if (category && window.i18n) {
            const displayName = window.i18n.t(key);
            btn.textContent = `${displayName} (${category.postCount})`;
        }
    });
}

/**
 * Load blog categories
 */
async function loadCategories() {
    try {
        const response = await api.getBlogCategories();

        if (response.success && response.data.length > 0) {
            categories = response.data;

            const container = document.getElementById('category-buttons');
            container.innerHTML = '';

            categories.forEach(category => {
                const btn = document.createElement('button');
                btn.className = 'btn btn-ghost category-filter';
                
                // Convert slug to i18n key format (replace hyphens with underscores)
                const slugKey = category.slug ? category.slug.replace(/-/g, '_') : category.name.toLowerCase().replace(/\s+/g, '_');
                const categoryKey = `blog_cat_${slugKey}`;
                const displayName = window.i18n ? window.i18n.t(categoryKey) : category.name;
                btn.textContent = `${displayName} (${category.postCount})`;
                btn.dataset.category = category.id;
                btn.dataset.i18n = categoryKey;

                btn.onclick = () => {
                    // Update active state
                    document.querySelectorAll('.category-filter').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');

                    // Set current category
                    currentCategory = category.id;
                    currentPage = 1;
                    loadBlogPosts();
                };

                container.appendChild(btn);
            });
            
            // Re-translate after categories are loaded
            if (window.i18n) {
                window.i18n.updatePage();
            }
        }
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

/**
 * Load blog posts
 */
async function loadBlogPosts() {
    const container = document.getElementById('blog-grid');
    const resultsCount = document.getElementById('results-count');

    try {
        // Show loading
        container.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            container.appendChild(components.createSkeleton('card'));
        }
        const loadingText = window.i18n ? window.i18n.t('common_loading') : 'Loading...';
        resultsCount.textContent = loadingText;

        // Fetch data
        const params = {
            page: currentPage,
            pageSize: 9
        };

        if (currentCategory) {
            params.categoryId = currentCategory;
        }

        const response = await api.getBlogPosts(params);

        // Render
        container.innerHTML = '';

        if (response.success && response.data.length > 0) {
            // Filter by search if active
            let posts = response.data;
            if (currentSearch) {
                posts = posts.filter(post =>
                    post.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
                    (post.excerpt && post.excerpt.toLowerCase().includes(currentSearch.toLowerCase()))
                );
            }

            // Update count
            const showingText = window.i18n ? window.i18n.t('products_showing') : 'Showing';
            const ofText = window.i18n ? window.i18n.t('products_of') : 'of';
            const articlesText = 'articles';
            resultsCount.textContent = `${showingText} ${posts.length} ${ofText} ${response.pagination.totalCount} ${articlesText}`;

            // Render posts
            if (posts.length > 0) {
                posts.forEach((post, index) => {
                    const card = components.createBlogCard(post);
                    card.classList.add(`stagger-${Math.min(index % 6 + 1, 5)}`);
                    container.appendChild(card);
                });

                // Render pagination
                if (response.pagination.totalPages > 1) {
                    const paginationContainer = document.getElementById('pagination-container');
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
                const noResultsText = window.i18n ? window.i18n.t('blog_no_results') : 'No articles found matching your search';
                resultsCount.textContent = noResultsText;
                container.appendChild(components.createEmptyState(
                    noResultsText,
                    '🔍'
                ));
            }
        } else {
            const noResultsText = window.i18n ? window.i18n.t('blog_no_results') : 'No articles found';
            resultsCount.textContent = noResultsText;
            container.appendChild(components.createEmptyState(noResultsText, '📝'));
        }
    } catch (error) {
        console.error('Error loading blog posts:', error);
        resultsCount.textContent = 'Error loading articles';
        container.innerHTML = '';
        container.appendChild(components.createEmptyState('Failed to load articles', '❌'));
    }
}

/**
 * Setup search
 */
function setupSearch() {
    const searchInput = document.getElementById('search-input');

    // "All Articles" button
    document.querySelectorAll('.category-filter').forEach(btn => {
        if (!btn.dataset.category) {
            btn.onclick = () => {
                document.querySelectorAll('.category-filter').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCategory = null;
                currentPage = 1;
                loadBlogPosts();
            };
        }
    });

    // Search input
    searchInput.addEventListener('input', utils.debounce((e) => {
        currentSearch = e.target.value.trim();
        currentPage = 1;
        loadBlogPosts();
    }, 500));
}
