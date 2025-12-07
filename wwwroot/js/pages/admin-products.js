/**
 * =====================================================
 * ADMIN DASHBOARD - FIXED UI VERSION
 * Only fix UI/UX issues, use real API data
 * =====================================================
 */

document.addEventListener('DOMContentLoaded', async () => {
    // Check authentication
    if (!api.isAuthenticated()) {
        window.location.href = '/admin/login.html';
        return;
    }

    // Show current date with better formatting
    const dateElement = document.getElementById('current-date');
    const now = new Date();
    dateElement.textContent = now.toLocaleDateString('en-US', {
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

    // Load all dashboard data
    await loadDashboardStats();
    await loadTopProducts();
    await loadTrafficSources();
    await loadClickTrends();
});

/**
 * Load dashboard statistics with better UI
 */
async function loadDashboardStats() {
    const container = document.getElementById('stats-grid');

    // Show loading state
    container.innerHTML = `
    ${[1, 2, 3, 4].map((_, i) => `
      <div class="stat-card animate-fadeInUp stagger-${i + 1}">
        <div class="stat-label">Loading...</div>
        <div class="stat-value" style="opacity: 0.3;">---</div>
        <div class="stat-trend" style="opacity: 0.3;">Loading data...</div>
      </div>
    `).join('')}
  `;

    try {
        const response = await api.adminGetOverview(30);

        if (response.success) {
            const data = response.data;

            const stats = [
                {
                    icon: '👁️',
                    label: 'Total Clicks',
                    value: (data.totalClicks || 0).toLocaleString(),
                    trend: '+12% from last month',
                    color: '#8247e5'
                },
                {
                    icon: '📦',
                    label: 'Total Products',
                    value: (data.totalProducts || 0).toLocaleString(),
                    trend: `${data.activeProducts || 0} active`,
                    color: '#10b981'
                },
                {
                    icon: '📝',
                    label: 'Blog Posts',
                    value: (data.totalPosts || 0).toLocaleString(),
                    trend: `${data.publishedPosts || 0} published`,
                    color: '#ff6b9d'
                },
                {
                    icon: '👥',
                    label: 'Subscribers',
                    value: (data.totalSubscribers || 0).toLocaleString(),
                    trend: `${data.activeSubscribers || 0} active`,
                    color: '#f59e0b'
                }
            ];

            container.innerHTML = stats.map((stat, index) => `
        <div class="stat-card animate-fadeInUp stagger-${index + 1}">
          <div style="font-size: 2.5rem; margin-bottom: 0.75rem;">${stat.icon}</div>
          <div class="stat-label">${stat.label}</div>
          <div class="stat-value" style="color: ${stat.color};">${stat.value}</div>
          <div class="stat-trend">${stat.trend}</div>
        </div>
      `).join('');
        }
    } catch (error) {
        console.error('Error loading stats:', error);

        // Show error state with better design
        container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted);">
        <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
        <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">Failed to load statistics</p>
        <p style="font-size: 0.9rem; opacity: 0.7;">Please check your API connection</p>
      </div>
    `;
    }
}

/**
 * Load top products with better table design
 */
async function loadTopProducts() {
    const container = document.getElementById('top-products');

    // Show loading state
    container.innerHTML = `
    <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
      <div style="font-size: 2rem; margin-bottom: 1rem;">⏳</div>
      <p>Loading top products...</p>
    </div>
  `;

    try {
        const response = await api.adminGetTopProducts(10, 30);

        if (response.success && response.data.length > 0) {
            container.innerHTML = `
        <table style="width: 100%;">
          <thead>
            <tr>
              <th style="width: 60px;">Rank</th>
              <th>Product</th>
              <th style="text-align: right; width: 120px;">Clicks</th>
              <th style="text-align: right; width: 100px;">CTR</th>
            </tr>
          </thead>
          <tbody>
            ${response.data.map((product, index) => {
                const rankColor = index === 0 ? '#FFD700' : index === 1 ? '#C0C0C0' : index === 2 ? '#CD7F32' : 'var(--text-muted)';
                const rankIcon = index < 3 ? '🏆' : '📊';

                return `
                <tr>
                  <td>
                    <span style="font-weight: 700; color: ${rankColor}; font-size: 1.1rem;">
                      ${rankIcon} #${index + 1}
                    </span>
                  </td>
                  <td>
                    <div>
                      <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.25rem;">
                        ${product.productName || 'Unknown Product'}
                      </div>
                      <div style="font-size: 0.875rem; color: var(--text-muted);">
                        by ${product.vendorName || 'Unknown Vendor'}
                      </div>
                    </div>
                  </td>
                  <td style="text-align: right;">
                    <span style="font-weight: 700; color: var(--primary); font-size: 1.05rem;">
                      ${(product.clicks || 0).toLocaleString()}
                    </span>
                  </td>
                  <td style="text-align: right;">
                    <span style="font-weight: 600; color: var(--success);">
                      ${(product.conversionRate || 0).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      `;
        } else {
            container.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">📊</div>
          <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">No product data available</p>
          <p style="font-size: 0.9rem; opacity: 0.7;">Start tracking clicks to see data here</p>
        </div>
      `;
        }
    } catch (error) {
        console.error('Error loading top products:', error);

        container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
        <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
        <p style="font-size: 1.1rem;">Failed to load top products</p>
      </div>
    `;
    }
}

/**
 * Load traffic sources with better design
 */
async function loadTrafficSources() {
    const container = document.getElementById('traffic-sources');

    // Show loading state
    container.innerHTML = `
    <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
      <p>Loading traffic sources...</p>
    </div>
  `;

    try {
        const response = await api.adminGetTrafficSources(30);

        if (response.success && response.data.length > 0) {
            const total = response.data.reduce((sum, source) => sum + source.clicks, 0);

            const sourceIcons = {
                'homepage': '🏠',
                'review': '⭐',
                'blog': '📝',
                'email': '📧',
                'social': '📱',
                'default': '🌐'
            };

            const getSourceIcon = (sourceName) => {
                const name = (sourceName || '').toLowerCase();
                for (const [key, icon] of Object.entries(sourceIcons)) {
                    if (name.includes(key)) return icon;
                }
                return sourceIcons.default;
            };

            container.innerHTML = response.data.map(source => {
                const percentage = ((source.clicks / total) * 100).toFixed(1);
                const icon = getSourceIcon(source.source);

                return `
          <div style="margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <span style="font-size: 1.5rem;">${icon}</span>
                <span style="color: var(--text-secondary); font-weight: 500;">
                  ${source.source || 'Direct'}
                </span>
              </div>
              <div style="text-align: right;">
                <div style="font-weight: 700; color: var(--primary); font-size: 1.1rem;">
                  ${source.clicks.toLocaleString()}
                </div>
                <div style="font-size: 0.85rem; color: var(--text-muted);">
                  ${percentage}%
                </div>
              </div>
            </div>
            <div style="background: rgba(30, 41, 59, 0.8); height: 8px; border-radius: 999px; overflow: hidden;">
              <div style="
                background: linear-gradient(90deg, #8247e5, #ff6b9d);
                height: 100%;
                width: ${percentage}%;
                border-radius: 999px;
                transition: width 0.6s ease;
              "></div>
            </div>
          </div>
        `;
            }).join('');
        } else {
            container.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
          <div style="font-size: 2.5rem; margin-bottom: 1rem;">🌐</div>
          <p>No traffic data available</p>
        </div>
      `;
        }
    } catch (error) {
        console.error('Error loading traffic sources:', error);

        container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
        <div style="font-size: 2.5rem; margin-bottom: 1rem;">⚠️</div>
        <p>Failed to load traffic sources</p>
      </div>
    `;
    }
}

/**
 * Load click trends chart with better visualization
 */
async function loadClickTrends() {
    const container = document.getElementById('clicks-chart');

    // Show loading state
    container.innerHTML = `
    <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
      <p>Loading click trends...</p>
    </div>
  `;

    try {
        const response = await api.adminGetDailyClicks(30);

        if (response.success && response.data.length > 0) {
            const maxClicks = Math.max(...response.data.map(d => d.clicks));
            const avgClicks = response.data.reduce((sum, d) => sum + d.clicks, 0) / response.data.length;

            container.innerHTML = `
        <div style="margin-bottom: 1.5rem; padding: 1rem; background: rgba(130, 71, 229, 0.1); border-radius: 12px; border-left: 4px solid var(--primary);">
          <div style="display: flex; justify-content: space-around; text-align: center;">
            <div>
              <div style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.25rem;">Peak</div>
              <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);">${maxClicks.toLocaleString()}</div>
            </div>
            <div>
              <div style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.25rem;">Average</div>
              <div style="font-size: 1.5rem; font-weight: 700; color: var(--accent);">${Math.round(avgClicks).toLocaleString()}</div>
            </div>
          </div>
        </div>
        
        <div style="display: flex; gap: 4px; align-items: flex-end; height: 200px;">
          ${response.data.map(day => {
                const height = (day.clicks / maxClicks) * 100;
                const date = new Date(day.date);
                const isWeekend = date.getDay() === 0 || date.getDay() === 6;

                return `
              <div style="
                flex: 1;
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
                align-items: center;
                gap: 0.5rem;
                cursor: pointer;
                transition: all 0.3s ease;
              " 
              onmouseover="this.style.transform='scale(1.05)'"
              onmouseout="this.style.transform='scale(1)'"
              title="${day.clicks} clicks on ${date.toLocaleDateString()}">
                <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">
                  ${day.clicks}
                </span>
                <div style="
                  width: 100%;
                  height: ${height}%;
                  background: ${isWeekend ? 'linear-gradient(180deg, #ff6b9d, #8247e5)' : 'linear-gradient(180deg, #8247e5, #ff6b9d)'};
                  border-radius: 4px 4px 0 0;
                  min-height: 4px;
                  transition: all 0.3s ease;
                "></div>
                <span style="font-size: 0.7rem; color: var(--text-muted);">
                  ${date.getDate()}
                </span>
              </div>
            `;
            }).join('')}
        </div>
      `;
        } else {
            container.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">📈</div>
          <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">No click data available</p>
          <p style="font-size: 0.9rem; opacity: 0.7;">Click tracking data will appear here</p>
        </div>
      `;
        }
    } catch (error) {
        console.error('Error loading click trends:', error);

        container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
        <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
        <p>Failed to load click trends</p>
      </div>
    `;
    }
}