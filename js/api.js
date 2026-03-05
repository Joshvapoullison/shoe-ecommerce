// ============================================================
// ShoeVerse API Utility - js/api.js
// ============================================================

const API_BASE = 'http://localhost:5000/api';

// ---- Token / Auth Helpers ----
function getToken() {
  return localStorage.getItem('sv_token');
}

function setToken(token) {
  localStorage.setItem('sv_token', token);
}

function removeToken() {
  localStorage.removeItem('sv_token');
}

function getUser() {
  const u = localStorage.getItem('sv_user');
  return u ? JSON.parse(u) : null;
}

function setUser(user) {
  localStorage.setItem('sv_user', JSON.stringify(user));
}

function removeUser() {
  localStorage.removeItem('sv_user');
}

function isLoggedIn() {
  return !!getToken();
}

function logout() {
  removeToken();
  removeUser();
  window.location.href = 'index.html';
}

// ---- HTTP Helpers ----
async function apiGet(endpoint) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Authorization': `Bearer ${getToken()}` }
  });
  return res.json();
}

async function apiPost(endpoint, data, auth = false) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) headers['Authorization'] = `Bearer ${getToken()}`;
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(data)
  });
  return res.json();
}

async function apiPut(endpoint, data) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
}

// ---- Cart Helpers ----
function getCart() {
  const c = localStorage.getItem('sv_cart');
  return c ? JSON.parse(c) : [];
}

function saveCart(cart) {
  localStorage.setItem('sv_cart', JSON.stringify(cart));
}

function addToCart(product, size, quantity = 1) {
  const cart = getCart();
  const idx = cart.findIndex(i => i.productId === product._id && i.size === size);
  if (idx > -1) {
    cart[idx].quantity += quantity;
  } else {
    cart.push({
      productId: product._id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      size,
      quantity
    });
  }
  saveCart(cart);
  updateCartBadge();
}

function removeFromCart(productId, size) {
  const cart = getCart().filter(i => !(i.productId === productId && i.size === size));
  saveCart(cart);
  updateCartBadge();
}

function clearCart() {
  localStorage.removeItem('sv_cart');
  updateCartBadge();
}

function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.quantity, 0);
}

function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.quantity, 0);
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-count-badge');
  const count = getCartCount();
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ---- Star Rating ----
function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) html += '<i class="fas fa-star text-yellow-400"></i>';
    else if (rating >= i - 0.5) html += '<i class="fas fa-star-half-alt text-yellow-400"></i>';
    else html += '<i class="far fa-star text-yellow-400"></i>';
  }
  return html;
}

// ---- Toast Notifications ----
function showToast(message, type = 'success') {
  const existing = document.getElementById('sv-toast');
  if (existing) existing.remove();

  const color = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
  const icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle';

  const toast = document.createElement('div');
  toast.id = 'sv-toast';
  toast.innerHTML = `
    <div class="fixed top-20 right-4 z-50 flex items-center gap-3 ${color} text-white px-6 py-4 rounded-xl shadow-2xl transform translate-x-0 transition-all duration-300" id="sv-toast-inner">
      <i class="fas ${icon} text-xl"></i>
      <span class="font-medium">${message}</span>
    </div>`;
  document.body.appendChild(toast);
  setTimeout(() => { if (toast.parentNode) toast.remove(); }, 3500);
}

// ---- Require auth (redirect if not logged in) ----
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}
