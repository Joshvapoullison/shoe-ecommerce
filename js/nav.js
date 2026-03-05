// ============================================================
// ShoeVerse Dynamic Navigation - js/nav.js
// ============================================================

function initNav() {
  updateCartBadge();

  const userArea = document.getElementById('nav-user-area');
  if (!userArea) return;

  if (isLoggedIn()) {
    const user = getUser();
    const name = user ? user.name.split(' ')[0] : 'Account';
    userArea.innerHTML = `
      <div class="relative group">
        <button class="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium">
          <div class="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center text-white text-sm font-bold">
            ${name.charAt(0).toUpperCase()}
          </div>
          <span class="hidden md:inline text-sm">${name}</span>
          <i class="fas fa-chevron-down text-xs ml-1"></i>
        </button>
        <div class="absolute right-0 hidden group-hover:block bg-white shadow-xl rounded-xl mt-2 w-48 py-2 z-50 border border-gray-100">
          <div class="px-4 py-2 border-b border-gray-100">
            <p class="text-sm font-semibold text-gray-900">${user ? user.name : 'User'}</p>
            <p class="text-xs text-gray-500 truncate">${user ? user.email : ''}</p>
          </div>
          <a href="dashboard.html" class="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
            <i class="fas fa-th-large w-4 text-gray-400"></i> Dashboard
          </a>
          <a href="profile.html" class="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
            <i class="fas fa-user w-4 text-gray-400"></i> My Profile
          </a>
          <a href="cart.html" class="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
            <i class="fas fa-shopping-bag w-4 text-gray-400"></i> My Cart
          </a>
          <div class="border-t border-gray-100 mt-1 pt-1">
            <button onclick="logout()" class="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
              <i class="fas fa-sign-out-alt w-4"></i> Logout
            </button>
          </div>
        </div>
      </div>`;
  } else {
    userArea.innerHTML = `
      <a href="login.html" class="flex items-center gap-2 text-gray-700 hover:text-gray-900">
        <i class="fas fa-user text-xl"></i>
        <span class="hidden md:inline text-sm font-medium">Login</span>
      </a>`;
  }
}

// Auto-init on DOM ready
document.addEventListener('DOMContentLoaded', initNav);
