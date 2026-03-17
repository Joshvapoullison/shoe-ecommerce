// ============================================================
// ShoeVerse Admin JS - js/admin.js
// ============================================================

const ADMIN_API = 'http://localhost:5000/api/admin';

// ─── Auth Helpers (reuse from api.js) ───────────────────────
function getToken() { return localStorage.getItem('sv_token'); }
function getUser()  { const u = localStorage.getItem('sv_user'); return u ? JSON.parse(u) : null; }
function adminLogout() {
    localStorage.removeItem('sv_token');
    localStorage.removeItem('sv_user');
    window.location.href = 'login.html';
}

// ─── Guard: Only admins can access this page ─────────────────
function guardAdmin() {
    const token = getToken();
    const user  = getUser();
    if (!token || !user || user.role !== 'admin') {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// ─── API Helpers ─────────────────────────────────────────────
async function adminGet(endpoint) {
    const res = await fetch(`${ADMIN_API}${endpoint}`, {
        headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return res.json();
}

async function adminPost(endpoint, data) {
    const res = await fetch(`${ADMIN_API}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
        body: JSON.stringify(data)
    });
    return res.json();
}

async function adminPut(endpoint, data) {
    const res = await fetch(`${ADMIN_API}${endpoint}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
        body: JSON.stringify(data)
    });
    return res.json();
}

async function adminDelete(endpoint) {
    const res = await fetch(`${ADMIN_API}${endpoint}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return res.json();
}

// ─── Toast ────────────────────────────────────────────────────
function showAdminToast(msg, type = 'success') {
    const existing = document.getElementById('admin-toast');
    if (existing) existing.remove();
    const colors = { success: '#10b981', error: '#ef4444', info: '#3b82f6' };
    const icons  = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
    const toast = document.createElement('div');
    toast.id = 'admin-toast';
    toast.innerHTML = `<div style="position:fixed;top:24px;right:24px;z-index:9999;background:${colors[type]};color:#fff;padding:14px 22px;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.25);display:flex;align-items:center;gap:10px;font-weight:500;font-size:14px;animation:fadeInRight .3s ease">
        <i class="fas ${icons[type]}"></i><span>${msg}</span></div>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}

// ─── Navigation ───────────────────────────────────────────────
function showSection(id) {
    document.querySelectorAll('.admin-section').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.toggle('active-nav', b.dataset.section === id);
    });
    // Load data for section
    if (id === 'section-overview') loadStats();
    if (id === 'section-users')    loadUsers();
    if (id === 'section-products') loadProducts();
    if (id === 'section-orders')   loadOrders();
}

// ─── OVERVIEW ────────────────────────────────────────────────
async function loadStats() {
    try {
        const data = await adminGet('/stats');
        if (data.success) {
            document.getElementById('stat-users').textContent    = data.stats.userCount;
            document.getElementById('stat-products').textContent = data.stats.productCount;
            document.getElementById('stat-orders').textContent   = data.stats.orderCount;
            document.getElementById('stat-revenue').textContent  = '$' + data.stats.revenue.toFixed(2);
        }
    } catch (e) {
        showAdminToast('Failed to load stats', 'error');
    }
}

// ─── USERS ────────────────────────────────────────────────────
async function loadUsers() {
    const tbody = document.getElementById('users-tbody');
    tbody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Loading...</td></tr>`;
    try {
        const data = await adminGet('/users');
        if (!data.success) return showAdminToast(data.message, 'error');
        if (data.users.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-gray-400">No users found</td></tr>`;
            return;
        }
        tbody.innerHTML = data.users.map(u => `
            <tr class="table-row border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold" style="background:${stringToColor(u.name)}">
                            ${u.name.charAt(0).toUpperCase()}
                        </div>
                        <span class="font-medium text-gray-800">${escHtml(u.name)}</span>
                    </div>
                </td>
                <td class="px-6 py-4 text-gray-600">${escHtml(u.email)}</td>
                <td class="px-6 py-4">
                    <span class="px-3 py-1 rounded-full text-xs font-semibold ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}">
                        ${u.role}
                    </span>
                </td>
                <td class="px-6 py-4 text-gray-500 text-sm">${new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                <td class="px-6 py-4">
                    ${u.role !== 'admin' ? `<button onclick="deleteUser('${u._id}','${escHtml(u.name)}')"
                        class="bg-red-100 text-red-600 hover:bg-red-600 hover:text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200">
                        <i class="fas fa-trash mr-1"></i>Delete</button>` : `<span class="text-gray-400 text-sm italic">Protected</span>`}
                </td>
            </tr>`).join('');
    } catch (e) {
        showAdminToast('Failed to load users', 'error');
    }
}

