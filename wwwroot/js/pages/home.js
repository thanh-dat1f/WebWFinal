/**
 * Homepage Logic
 * Loads featured products, trending products, and latest blog posts
 */

document.addEventListener('DOMContentLoaded', async () => {
    await loadFeaturedProducts();
    await loadTrendingProducts();
    await loadLatestBlog();
    setupNewsletter();
});

/**
 * Load featured products
 */
async function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');

    try {
        // Show loading skeletons
        container.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            container.appendChild(components.createSkeleton('card'));
        }

        // Fetch data
        const response = await api.getProducts({
            minRating: 4.5,
            sortBy: 'rating',
            pageSize: 6
        });

        // Clear and render products
        container.innerHTML = '';

        if (response.success && response.data.length > 0) {
            response.data.forEach((product, index) => {
                const card = components.createProductCard(product);
                card.classList.add(`stagger-${Math.min(index + 1, 5)}`);
                container.appendChild(card);

                // Track click when user clicks "View Details"
                card.querySelector('.btn-primary').addEventListener('click', (e) => {
                    api.trackClick(product.id, 'homepage-featured');
                });
            });
        } else {
            container.appendChild(components.createEmptyState('No featured products yet', '📦'));
        }
    } catch (error) {
        console.error('Error loading featured products:', error);
        container.innerHTML = '';
        container.appendChild(components.createEmptyState('Failed to load products', '❌'));
    }
}

/**
 * Load trending products
 */
async function loadTrendingProducts() {
    const container = document.getElementById('trending-products');

    try {
        // Show loading
        container.innerHTML = '';
        for (let i = 0; i < 4; i++) {
            container.appendChild(components.createSkeleton('card'));
        }

        // Fetch data
        const response = await api.getTrendingProducts(4);

        // Render
        container.innerHTML = '';

        if (response.success && response.data.length > 0) {
            response.data.forEach((product, index) => {
                const card = components.createProductCard(product);
                card.classList.add(`stagger-${Math.min(index + 1, 4)}`);
                container.appendChild(card);

                // Track click
                card.querySelector('.btn-primary').addEventListener('click', () => {
                    api.trackClick(product.id, 'homepage-trending');
                });
            });
        } else {
            container.appendChild(components.createEmptyState('No trending products', '📈'));
        }
    } catch (error) {
        console.error('Error loading trending products:', error);
        container.innerHTML = '';
        container.appendChild(components.createEmptyState('Failed to load products', '❌'));
    }
}

/**
 * Load latest blog posts
 */
async function loadLatestBlog() {
    const container = document.getElementById('latest-blog');

    try {
        // Show loading
        container.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            container.appendChild(components.createSkeleton('card'));
        }

        // Fetch data
        const response = await api.getLatestPosts(3);

        // Render
        container.innerHTML = '';

        if (response.success && response.data.length > 0) {
            response.data.forEach((post, index) => {
                const card = components.createBlogCard(post);
                card.classList.add(`stagger-${Math.min(index + 1, 3)}`);
                container.appendChild(card);
            });
        } else {
            container.appendChild(components.createEmptyState('No blog posts yet', '📝'));
        }
    } catch (error) {
        console.error('Error loading blog posts:', error);
        container.innerHTML = '';
        container.appendChild(components.createEmptyState('Failed to load articles', '❌'));
    }
}

/**
 * Setup newsletter form
 */
function setupNewsletter() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();

        // Validate email
        if (!utils.isValidEmail(email)) {
            utils.showToast('Please enter a valid email address', 'error');
            return;
        }

        // Disable button
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Subscribing...';

        try {
            const response = await api.subscribe(email, '', '', 'homepage-hero');

            if (response.success) {
                utils.showToast('🎉 Successfully subscribed! Check your email.', 'success', 5000);
                emailInput.value = '';
            } else {
                utils.showToast(response.error?.message || 'Subscription failed', 'error');
            }
        } catch (error) {
            console.error('Newsletter subscription error:', error);
            utils.showToast('Subscription failed. Please try again.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}
