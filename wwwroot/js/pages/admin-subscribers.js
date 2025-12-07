/**
 * Admin Subscribers Logic
 */

let currentPage = 1;
let totalPages = 1;
let allSubscribers = [];
let filteredSubscribers = [];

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
    utils.showToast('Logged out successfully', 'success');
    setTimeout(() => {
      window.location.href = '/admin/login.html';
    }, 500);
  });

  // Setup search
  document.getElementById('search-subscribers').addEventListener('input', filterSubscribers);
  document.getElementById('filter-status').addEventListener('change', filterSubscribers);
  document.getElementById('filter-source').addEventListener('change', filterSubscribers);

  // Setup export
  document.getElementById('export-btn').addEventListener('click', exportSubscribers);

  // Load data
  await loadSubscribers();
  await loadStats();
});

/**
 * Load all subscribers
 */
async function loadSubscribers() {
  try {
    const response = await api.adminGetSubscribers();

    if (response.success && response.data) {
      allSubscribers = response.data;
      filteredSubscribers = [...allSubscribers];
      renderSubscribers();
      updateTotalCount();
    } else {
      showEmptyState();
    }
  } catch (error) {
    console.error('Error loading subscribers:', error);
    showEmptyState();
  }
}

/**
 * Load statistics
 */
async function loadStats() {
  try {
    const response = await api.adminGetSubscribers();

    if (response.success && response.data) {
      const subscribers = response.data;
      const now = new Date();
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

      const total = subscribers.length;
      const active = subscribers.filter(s => s.status === 'Active').length;
      const pending = subscribers.filter(s => s.status === 'Pending').length;
      const newThisMonth = subscribers.filter(s => new Date(s.createdAt) >= thirtyDaysAgo).length;

      document.getElementById('stat-total').textContent = total.toLocaleString();
      document.getElementById('stat-active').textContent = active.toLocaleString();
      document.getElementById('stat-pending').textContent = pending.toLocaleString();
      document.getElementById('stat-new').textContent = newThisMonth.toLocaleString();
    }
  } catch (error) {
    console.error('Error loading stats:', error);
  }
}

/**
 * Filter subscribers
 */
function filterSubscribers() {
  const searchTerm = document.getElementById('search-subscribers').value.toLowerCase();
  const statusFilter = document.getElementById('filter-status').value;
  const sourceFilter = document.getElementById('filter-source').value;

  filteredSubscribers = allSubscribers.filter(subscriber => {
    const matchesSearch = !searchTerm ||
      subscriber.email.toLowerCase().includes(searchTerm) ||
      (subscriber.firstName && subscriber.firstName.toLowerCase().includes(searchTerm)) ||
      (subscriber.lastName && subscriber.lastName.toLowerCase().includes(searchTerm));

    const matchesStatus = !statusFilter || subscriber.status === statusFilter;
    const matchesSource = !sourceFilter || subscriber.source === sourceFilter;

    return matchesSearch && matchesStatus && matchesSource;
  });

  currentPage = 1;
  renderSubscribers();
  updateTotalCount();
}

/**
 * Render subscribers table
 */