async function deleteUser(id, name) {
    if (!confirm(`Are you sure you want to delete user "${name}"? This cannot be undone.`)) return;
    const data = await adminDelete(`/users/${id}`);
    if (data.success) { showAdminToast(`User "${name}" deleted`); loadUsers(); }
    else showAdminToast(data.message, 'error');
}

// ─── PRODUCTS ─────────────────────────────────────────────────
let editingProductId = null;

async function loadProducts() {
    const tbody = document.getElementById('products-tbody');
    tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Loading...</td></tr>`;
    try {
        const data = await adminGet('/products');
        if (!data.success) return showAdminToast(data.message, 'error');
        if (data.products.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-400">No products found. Add one!</td></tr>`;
            return;
        }
        tbody.innerHTML = data.products.map(p => `
            <tr class="table-row border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td class="px-5 py-4">
                    <img src="${escHtml(p.image)}" alt="${escHtml(p.name)}" class="w-14 h-14 object-cover rounded-xl shadow-sm" onerror="this.src='https://via.placeholder.com/56x56?text=Shoe'">
                </td>
                <td class="px-5 py-4">
                    <div class="font-semibold text-gray-800">${escHtml(p.name)}</div>
                    <div class="text-xs text-gray-400 mt-0.5">${p.category} · ${p.gender}</div>
                </td>
                <td class="px-5 py-4">
                    <span class="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">${p.brand}</span>
                </td>
                <td class="px-5 py-4 font-semibold text-gray-800">$${p.price.toFixed(2)}</td>
                <td class="px-5 py-4">
                    <span class="px-2 py-1 rounded-full text-xs font-semibold ${p.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">
                        ${p.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                </td>
                <td class="px-5 py-4">
                    <div class="flex items-center gap-1">
                        <i class="fas fa-star text-yellow-400 text-xs"></i>
                        <span class="text-sm text-gray-600">${p.rating}</span>
                    </div>
                </td>
                <td class="px-5 py-4">
                    <div class="flex gap-2">
                        <button onclick="openProductModal('${p._id}')"
                            class="bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded-lg text-sm transition-all duration-200">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteProduct('${p._id}','${escHtml(p.name)}')"
                            class="bg-red-100 text-red-600 hover:bg-red-600 hover:text-white px-3 py-1.5 rounded-lg text-sm transition-all duration-200">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>`).join('');
    } catch (e) {
        showAdminToast('Failed to load products', 'error');
    }
}

async function openProductModal(productId = null) {
    editingProductId = productId;
    document.getElementById('modal-title').textContent = productId ? 'Edit Product' : 'Add New Product';
    document.getElementById('product-form').reset();

    if (productId) {
        const data = await adminGet(`/products`);
        const product = data.products?.find(p => p._id === productId);
        if (product) {
            document.getElementById('pf-name').value          = product.name;
            document.getElementById('pf-brand').value         = product.brand;
            document.getElementById('pf-price').value         = product.price;
            document.getElementById('pf-originalPrice').value = product.originalPrice || '';
            document.getElementById('pf-category').value      = product.category;
            document.getElementById('pf-gender').value        = product.gender;
            document.getElementById('pf-image').value         = product.image;
            document.getElementById('pf-description').value   = product.description;
            document.getElementById('pf-featured').checked    = product.featured;
            document.getElementById('pf-inStock').checked     = product.inStock;
        }
    }
    document.getElementById('product-modal').classList.remove('hidden');
}

function closeProductModal() {
    document.getElementById('product-modal').classList.add('hidden');
    editingProductId = null;
}

