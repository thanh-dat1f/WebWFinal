/**
 * Admin Dashboard Logic
 */

document.addEventListener('DOMContentLoaded', async () => {
  // Check authentication
  if (!api.isAuthenticated()) {
    window.location.href = '/admin/login.html';
    return;
  }

  // Show current date
  const dateElement = document.getElementById('current-date');
  dateElement.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Setup logout
  document.getElementById('logout-btn').addEventListener('click', (e) => {
    e.preventDefault();
    api.logout();
    utils.showToast('Logged out successfully', 'success');
    setTimeout(() => {
      window.location.href = '/admin/login.html';
    }, 500);
  });

  // Load dashboard data
  await loadDashboardStats();
  await loadTopProducts();
  await loadTrafficSources();
  await loadClickTrends();
});

/**
 * Load dashboard statistics
 */
async function loadDashboardStats() {
  const container = document.getElementById('stats-grid');

  try {
    const response = await api.adminGetOverview(30);

    if (response.success) {
      const data = response.data;
      const i18n = window.i18n;

      const stats = [
        {
          icon: '👁️',
          label: i18n ? i18n.t('admin_total_clicks') : 'Total Clicks',
          value: data.totalClicks?.toLocaleString() || '0',
          trend: `${data.clicksToday || 0} today`,
          color: 'var(--primary)'
        },
        {
          icon: '📦',
          label: i18n ? i18n.t('admin_total_products') : 'Total Products',
          value: data.totalProducts?.toLocaleString() || '0',
          trend: `${data.activeProducts || 0} active`,
          color: 'var(--success)'
        },
        {
          icon: '📝',
          label: i18n ? i18n.t('admin_total_posts') : 'Blog Posts',
          value: data.totalPosts?.toLocaleString() || '0',
          trend: `${data.publishedPosts || 0} published`,
          color: 'var(--accent)'
        },
        {
          icon: '👥',
          label: i18n ? i18n.t('admin_total_subscribers') : 'Subscribers',
          value: data.totalSubscribers?.toLocaleString() || '0',
          trend: `${data.activeSubscribers || 0} active`,
          color: 'var(--warning)'
        }
      ];

      container.innerHTML = '';

      stats.forEach((stat, index) => {
        const card = document.createElement('div');
        card.className = 'stat-card animate-fadeInUp stagger-' + (index + 1);
        card.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: start;">
            <span style="font-size: var(--text-3xl);">${stat.icon}</span>
            <span class="badge badge-primary" style="font-size: var(--text-xs);">30d</span>
          </div>
          <div class="stat-value" style="color: ${stat.color};">${stat.value}</div>
          <div class="stat-label">${stat.label}</div>
          <div class="stat-trend" style="color: var(--text-muted);">${stat.trend}</div>
        `;
        container.appendChild(card);
      });
    } else {
      // Display default stats with zeros
      const i18n = window.i18n;
      const defaultStats = [
        { icon: '👁️', label: i18n ? i18n.t('admin_total_clicks') : 'Total Clicks', value: '0', trend: '0 today', color: 'var(--primary)' },
        { icon: '📦', label: i18n ? i18n.t('admin_total_products') : 'Total Products', value: '0', trend: '0 active', color: 'var(--success)' },
        { icon: '📝', label: i18n ? i18n.t('admin_total_posts') : 'Blog Posts', value: '0', trend: '0 published', color: 'var(--accent)' },
        { icon: '👥', label: i18n ? i18n.t('admin_total_subscribers') : 'Subscribers', value: '0', trend: '0 active', color: 'var(--warning)' }
      ];
      
      container.innerHTML = '';
      defaultStats.forEach((stat, index) => {
        const card = document.createElement('div');
        card.className = 'stat-card animate-fadeInUp stagger-' + (index + 1);
        card.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: start;">
            <span style="font-size: var(--text-3xl);">${stat.icon}</span>
            <span class="badge badge-primary" style="font-size: var(--text-xs);">30d</span>
          </div>
          <div class="stat-value" style="color: ${stat.color};">${stat.value}</div>
          <div class="stat-label">${stat.label}</div>
          <div class="stat-trend" style="color: var(--text-muted);">${stat.trend}</div>
        `;
        container.appendChild(card);
      });
    }
  } catch (error) {
    console.error('Error loading stats:', error);
    // Display default stats on error
    const i18n = window.i18n;
    const defaultStats = [
      { icon: '👁️', label: i18n ? i18n.t('admin_total_clicks') : 'Total Clicks', value: '0', trend: '0 today', color: 'var(--primary)' },
      { icon: '📦', label: i18n ? i18n.t('admin_total_products') : 'Total Products', value: '0', trend: '0 active', color: 'var(--success)' },
      { icon: '📝', label: i18n ? i18n.t('admin_total_posts') : 'Blog Posts', value: '0', trend: '0 published', color: 'var(--accent)' },
      { icon: '👥', label: i18n ? i18n.t('admin_total_subscribers') : 'Subscribers', value: '0', trend: '0 active', color: 'var(--warning)' }
    ];
    
    container.innerHTML = '';
    defaultStats.forEach((stat, index) => {
      const card = document.createElement('div');
      card.className = 'stat-card animate-fadeInUp stagger-' + (index + 1);
      card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: start;">
          <span style="font-size: var(--text-3xl);">${stat.icon}</span>
          <span class="badge badge-secondary" style="font-size: var(--text-xs);">No data</span>
        </div>
        <div class="stat-value" style="color: ${stat.color};">${stat.value}</div>
        <div class="stat-label">${stat.label}</div>
        <div class="stat-trend" style="color: var(--text-muted);">${stat.trend}</div>
      `;
      container.appendChild(card);
    });
  }
}

/**
 * Load top products
 */
async function loadTopProducts() {
  const container = document.getElementById('top-products');

  try {
    const response = await api.adminGetTopProducts(10, 30);

    if (response.success && response.data.length > 0) {
      container.innerHTML = `
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="border-bottom: 1px solid var(--glass-border);">
              <th style="text-align: left; padding: var(--space-3); color: var(--text-muted); font-weight: 600;">Rank</th>
              <th style="text-align: left; padding: var(--space-3); color: var(--text-muted); font-weight: 600;">Product</th>
              <th style="text-align: right; padding: var(--space-3); color: var(--text-muted); font-weight: 600;">Clicks</th>
              <th style="text-align: right; padding: var(--space-3); color: var(--text-muted); font-weight: 600;">CTR</th>
            </tr>
          </thead>
          <tbody>
            ${response.data.map((product, index) => `
              <tr style="border-bottom: 1px solid var(--glass-border);">
                <td style="padding: var(--space-4);">
                  <span style="font-weight: 700; color: ${index < 3 ? 'var(--warning)' : 'var(--text-muted)'};">#${index + 1}</span>
                </td>
                <td style="padding: var(--space-4);">
                  <div>
                    <div style="font-weight: 600; color: var(--text-primary);">${product.productName || 'Unknown'}</div>
                    <div style="font-size: var(--text-sm); color: var(--text-muted);">by ${product.vendorName || 'Unknown Vendor'}</div>
                  </div>
                </td>
                <td style="text-align: right; padding: var(--space-4); font-weight: 600; color: var(--primary);">
                  ${(product.clicks || 0).toLocaleString()}
                </td>
                <td style="text-align: right; padding: var(--space-4); color: var(--text-secondary);">
                  ${(product.conversionRate || 0).toFixed(1)}%
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else {
      container.innerHTML = `
        <div style="text-align: center; padding: var(--space-12); color: var(--text-muted);">
          <div style="font-size: 48px; margin-bottom: var(--space-4);">📦</div>
          <p style="font-size: var(--text-lg); margin-bottom: var(--space-2);">No Products Yet</p>
          <p style="font-size: var(--text-sm);">Add your first product to see performance data</p>
          <a href="/admin/products.html" class="btn btn-primary" style="display: inline-block; margin-top: var(--space-4); padding: var(--space-3) var(--space-6); background: var(--gradient-primary); color: white; text-decoration: none; border-radius: var(--radius-lg);">Add Product</a>
        </div>
      `;
    }
  } catch (error) {
    console.error('Error loading top products:', error);
    container.innerHTML = `
      <div style="text-align: center; padding: var(--space-12); color: var(--text-muted);">
        <div style="font-size: 48px; margin-bottom: var(--space-4);">📦</div>
        <p style="font-size: var(--text-lg); margin-bottom: var(--space-2);">No Products Yet</p>
        <p style="font-size: var(--text-sm);">Add your first product to see performance data</p>
        <a href="/admin/products.html" class="btn btn-primary" style="display: inline-block; margin-top: var(--space-4); padding: var(--space-3) var(--space-6); background: var(--gradient-primary); color: white; text-decoration: none; border-radius: var(--radius-lg);">Add Product</a>
      </div>
    `;
  }
}

/**
 * Load traffic sources
 */
async function loadTrafficSources() {
  const container = document.getElementById('traffic-sources');

  try {
    const response = await api.adminGetTrafficSources(30);

    if (response.success && response.data.length > 0) {
      const total = response.data.reduce((sum, source) => sum + source.clicks, 0);
      
      // Define colors for different sources
      const sourceColors = {
        'homepage-hero': { gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', icon: '🏠' },
        'blog-post': { gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', icon: '📝' },
        'product-page': { gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', icon: '📦' },
        'category-page': { gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', icon: '📂' },
        'direct': { gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', icon: '🔗' },
      };

      container.innerHTML = `
        <div style="padding: var(--space-4);">
          ${response.data.map((source, index) => {
            const percentage = ((source.clicks / total) * 100).toFixed(1);
            const sourceKey = source.source?.toLowerCase() || 'direct';
            const sourceInfo = sourceColors[sourceKey] || sourceColors['direct'];
            
            return `
              <div class="traffic-source-item" style="margin-bottom: var(--space-5); padding: var(--space-3); border-radius: var(--radius-lg); background: var(--bg-tertiary); transition: all 0.3s ease; cursor: pointer;">
                <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-3);">
                  <div style="width: 40px; height: 40px; border-radius: var(--radius-lg); background: ${sourceInfo.gradient}; display: flex; align-items: center; justify-content: center; font-size: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.2);">
                    ${sourceInfo.icon}
                  </div>
                  <div style="flex: 1;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-1);">
                      <span style="font-weight: 600; color: var(--text-primary); font-size: var(--text-base);">
                        ${source.source || 'Direct'}
                      </span>
                      <span style="font-weight: 700; color: var(--text-primary); font-size: var(--text-lg);">
                        ${source.clicks.toLocaleString()}
                      </span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                      <span style="font-size: var(--text-xs); color: var(--text-muted);">
                        ${percentage}% of total traffic
                      </span>
                      <span style="font-size: var(--text-xs); color: var(--success); font-weight: 600;">
                        ${index === 0 ? '🔥 Top Source' : `#${index + 1}`}
                      </span>
                    </div>
                  </div>
                </div>
                
                <!-- Progress Bar -->
                <div style="background: var(--bg-secondary); height: 8px; border-radius: var(--radius-full); overflow: hidden; position: relative;">
                  <div class="progress-bar" style="background: ${sourceInfo.gradient}; height: 100%; width: 0%; border-radius: var(--radius-full); transition: width 1s ease-out; box-shadow: 0 0 10px rgba(102, 126, 234, 0.5);" data-width="${percentage}"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <style>
          .traffic-source-item:hover {
            background: var(--bg-secondary);
            transform: translateX(4px);
          }
        </style>

        <script>
          // Animate progress bars
          setTimeout(() => {
            document.querySelectorAll('.progress-bar').forEach(bar => {
              bar.style.width = bar.getAttribute('data-width') + '%';
            });
          }, 100);
        </script>
      `;
    } else {
      container.innerHTML = `
        <div style="text-align: center; padding: var(--space-8); color: var(--text-muted);">
          <div style="font-size: 48px; margin-bottom: var(--space-3);">🌐</div>
          <p style="font-size: var(--text-base); font-weight: 600; margin-bottom: var(--space-2);">No Traffic Data</p>
          <p style="font-size: var(--text-sm);">Traffic sources will appear here once visitors start arriving</p>
        </div>
      `;
    }
  } catch (error) {
    console.error('Error loading traffic sources:', error);
    container.innerHTML = `
      <div style="text-align: center; padding: var(--space-8); color: var(--text-muted);">
        <div style="font-size: 48px; margin-bottom: var(--space-3);">🌐</div>
        <p style="font-size: var(--text-base); font-weight: 600; margin-bottom: var(--space-2);">No Traffic Data</p>
        <p style="font-size: var(--text-sm);">Traffic sources will appear here once visitors start arriving</p>
      </div>
    `;
  }
}

/**
 * Load click trends chart
 */
async function loadClickTrends() {
  const container = document.getElementById('clicks-chart');

  try {
    const response = await api.adminGetDailyClicks(30);

    if (response.success && response.data.length > 0) {
      const maxClicks = Math.max(...response.data.map(d => d.clicks));
      const avgClicks = Math.round(response.data.reduce((sum, d) => sum + d.clicks, 0) / response.data.length);

      // Create gradient colors for bars
      const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      ];

      container.innerHTML = `
        <div style="padding: var(--space-4);">
          <!-- Summary Stats -->
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); margin-bottom: var(--space-6);">
            <div style="text-align: center;">
              <div style="font-size: var(--text-xs); color: var(--text-muted); margin-bottom: var(--space-1);">Total Clicks</div>
              <div style="font-size: var(--text-2xl); font-weight: 700; color: var(--primary);">
                ${response.data.reduce((sum, d) => sum + d.clicks, 0).toLocaleString()}
              </div>
            </div>
            <div style="text-align: center;">
              <div style="font-size: var(--text-xs); color: var(--text-muted); margin-bottom: var(--space-1);">Average Daily</div>
              <div style="font-size: var(--text-2xl); font-weight: 700; color: var(--success);">
                ${avgClicks.toLocaleString()}
              </div>
            </div>
            <div style="text-align: center;">
              <div style="font-size: var(--text-xs); color: var(--text-muted); margin-bottom: var(--space-1);">Peak Day</div>
              <div style="font-size: var(--text-2xl); font-weight: 700; color: var(--accent);">
                ${maxClicks.toLocaleString()}
              </div>
            </div>
          </div>

          <!-- Chart -->
          <div style="display: flex; gap: 4px; align-items: flex-end; height: 200px; padding: var(--space-4) 0;">
            ${response.data.map((day, index) => {
              const height = Math.max((day.clicks / maxClicks) * 100, 2);
              const colorIndex = index % colors.length;
              const date = new Date(day.date);
              const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
              const dayNum = date.getDate();
              
              return `
                <div class="chart-bar" style="flex: 1; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: var(--space-1); position: relative; cursor: pointer;">
                  <div class="chart-tooltip" style="position: absolute; bottom: calc(100% + 10px); background: var(--bg-primary); padding: var(--space-2) var(--space-3); border-radius: var(--radius-lg); box-shadow: var(--shadow-xl); border: 1px solid var(--glass-border); opacity: 0; pointer-events: none; transition: opacity 0.2s; white-space: nowrap; z-index: 10;">
                    <div style="font-size: var(--text-xs); color: var(--text-muted);">${dayName}, ${date.toLocaleDateString()}</div>
                    <div style="font-size: var(--text-sm); font-weight: 700; color: var(--text-primary);">${day.clicks} clicks</div>
                  </div>
                  <div class="bar-value" style="font-size: var(--text-xs); color: var(--text-primary); font-weight: 600; opacity: 0; transition: opacity 0.2s;">
                    ${day.clicks}
                  </div>
                  <div class="bar-column" style="width: 100%; height: ${height}%; background: ${colors[colorIndex]}; border-radius: 4px 4px 0 0; min-height: 2px; transition: all 0.3s ease; box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);"></div>
                  <div style="font-size: 10px; color: var(--text-muted); margin-top: var(--space-1); text-align: center; line-height: 1.2;">
                    <div style="font-weight: 600;">${dayNum}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <style>
          .chart-bar:hover .chart-tooltip {
            opacity: 1;
          }
          .chart-bar:hover .bar-value {
            opacity: 1;
          }
          .chart-bar:hover .bar-column {
            transform: translateY(-4px);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.5);
          }
        </style>
      `;
    } else {
      container.innerHTML = `
        <div style="text-align: center; padding: var(--space-12); color: var(--text-muted);">
          <div style="font-size: 48px; margin-bottom: var(--space-4);">📈</div>
          <p style="font-size: var(--text-lg); margin-bottom: var(--space-2); font-weight: 600;">No Click Data</p>
          <p style="font-size: var(--text-sm);">Clicks will appear here once users start interacting with your products</p>
        </div>
      `;
    }
  } catch (error) {
    console.error('Error loading click trends:', error);
    container.innerHTML = `
      <div style="text-align: center; padding: var(--space-12); color: var(--text-muted);">
        <div style="font-size: 48px; margin-bottom: var(--space-4);">📈</div>
        <p style="font-size: var(--text-lg); margin-bottom: var(--space-2); font-weight: 600;">No Click Data</p>
        <p style="font-size: var(--text-sm);">Clicks will appear here once users start interacting with your products</p>
      </div>
    `;
  }
}