function renderSubscribers() {
  const tbody = document.getElementById('subscribers-tbody');
  const itemsPerPage = 20;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const pageSubscribers = filteredSubscribers.slice(startIndex, endIndex);

  if (pageSubscribers.length === 0) {
    showEmptyState();
    return;
  }

  tbody.innerHTML = pageSubscribers.map(subscriber => {
    const statusBadge = getStatusBadge(subscriber.status);
    const sourceName = formatSource(subscriber.source);
    const fullName = [subscriber.firstName, subscriber.lastName].filter(Boolean).join(' ') || '-';
    const date = new Date(subscriber.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    return `
      <tr>
        <td>
          <div style="display: flex; align-items: center; gap: var(--space-2);">
            <div style="width: 32px; height: 32px; border-radius: var(--radius-full); background: var(--gradient-primary); display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; font-size: var(--text-sm);">
              ${subscriber.email[0].toUpperCase()}
            </div>
            <div>
              <div style="font-weight: 600; color: var(--text-primary);">${subscriber.email}</div>
              ${subscriber.isConfirmed ? '<div style="font-size: var(--text-xs); color: var(--success);">✓ Verified</div>' : '<div style="font-size: var(--text-xs); color: var(--text-muted);">Not verified</div>'}
            </div>
          </div>
        </td>
        <td style="color: var(--text-secondary);">${fullName}</td>
        <td>
          <span class="badge badge-secondary" style="background: rgba(100, 116, 139, 0.2); color: var(--text-secondary);">
            ${sourceName}
          </span>
        </td>
        <td>${statusBadge}</td>
        <td style="color: var(--text-muted); font-size: var(--text-sm);">${date}</td>
        <td>
          <div class="action-buttons">
            <button class="btn btn-sm btn-secondary" onclick="viewSubscriber(${subscriber.id})" title="View Details">
              👁️
            </button>
            <button class="btn btn-sm btn-danger" onclick="deleteSubscriber(${subscriber.id})" title="Delete">
              🗑️
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  renderPagination();
  updatePaginationInfo();
}

/**
 * Get status badge HTML
 */
function getStatusBadge(status) {
  const badges = {
    'Active': '<span class="badge badge-success">Active</span>',
    'Pending': '<span class="badge badge-warning">Pending</span>',
    'Unsubscribed': '<span class="badge badge-secondary">Unsubscribed</span>'
  };
  return badges[status] || `<span class="badge badge-secondary">${status}</span>`;
}

/**
 * Format source name
 */
function formatSource(source) {
  const sources = {
    'homepage-hero': 'Homepage',
    'blog-post': 'Blog Post',
    'product-page': 'Product Page',
    'category-page': 'Category',
    'search-results': 'Search'
  };
  return sources[source] || source || 'Direct';
}

/**
 * Show empty state
 */
function showEmptyState() {
  const tbody = document.getElementById('subscribers-tbody');
  tbody.innerHTML = `
    <tr>
      <td colspan="6" style="text-align: center; padding: var(--space-12);">
        <div style="color: var(--text-muted);">
          <div style="font-size: 48px; margin-bottom: var(--space-4);">👥</div>
          <p style="font-size: var(--text-lg); margin-bottom: var(--space-2);">No Subscribers Found</p>
          <p style="font-size: var(--text-sm);">Subscribers will appear here once people sign up</p>
        </div>
      </td>
    </tr>
  `;
  document.getElementById('pagination-controls').innerHTML = '';
}

/**
 * Update total count
 */
function updateTotalCount() {
  const count = document.getElementById('total-count');
  count.textContent = `${filteredSubscribers.length} subscriber${filteredSubscribers.length !== 1 ? 's' : ''}`;
}

/**
 * Render pagination
 */
function renderPagination() {
  const itemsPerPage = 20;
  totalPages = Math.ceil(filteredSubscribers.length / itemsPerPage);
  const controls = document.getElementById('pagination-controls');

  if (totalPages <= 1) {
    controls.innerHTML = '';
    return;
  }

  let html = '';

  // Previous button
  html += `
    <button class="btn btn-sm btn-secondary" 
            onclick="changePage(${currentPage - 1})" 
            ${currentPage === 1 ? 'disabled' : ''}>
      ← Previous
    </button>
  `;

  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      html += `
        <button class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-secondary'}" 
                onclick="changePage(${i})">
          ${i}
        </button>
      `;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      html += '<span style="color: var(--text-muted); padding: 0 var(--space-2);">...</span>';
    }
  }

  // Next button
  html += `
    <button class="btn btn-sm btn-secondary" 
            onclick="changePage(${currentPage + 1})" 
            ${currentPage === totalPages ? 'disabled' : ''}>
      Next →
    </button>
  `;

  controls.innerHTML = html;
}

/**
 * Change page
 */
function changePage(page) {
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderSubscribers();
}

/**
 * Update pagination info
 */
function updatePaginationInfo() {
  const info = document.getElementById('pagination-info');
  const itemsPerPage = 20;
  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, filteredSubscribers.length);

  if (filteredSubscribers.length === 0) {
    info.textContent = 'Showing 0-0 of 0';
  } else {
    info.textContent = `Showing ${startIndex}-${endIndex} of ${filteredSubscribers.length}`;
  }
}

/**
 * View subscriber details
 */
function viewSubscriber(id) {
  const subscriber = allSubscribers.find(s => s.id === id);
  if (!subscriber) return;

  alert(`Subscriber Details:\n\nEmail: ${subscriber.email}\nName: ${[subscriber.firstName, subscriber.lastName].filter(Boolean).join(' ') || 'N/A'}\nStatus: ${subscriber.status}\nSource: ${formatSource(subscriber.source)}\nConfirmed: ${subscriber.isConfirmed ? 'Yes' : 'No'}\nSubscribed: ${new Date(subscriber.createdAt).toLocaleDateString()}`);
}

/**
 * Delete subscriber
 */
async function deleteSubscriber(id) {
  if (!confirm('Are you sure you want to delete this subscriber?')) return;

  try {
    const response = await api.adminDeleteSubscriber(id);

    if (response.success) {
      utils.showToast('Subscriber deleted successfully', 'success');
      await loadSubscribers();
      await loadStats();
    } else {
      utils.showToast('Failed to delete subscriber', 'error');
    }
  } catch (error) {
    console.error('Error deleting subscriber:', error);
    utils.showToast('Error deleting subscriber', 'error');
  }
}

/**
 * Export subscribers
 */
function exportSubscribers() {
  if (filteredSubscribers.length === 0) {
    utils.showToast('No subscribers to export', 'warning');
    return;
  }

  // Create CSV content
  const headers = ['Email', 'First Name', 'Last Name', 'Status', 'Source', 'Confirmed', 'Subscribed Date'];
  const rows = filteredSubscribers.map(s => [
    s.email,
    s.firstName || '',
    s.lastName || '',
    s.status,
    formatSource(s.source),
    s.isConfirmed ? 'Yes' : 'No',
    new Date(s.createdAt).toLocaleDateString()
  ]);

  let csv = headers.join(',') + '\n';
  csv += rows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

  // Download file
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `subscribers_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);

  utils.showToast('Subscribers exported successfully', 'success');
}

// Make functions globally available
window.changePage = changePage;
window.viewSubscriber = viewSubscriber;
window.deleteSubscriber = deleteSubscriber;