async function saveProduct() {
    const payload = {
        name:          document.getElementById('pf-name').value.trim(),
        brand:         document.getElementById('pf-brand').value,
        price:         parseFloat(document.getElementById('pf-price').value),
        originalPrice: parseFloat(document.getElementById('pf-originalPrice').value) || null,
        category:      document.getElementById('pf-category').value,
        gender:        document.getElementById('pf-gender').value,
        image:         document.getElementById('pf-image').value.trim(),
        description:   document.getElementById('pf-description').value.trim(),
        featured:      document.getElementById('pf-featured').checked,
        inStock:       document.getElementById('pf-inStock').checked,
    };

    if (!payload.name || !payload.brand || !payload.price || !payload.image) {
        showAdminToast('Please fill in all required fields', 'error'); return;
    }

    const btn = document.getElementById('save-product-btn');
    btn.disabled = true; btn.textContent = 'Saving...';

    try {
        const data = editingProductId
            ? await adminPut(`/products/${editingProductId}`, payload)
            : await adminPost('/products', payload);

        if (data.success) {
            showAdminToast(editingProductId ? 'Product updated!' : 'Product added!');
            closeProductModal();
            loadProducts();
        } else {
            showAdminToast(data.message, 'error');
        }
    } catch (e) {
        showAdminToast('Failed to save product', 'error');
    } finally {
        btn.disabled = false; btn.textContent = 'Save Product';
    }
}

async function deleteProduct(id, name) {
    if (!confirm(`Delete product "${name}"? This cannot be undone.`)) return;
    const data = await adminDelete(`/products/${id}`);
    if (data.success) { showAdminToast(`"${name}" deleted`); loadProducts(); }
    else showAdminToast(data.message, 'error');
}

// ─── ORDERS ───────────────────────────────────────────────────
const statusColors = {
    pending:    'bg-yellow-100 text-yellow-700',
    processing: 'bg-blue-100 text-blue-700',
    shipped:    'bg-indigo-100 text-indigo-700',
    delivered:  'bg-green-100 text-green-700',
    cancelled:  'bg-red-100 text-red-700'
};

async function loadOrders() {
    const tbody = document.getElementById('orders-tbody');
    tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Loading...</td></tr>`;
    try {
        const data = await adminGet('/orders');
        if (!data.success) return showAdminToast(data.message, 'error');
        if (data.orders.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-400">No orders yet</td></tr>`;
            return;
        }
        tbody.innerHTML = data.orders.map(o => `
            <tr class="table-row border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td class="px-5 py-4 font-mono text-xs text-gray-500">#${o._id.slice(-8).toUpperCase()}</td>
                <td class="px-5 py-4">
                    <div class="font-medium text-gray-800">${o.user ? escHtml(o.user.name) : 'Deleted User'}</div>
                    <div class="text-xs text-gray-400">${o.user ? escHtml(o.user.email) : ''}</div>
                </td>
                <td class="px-5 py-4 text-gray-600">${o.items.length} item${o.items.length !== 1 ? 's' : ''}</td>
                <td class="px-5 py-4 font-semibold text-gray-800">$${o.total.toFixed(2)}</td>
                <td class="px-5 py-4">
                    <span class="px-3 py-1 rounded-full text-xs font-semibold ${statusColors[o.status] || 'bg-gray-100 text-gray-700'}">
                        ${o.status.charAt(0).toUpperCase() + o.status.slice(1)}
                    </span>
                </td>
                <td class="px-5 py-4 text-gray-500 text-sm">${new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
                <td class="px-5 py-4">
                    <select onchange="updateOrderStatus('${o._id}', this.value)"
                        class="text-sm border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-300">
                        ${['pending','processing','shipped','delivered','cancelled'].map(s =>
                            `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s.charAt(0).toUpperCase() + s.slice(1)}</option>`
                        ).join('')}
                    </select>
                </td>
            </tr>`).join('');
    } catch (e) {
        showAdminToast('Failed to load orders', 'error');
    }
}

async function updateOrderStatus(id, status) {
    const data = await adminPut(`/orders/${id}/status`, { status });
    if (data.success) showAdminToast(`Order status → ${status}`);
    else showAdminToast(data.message, 'error');
}

// ─── Helpers ─────────────────────────────────────────────────
function escHtml(str) {
    if (str == null) return '';
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function stringToColor(str) {
    const palette = ['#6366f1','#8b5cf6','#ec4899','#14b8a6','#f59e0b','#3b82f6','#ef4444'];
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
    return palette[Math.abs(hash) % palette.length];
}
