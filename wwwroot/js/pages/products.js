/**
 * Products Page Logic
 * Handles product listing with filters, search, and pagination
 */

let currentPage = 1;
let currentFilters = {};

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupFilters();

    // Check for URL parameters
    const niche = utils.getUrlParam('niche');
    if (niche) {
        document.getElementById('niche-filter').value = niche;
        loadProducts();
    }
});

/**
 * Load products with current filters
 */
async function loadProducts() {
    const container = document.getElementById('products-grid');
    const resultsCount = document.getElementById('results-count');

    // Build filters
    const filters = {
        page: currentPage,
        pageSize: 12,
        search: document.getElementById('search-input').value.trim(),
        niche: document.getElementById('niche-filter').value,
        minPrice: document.getElementById('min-price').value,
        maxPrice: document.getElementById('max-price').value,
        minRating: document.getElementById('min-rating').value,
        sortBy: document.getElementById('sort-by').value
    };

    // Store filters
    currentFilters = filters;

    try {
        // Show loading
        container.innerHTML = '';
        for (let i = 0; i < 12; i++) {
            container.appendChild(components.createSkeleton('card'));
        }
        resultsCount.textContent = 'Loading...';

        // Fetch
        const response = await api.getProducts(filters);

        // Render
        container.innerHTML = '';

        if (response.success && response.data.length > 0) {
            // Update count
            resultsCount.textContent = `Showing ${response.data.length} of ${response.pagination.totalCount} products`;

            // Render products
            response.data.forEach((product, index) => {
                const card = components.createProductCard(product);
                card.classList.add(`stagger-${Math.min(index % 6 + 1, 5)}`);
                container.appendChild(card);

                // Track click
                card.querySelector('.btn-primary').addEventListener('click', () => {
                    api.trackClick(product.id, 'products-listing');
                });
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
                        loadProducts();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                );
                paginationContainer.appendChild(pagination);
            }
        } else {
            resultsCount.textContent = 'No products found';
            container.appendChild(components.createEmptyState(
                'No products match your filters. Try adjusting your criteria.',
                '🔍'
            ));
        }
    } catch (error) {
        console.error('Error loading products:', error);
        resultsCount.textContent = 'Error loading products';
        container.innerHTML = '';
        container.appendChild(components.createEmptyState('Failed to load products', '❌'));
    }
}

/**
 * Setup filters
 */
function setupFilters() {
    // Search input with debounce
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', utils.debounce(() => {
        currentPage = 1;
        loadProducts();
    }, 500));

    // Niche filter
    document.getElementById('niche-filter').addEventListener('change', () => {
        currentPage = 1;
        loadProducts();
    });

    // Price filters
    document.getElementById('min-price').addEventListener('change', () => {
        currentPage = 1;
        loadProducts();
    });

    document.getElementById('max-price').addEventListener('change', () => {
        currentPage = 1;
        loadProducts();
    });

    // Rating filter
    document.getElementById('min-rating').addEventListener('change', () => {
        currentPage = 1;
        loadProducts();
    });

    // Sort
    document.getElementById('sort-by').addEventListener('change', () => {
        currentPage = 1;
        loadProducts();
    });

    // Reset button
    document.getElementById('reset-filters').addEventListener('click', () => {
        document.getElementById('search-input').value = '';
        document.getElementById('niche-filter').value = '';
        document.getElementById('min-price').value = '';
        document.getElementById('max-price').value = '';
        document.getElementById('min-rating').value = '';
        document.getElementById('sort-by').value = 'launchDate';
        currentPage = 1;
        loadProducts();
    });
}
