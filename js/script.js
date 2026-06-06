// Product Data
const products = [
  {
    id: 1,
    title: "MacBook Pro 16\"",
    category: "laptop",
    categoryLabel: "Ноутбуки",
    price: 99999,
    image: "https://placehold.co/400x300/1e1e2d/6366f1/png?text=MacBook+Pro+16"
  },
  {
    id: 2,
    title: "iPhone 15 Pro Max",
    category: "phone",
    categoryLabel: "Смартфони",
    price: 54999,
    image: "https://placehold.co/400x300/1e1e2d/6366f1/png?text=iPhone+15+Pro"
  },
  {
    id: 3,
    title: "AirPods Pro 2",
    category: "accessory",
    categoryLabel: "Аксесуари",
    price: 11499,
    image: "https://placehold.co/400x300/1e1e2d/6366f1/png?text=AirPods+Pro"
  },
  {
    id: 4,
    title: "Dell XPS 15",
    category: "laptop",
    categoryLabel: "Ноутбуки",
    price: 75000,
    image: "https://placehold.co/400x300/1e1e2d/6366f1/png?text=Dell+XPS+15"
  },
  {
    id: 5,
    title: "Samsung Galaxy S24 Ultra",
    category: "phone",
    categoryLabel: "Смартфони",
    price: 57999,
    image: "https://placehold.co/400x300/1e1e2d/6366f1/png?text=Galaxy+S24+Ultra"
  },
  {
    id: 6,
    title: "Apple Watch Series 9",
    category: "accessory",
    categoryLabel: "Аксесуари",
    price: 18999,
    image: "https://placehold.co/400x300/1e1e2d/6366f1/png?text=Apple+Watch+9"
  }
];

// State management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartCountElements = document.querySelectorAll('#cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const summaryItems = document.getElementById('summary-items');
const summaryTotal = document.getElementById('summary-total');
const notification = document.getElementById('notification');
const checkoutBtn = document.getElementById('checkout-btn');

// Initialize
function init() {
  updateCartCount();
  
  if (productsGrid) {
    renderProducts(products);
    setupFilters();
  }
  
  if (cartItemsContainer) {
    renderCart();
    if(checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if(cart.length > 0) {
          alert('Дякуємо за замовлення! Це демонстраційний проєкт.');
          cart = [];
          saveCart();
          renderCart();
        } else {
          alert('Ваш кошик порожній!');
        }
      });
    }
  }
}

// Render Products (Catalog Page)
function renderProducts(items) {
  productsGrid.innerHTML = '';
  
  items.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
      <div class="product-category">${product.categoryLabel}</div>
      <h3 class="product-title">${product.title}</h3>
      <div class="product-footer">
        <span class="product-price">${product.price.toLocaleString('uk-UA')} ₴</span>
        <button class="btn add-to-cart-btn" data-id="${product.id}" title="Додати до кошика">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
    `;
    productsGrid.appendChild(card);
  });

  // Add event listeners to new buttons
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.getAttribute('data-id'));
      addToCart(id);
    });
  });
}

// Setup Filters
function setupFilters() {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Remove active class from all
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked
      e.target.classList.add('active');
      
      const filter = e.target.getAttribute('data-filter');
      
      if (filter === 'all') {
        renderProducts(products);
      } else {
        const filtered = products.filter(p => p.category === filter);
        renderProducts(filtered);
      }
    });
  });
}

// Add to Cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    showNotification();
  }
}

// Remove from Cart
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

// Save Cart to LocalStorage and Update UI
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

// Update Cart Count Badge
function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountElements.forEach(el => {
    el.textContent = totalItems;
    // Highlight animation
    el.style.transform = 'scale(1.3)';
    setTimeout(() => el.style.transform = 'scale(1)', 200);
  });
}

// Render Cart (Cart Page)
function renderCart() {
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 1rem; opacity: 0.5;">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <h3>Ваш кошик порожній</h3>
        <p style="margin-top: 0.5rem;"><a href="index.html" style="color: var(--primary-color); text-decoration: none;">Повернутися до каталогу</a></p>
      </div>
    `;
    summaryItems.textContent = '0 шт.';
    summaryTotal.textContent = '0 ₴';
    return;
  }

  cartItemsContainer.innerHTML = '';
  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach(item => {
    totalItems += item.quantity;
    totalPrice += item.price * item.quantity;

    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div class="cart-item-info">
        <img src="${item.image}" alt="${item.title}" class="cart-item-image">
        <div>
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-price">${item.price.toLocaleString('uk-UA')} ₴ x ${item.quantity}</div>
        </div>
      </div>
      <div class="cart-item-actions">
        <div style="font-weight: 600;">${(item.price * item.quantity).toLocaleString('uk-UA')} ₴</div>
        <button class="remove-btn" data-id="${item.id}" title="Видалити">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    `;
    cartItemsContainer.appendChild(cartItem);
  });

  // Add event listeners to remove buttons
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.getAttribute('data-id'));
      removeFromCart(id);
    });
  });

  summaryItems.textContent = `${totalItems} шт.`;
  summaryTotal.textContent = `${totalPrice.toLocaleString('uk-UA')} ₴`;
}

// Notification system
function showNotification() {
  notification.classList.add('show');
  setTimeout(() => {
    notification.classList.remove('show');
  }, 3000);
}

// Run init
document.addEventListener('DOMContentLoaded', init);
