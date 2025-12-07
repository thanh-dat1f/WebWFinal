/**
 * Blog Detail Page Logic
 */

let currentPost = null;

document.addEventListener('DOMContentLoaded', async () => {
    const slug = utils.getUrlParam('slug');

    if (!slug) {
        window.location.href = '/blog.html';
        return;
    }

    await loadBlogPost(slug);
    await loadRelatedPosts();
});

/**
 * Load blog post details
 */
async function loadBlogPost(slug) {
    try {
        const response = await api.getBlogPost(slug);

        if (!response.success) {
            utils.showToast('Article not found', 'error');
            setTimeout(() => window.location.href = '/blog.html', 2000);
            return;
        }

        currentPost = response.data;
        renderBlogPost(currentPost);

    } catch (error) {
        console.error('Error loading blog post:', error);
        utils.showToast('Failed to load article', 'error');
    }
}

/**
 * Render blog post
 */
function renderBlogPost(post) {
    // Breadcrumb
    document.getElementById('post-breadcrumb').textContent = post.title;

    // Page title
    document.title = `${post.title} - AffiliateHub Blog`;

    // Category badge
    if (post.category) {
        document.getElementById('post-category').innerHTML = `
      <span class="badge badge-primary" style="font-size: var(--text-base);">
        ${post.category.name}
      </span>
    `;
    }

    // Title
    document.getElementById('post-title').textContent = post.title;

    // Meta info
    const metaContainer = document.getElementById('post-meta');
    const publishedDate = utils.formatDate(post.publishedAt || post.createdAt);
    const readTime = post.readTimeMinutes || 5;
    const viewCount = post.viewCount || 0;

    metaContainer.innerHTML = `
    <span>📅 ${publishedDate}</span>
    <span>⏱️ ${readTime} ${window.i18n ? window.i18n.t('blog_detail_reading_time') : 'min read'}</span>
    <span>👁️ ${viewCount.toLocaleString()} ${window.i18n ? window.i18n.t('blog_detail_views') : 'views'}</span>
    ${post.author ? `<span>✍️ ${post.author.Name || post.authorName}</span>` : ''}
  `;

    // Featured image
    if (post.featuredImageUrl) {
        const imageContainer = document.getElementById('featured-image-container');
        const featuredImage = document.getElementById('featured-image');
        featuredImage.src = post.featuredImageUrl;
        featuredImage.alt = post.title;
        imageContainer.style.display = 'block';
    }

    // Content
    document.getElementById('article-content').innerHTML = post.content;

    // Author box
    const authorBox = document.getElementById('author-box');
    const authorName = post.author?.Name || post.authorName || 'Admin';
    const authorAvatar = post.author?.Avatar || '/images/default-avatar.png';
    const authorByText = window.i18n ? window.i18n.t('blog_author') : 'Written by';

    authorBox.innerHTML = `
    <img src="${authorAvatar}" alt="${authorName}" class="author-avatar">
    <div>
      <h4 style="margin-bottom: var(--space-2);">${authorByText} ${authorName}</h4>
      <p style="color: var(--text-muted); margin: 0;">
        Expert in digital marketing and affiliate business strategies
      </p>
    </div>
  `;

    // Share buttons
    setupShareButtons(post);
}

/**
 * Setup share buttons
 */
function setupShareButtons(post) {
    const container = document.getElementById('share-buttons');
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(post.title);

    const shareLinks = [
        {
            name: window.i18n ? window.i18n.t('blog_detail_share_twitter') : 'Twitter',
            icon: '🐦',
            url: `https://twitter.com/intent/tweet?text=${title}&url=${url}`
        },
        {
            name: window.i18n ? window.i18n.t('blog_detail_share_facebook') : 'Facebook',
            icon: '👍',
            url: `https://www.facebook.com/sharer/sharer.php?u=${url}`
        },
        {
            name: window.i18n ? window.i18n.t('blog_detail_share_linkedin') : 'LinkedIn',
            icon: '💼',
            url: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
        },
        {
            name: window.i18n ? window.i18n.t('blog_detail_share_copy') : 'Copy Link',
            icon: '🔗',
            url: '#',
            action: () => {
                utils.copyToClipboard(window.location.href);
            }
        }
    ];

    container.innerHTML = '';

    shareLinks.forEach(link => {
        const btn = document.createElement('a');
        btn.className = 'share-btn';
        btn.innerHTML = `${link.icon} ${link.name}`;

        if (link.action) {
            btn.href = '#';
            btn.onclick = (e) => {
                e.preventDefault();
                link.action();
            };
        } else {
            btn.href = link.url;
            btn.target = '_blank';
            btn.rel = 'noopener noreferrer';
        }

        container.appendChild(btn);
    });
}

/**
 * Load related posts
 */
async function loadRelatedPosts() {
    const container = document.getElementById('related-posts-grid');

    try {
        // Show loading
        container.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            container.appendChild(components.createSkeleton('card'));
        }

        // Fetch latest posts (as related)
        const response = await api.getLatestPosts(3);

        // Render
        container.innerHTML = '';

        if (response.success && response.data.length > 0) {
            // Filter out current post
            const relatedPosts = response.data.filter(p => p.slug !== currentPost?.slug);

            if (relatedPosts.length > 0) {
                relatedPosts.forEach((post, index) => {
                    const card = components.createBlogCard(post);
                    card.classList.add(`stagger-${Math.min(index + 1, 3)}`);
                    container.appendChild(card);
                });
            } else {
                document.getElementById('related-posts').style.display = 'none';
            }
        } else {
            document.getElementById('related-posts').style.display = 'none';
        }
    } catch (error) {
        console.error('Error loading related posts:', error);
        document.getElementById('related-posts').style.display = 'none';
    }
}
