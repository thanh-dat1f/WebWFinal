/**
 * Product Detail Page Logic
 */

let currentProduct = null;

document.addEventListener('DOMContentLoaded', async () => {
    const slug = utils.getUrlParam('slug');

    if (!slug) {
        window.location.href = '/products.html';
        return;
    }

    await loadProduct(slug);
});

/**
 * Load product details
 */
async function loadProduct(slug) {
    try {
        const response = await api.getProduct(slug);

        if (!response.success) {
            utils.showToast('Product not found', 'error');
            setTimeout(() => window.location.href = '/products.html', 2000);
            return;
        }

        currentProduct = response.data;
        renderProduct(currentProduct);

    } catch (error) {
        console.error('Error loading product:', error);
        utils.showToast('Failed to load product', 'error');
    }
}

/**
 * Render product details
 */
function renderProduct(product) {
    // Breadcrumb
    document.getElementById('product-breadcrumb').textContent = product.name;

    // Page title
    document.title = `${product.name} - WarriorPlus Affiliate`;

    // Badges
    const badgesContainer = document.getElementById('badges');
    let badges = '';
    if (product.isFeatured) badges += '<span class="badge badge-featured">Featured</span> ';
    if (product.isRecommended) badges += '<span class="badge badge-primary">Recommended</span> ';
    badgesContainer.innerHTML = badges;

    // Name & Vendor
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-vendor').querySelector('span').textContent = product.vendorName;

    // Images
    if (product.images && product.images.length > 0) {
        const mainImage = document.getElementById('main-image');
        const primaryImg = product.images.find(img => img.isPrimary) || product.images[0];
        mainImage.src = primaryImg.imageUrl;
        mainImage.alt = primaryImg.altText || product.name;

        // Thumbnails
        const thumbnailsContainer = document.getElementById('thumbnails');
        thumbnailsContainer.innerHTML = '';
        product.images.forEach((img, index) => {
            const thumb = document.createElement('img');
            thumb.src = img.imageUrl;
            thumb.alt = img.altText || `${product.name} ${index + 1}`;
            thumb.className = 'product-thumbnail' + (img.isPrimary ? ' active' : '');
            thumb.onclick = () => {
                mainImage.src = img.imageUrl;
                document.querySelectorAll('.product-thumbnail').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            };
            thumbnailsContainer.appendChild(thumb);
        });
    }

    // Rating
    const ratingSection = document.getElementById('rating-section');
    const stars = utils.generateStars(product.rating);
    ratingSection.innerHTML = `
    <div class="rating-stars">${stars}</div>
    <span style="font-size: var(--text-lg); font-weight: 600;">${product.rating.toFixed(1)}</span>
    <span style="color: var(--text-muted);">(${product.totalReviews} reviews)</span>
  `;

    // Prices
    document.getElementById('cta-price').textContent = utils.formatPrice(product.price, product.currency);
    if (product.regularPrice && product.regularPrice > product.price) {
        document.getElementById('cta-regular-price').textContent = utils.formatPrice(product.regularPrice, product.currency);
    }

    // Guarantee
    if (product.hasMoneyBackGuarantee) {
        document.getElementById('guarantee-text').innerHTML = `
      ✅ ${product.guaranteeDays}-Day Money Back Guarantee
    `;
    }

    // Short Description
    document.getElementById('short-description').textContent = product.shortDescription || '';

    // Features
    if (product.features) {
        const featuresList = document.getElementById('features-list');
        const features = product.features.split('\n').filter(f => f.trim());
        featuresList.innerHTML = features.map(feature => `
      <li style="padding: var(--space-3) 0; border-bottom: 1px solid var(--glass-border); color: var(--text-secondary);">
        ✓ ${feature.trim()}
      </li>
    `).join('');
    }

    // Long Description
    if (product.longDescription) {
        document.getElementById('description-content').innerHTML = product.longDescription;
    }

    // Video
    if (product.videoUrl) {
        const videoSection = document.getElementById('video-section');
        videoSection.style.display = 'block';

        // Check if YouTube video
        let videoId = null;
        const youtubeMatch = product.videoUrl.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
        if (youtubeMatch) {
            videoId = youtubeMatch[1];
            document.getElementById('product-video').src = `https://www.youtube.com/embed/${videoId}`;
        }
    }

    // Bonuses
    if (product.bonuses && product.bonuses.length > 0) {
        const bonusesGrid = document.getElementById('bonuses-grid');
        bonusesGrid.innerHTML = '';

        product.bonuses.forEach((bonus, index) => {
            const bonusCard = document.createElement('div');
            bonusCard.className = 'bonus-card animate-fadeInUp stagger-' + Math.min(index + 1, 5);
            bonusCard.innerHTML = `
        ${bonus.isHighlighted ? '<span class="badge badge-accent" style="margin-bottom: var(--space-3);">⭐ Exclusive</span>' : ''}
        <div class="bonus-value">Value: ${utils.formatPrice(bonus.valueDisplayed || 0)}</div>
        <h4 style="margin-bottom: var(--space-2);">${bonus.title}</h4>
        <p style="color: var(--text-secondary); font-size: var(--text-sm);">${bonus.description || ''}</p>
      `;
            bonusesGrid.appendChild(bonusCard);
        });
    } else {
        document.getElementById('bonuses-section').style.display = 'none';
    }

    // Reviews
    if (product.reviewStats && product.reviewStats.recentReviews && product.reviewStats.recentReviews.length > 0) {
        const reviewsList = document.getElementById('reviews-list');
        reviewsList.innerHTML = '';

        product.reviewStats.recentReviews.forEach((review, index) => {
            const reviewItem = document.createElement('div');
            reviewItem.className = 'review-item animate-fadeInUp stagger-' + Math.min(index + 1, 5);
            reviewItem.innerHTML = `
        <div class="rating-stars">${utils.generateStars(review.rating)}</div>
        <h4 style="margin-bottom: var(--space-2);">${review.title || 'Great Product!'}</h4>
        <p style="color: var(--text-secondary); margin-bottom: var(--space-3);">${review.content}</p>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="font-weight: 600;">${review.reviewerName}</span>
          <span style="color: var(--text-muted); font-size: var(--text-sm);">${utils.formatRelativeTime(review.createdAt)}</span>
        </div>
      `;
            reviewsList.appendChild(reviewItem);
        });
    } else {
        document.getElementById('reviews-section').style.display = 'none';
    }

    // CTA Button
    const ctaButton = document.getElementById('cta-button');
    ctaButton.onclick = async () => {
        // Track click
        await api.trackClick(product.id, 'product-detail-cta', window.location.pathname);

        // Open affiliate link
        window.open(product.affiliateUrl, '_blank');

        utils.showToast('Opening product page...', 'success');
    };
}
