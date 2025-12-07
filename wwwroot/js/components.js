/**
 * Reusable UI Components
 */

const components = {
    /**
     * Create product card
     */
    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'card card-product animate-fadeInUp';

        const primaryImage = product.primaryImage || product.images?.[0]?.imageUrl || '/images/placeholder.jpg';
        const price = utils.formatPrice(product.price, product.currency);
        const stars = utils.generateStars(product.rating);

        card.innerHTML = `
      <img src="${primaryImage}" alt="${product.name}" class="card-product-image" loading="lazy">
      <div>
        ${product.isFeatured ? '<span class="badge badge-featured">Featured</span>' : ''}
        ${product.isTrending ? '<span class="badge badge-primary">Trending</span>' : ''}
        ${product.isNewLaunch ? '<span class="badge badge-success">New</span>' : ''}
        <h3 class="card-product-title">${product.name}</h3>
        <p class="card-product-vendor">by ${product.vendorName}</p>
        <p class="card-product-description">${utils.truncate(product.shortDescription || '', 100)}</p>
        <div class="card-product-footer">
          <div>
            <div class="card-product-price">${price}</div>
            ${product.regularPrice ? `<div style="text-decoration: line-through; color: var(--text-muted); font-size: var(--text-sm);">${utils.formatPrice(product.regularPrice)}</div>` : ''}
          </div>
          <div class="card-product-rating">
            ${stars} <span style="color: var(--text-muted); margin-left: 4px;">(${product.totalReviews})</span>
          </div>
        </div>
      </div>
      <a href="/product-detail.html?slug=${product.slug}" class="btn btn-primary" style="width: 100%; margin-top: var(--space-4);">
        View Details
      </a>
    `;

        return card;
    },

    /**
     * Create blog card
     */
    createBlogCard(post) {
        const card = document.createElement('div');
        card.className = 'card card-blog animate-fadeInUp';

        const image = post.featuredImageUrl || '/images/blog-placeholder.jpg';
        const date = utils.formatRelativeTime(post.publishedAt || post.createdAt);
        
        // Get i18n texts
        const minReadText = window.i18n ? window.i18n.t('blog_min_read') : 'min read';
        const readMoreText = window.i18n ? window.i18n.t('blog_read_more') : 'Read More';

        card.innerHTML = `
      <img src="${image}" alt="${post.title}" class="card-blog-image" loading="lazy">
      <div>
        ${post.category ? `<span class="card-blog-category">${post.category.name}</span>` : ''}
        <h3 class="card-blog-title">${post.title}</h3>
        <p class="card-blog-excerpt">${utils.truncate(post.excerpt || '', 150)}</p>
        <div class="card-blog-meta">
          <span>📅 ${date}</span>
          <span>👁️ ${post.viewCount || 0}</span>
          <span>⏱️ ${post.readTimeMinutes || 5} ${minReadText}</span>
        </div>
      </div>
      <a href="/blog-detail.html?slug=${post.slug}" class="btn btn-outline" style="width: 100%; margin-top: var(--space-4);">
        ${readMoreText}
      </a>
    `;

        return card;
    },

    /**
     * Create pagination
     */
    createPagination(currentPage, totalPages, onPageChange) {
        const container = document.createElement('div');
        container.className = 'pagination';
        container.style.cssText = 'display: flex; gap: var(--space-2); justify-content: center; align-items: center; margin-top: var(--space-8);';

        // Previous button
        const prevBtn = document.createElement('button');
        prevBtn.className = 'btn btn-secondary btn-sm';
        prevBtn.textContent = '← Previous';
        prevBtn.disabled = currentPage === 1;
        prevBtn.onclick = () => onPageChange(currentPage - 1);
        container.appendChild(prevBtn);

        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
                const pageBtn = document.createElement('button');
                pageBtn.className = i === currentPage ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm';
                pageBtn.textContent = i;
                pageBtn.onclick = () => onPageChange(i);
                container.appendChild(pageBtn);
            } else if (i === currentPage - 3 || i === currentPage + 3) {
                const dots = document.createElement('span');
                dots.textContent = '...';
                dots.style.padding = '0 var(--space-2)';
                container.appendChild(dots);
            }
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn btn-secondary btn-sm';
        nextBtn.textContent = 'Next →';
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.onclick = () => onPageChange(currentPage + 1);
        container.appendChild(nextBtn);

        return container;
    },

    /**
     * Create loading skeleton
     */
    createSkeleton(type = 'card') {
        const skeleton = document.createElement('div');

        if (type === 'card') {
            skeleton.className = 'card';
            skeleton.innerHTML = `
        <div class="skeleton" style="width: 100%; height: 200px; margin-bottom: var(--space-4);"></div>
        <div class="skeleton" style="width: 70%; height: 24px; margin-bottom: var(--space-2);"></div>
        <div class="skeleton" style="width: 40%; height: 16px; margin-bottom: var(--space-3);"></div>
        <div class="skeleton" style="width: 100%; height: 60px;"></div>
      `;
        }

        return skeleton;
    },

    /**
     * Create empty state
     */
    createEmptyState(message, icon = '📭') {
        const container = document.createElement('div');
        container.style.cssText = 'text-align: center; padding: var(--space-16) var(--space-4);';
        container.innerHTML = `
      <div style="font-size: 64px; margin-bottom: var(--space-4);">${icon}</div>
      <h3 style="color: var(--text-secondary);">${message}</h3>
    `;
        return container;
    },

    /**
     * Create modal
     */
    createModal(title, content, onClose) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay animate-fadeIn';

        const modal = document.createElement('div');
        modal.className = 'modal animate-scaleIn';
        modal.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-6);">
        <h2 style="margin: 0;">${title}</h2>
        <button class="btn btn-ghost btn-sm close-modal" style="font-size: var(--text-2xl);">×</button>
      </div>
      <div class="modal-content">${content}</div>
    `;

        overlay.appendChild(modal);

        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.onclick = () => {
            overlay.remove();
            if (onClose) onClose();
        };

        overlay.onclick = (e) => {
            if (e.target === overlay) {
                overlay.remove();
                if (onClose) onClose();
            }
        };

        return overlay;
    }
};

// Make components globally available
window.components = components;
