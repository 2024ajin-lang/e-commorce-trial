/* ==================== GLOBAL STATE & CONFIGURATION ==================== */
const APP = {
  products: [
    // Smartphones
    {
      id: 1,
      name: "iPhone 15 Pro",
      desc: "Premium flagship smartphone",
      price: 99999,
      category: "smartphones",
      icon: "📱",
      rating: 4.8,
      stock: "In Stock",
      featured: true
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      desc: "5G enabled Android phone",
      price: 79999,
      category: "smartphones",
      icon: "📱",
      rating: 4.7,
      stock: "In Stock",
      featured: true
    },
    {
      id: 3,
      name: "OnePlus 12",
      desc: "Fast and smooth performance",
      price: 59999,
      category: "smartphones",
      icon: "📱",
      rating: 4.6,
      stock: "In Stock",
      featured: false
    },
    {
      id: 4,
      name: "Xiaomi 14 Ultra",
      desc: "High-quality camera phone",
      price: 54999,
      category: "smartphones",
      icon: "📱",
      rating: 4.5,
      stock: "In Stock",
      featured: false
    },
    // Laptops
    {
      id: 5,
      name: "MacBook Pro 16",
      desc: "Ultimate performance laptop",
      price: 249999,
      category: "laptops",
      icon: "💻",
      rating: 4.9,
      stock: "In Stock",
      featured: true
    },
    {
      id: 6,
      name: "Dell XPS 15",
      desc: "Premium Windows laptop",
      price: 189999,
      category: "laptops",
      icon: "💻",
      rating: 4.7,
      stock: "In Stock",
      featured: false
    },
    {
      id: 7,
      name: "HP Pavilion 16",
      desc: "Great for gaming and work",
      price: 89999,
      category: "laptops",
      icon: "💻",
      rating: 4.4,
      stock: "In Stock",
      featured: false
    },
    {
      id: 8,
      name: "Lenovo ThinkPad X1",
      desc: "Business class laptop",
      price: 119999,
      category: "laptops",
      icon: "💻",
      rating: 4.6,
      stock: "In Stock",
      featured: false
    },
    // Accessories
    {
      id: 9,
      name: "Sony WH-1000XM5",
      desc: "Noise-canceling headphones",
      price: 29999,
      category: "accessories",
      icon: "🎧",
      rating: 4.8,
      stock: "In Stock",
      featured: true
    },
    {
      id: 10,
      name: "Apple AirPods Pro",
      desc: "Premium earbuds",
      price: 27990,
      category: "accessories",
      icon: "🎧",
      rating: 4.7,
      stock: "In Stock",
      featured: false
    },
    {
      id: 11,
      name: "Samsung Galaxy Buds",
      desc: "Wireless earbuds",
      price: 12999,
      category: "accessories",
      icon: "🎧",
      rating: 4.5,
      stock: "In Stock",
      featured: false
    },
    {
      id: 12,
      name: "Anker Power Bank",
      desc: "65W fast charging",
      price: 3999,
      category: "accessories",
      icon: "🔋",
      rating: 4.6,
      stock: "In Stock",
      featured: false
    },
    // Smartwatches
    {
      id: 13,
      name: "Apple Watch Series 9",
      desc: "Health & fitness tracker",
      price: 39999,
      category: "smartwatches",
      icon: "⌚",
      rating: 4.8,
      stock: "In Stock",
      featured: true
    },
    {
      id: 14,
      name: "Samsung Galaxy Watch 6",
      desc: "Android smartwatch",
      price: 29999,
      category: "smartwatches",
      icon: "⌚",
      rating: 4.6,
      stock: "In Stock",
      featured: false
    },
    {
      id: 15,
      name: "Fitbit Sense 2",
      desc: "Fitness focused watch",
      price: 24999,
      category: "smartwatches",
      icon: "⌚",
      rating: 4.5,
      stock: "In Stock",
      featured: false
    },
    {
      id: 16,
      name: "Xiaomi Band 8",
      desc: "Budget smart band",
      price: 3999,
      category: "smartwatches",
      icon: "⌚",
      rating: 4.4,
      stock: "In Stock",
      featured: false
    }
  ],

  cart: [],
  currentStep: 1,
  currency: "₹",
  country: "India",
  shippingCost: 99,
  taxRate: 0.18,
  discountRate: 0.05,
  currentOrderId: null,

  // Initialize app
  init() {
    this.loadCart();
    this.loadTheme();
    this.setupEventListeners();
    this.renderProducts();
    this.renderFeaturedProducts();
    this.updateCartUI();
    setTimeout(() => document.body.classList.remove('loading'), 800);
  },

  setupEventListeners() {
    // Header
    document.getElementById('cartBtn').addEventListener('click', () => this.openCart());
    document.getElementById('closeCart').addEventListener('click', () => this.closeCart());
    document.getElementById('cartOverlay').addEventListener('click', () => this.closeCart());
    document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
    document.getElementById('menuToggle').addEventListener('click', () => this.toggleMobileMenu());
    document.getElementById('checkoutBtn').addEventListener('click', () => this.startCheckout());

    // Back to top
    window.addEventListener('scroll', () => this.updateBackToTopButton());
    document.getElementById('backToTop').addEventListener('click', () => scrollToTop());

    // Form validation
    document.querySelectorAll('.form-group input, .form-group select').forEach(field => {
      field.addEventListener('blur', (e) => this.validateField(e.target));
      field.addEventListener('input', (e) => this.validateField(e.target));
    });
  },

  // ==================== THEME MANAGEMENT ====================
  toggleTheme() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.getElementById('themeToggle').querySelector('.theme-icon').textContent = isDark ? '☀️' : '🌙';
  },

  loadTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    if (theme === 'dark') {
      document.body.classList.add('dark');
      document.getElementById('themeToggle').querySelector('.theme-icon').textContent = '☀️';
    }
  },

  // ==================== MOBILE MENU ====================
  toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
  },

  // ==================== PRODUCTS ====================
  renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = this.products.map(p => this.createProductCard(p)).join('');
  },

  renderFeaturedProducts() {
    const grid = document.getElementById('featuredProducts');
    const featured = this.products.filter(p => p.featured);
    grid.innerHTML = featured.map(p => this.createProductCard(p)).join('');
  },

  createProductCard(product) {
    return `
      <div class="product-card" data-id="${product.id}">
        <div class="product-image">
          ${product.icon}
          <div class="stock-badge">${product.stock}</div>
        </div>
        <div class="product-info">
          <div class="product-name">${product.name}</div>
          <div class="product-desc">${product.desc}</div>
          <div class="product-rating">★★★★★ (${product.rating})</div>
          <div class="product-footer">
            <div class="product-price">${this.currency}${product.price.toLocaleString()}</div>
            <button class="add-to-cart-btn" onclick="APP.addToCart(${product.id})">Add</button>
          </div>
        </div>
      </div>
    `;
  },

  filterByCategory(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const grid = document.getElementById('productsGrid');
    const filtered = category === 'all' ? this.products : this.products.filter(p => p.category === category);
    grid.innerHTML = filtered.map(p => this.createProductCard(p)).join('');
  },

  // ==================== CART MANAGEMENT ====================
  addToCart(productId) {
    const product = this.products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = this.cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.qty++;
    } else {
      this.cart.push({...product, qty: 1});
    }

    this.saveCart();
    this.updateCartUI();
    this.showToast(`${product.name} added to cart!`, 'success');
  },

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
    this.updateCartUI();
  },

  updateQty(productId, qty) {
    const item = this.cart.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, qty);
      this.saveCart();
      this.updateCartUI();
    }
  },

  updateCartUI() {
    const count = this.cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartCount').textContent = count;

    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (this.cart.length === 0) {
      cartItems.innerHTML = '';
      cartEmpty.style.display = 'block';
      checkoutBtn.style.display = 'none';
    } else {
      cartEmpty.style.display = 'none';
      checkoutBtn.style.display = 'block';
      cartItems.innerHTML = this.cart.map(item => `
        <div class="cart-item">
          <div class="cart-item-image">${item.icon}</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${this.currency}${(item.price * item.qty).toLocaleString()}</div>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="APP.updateQty(${item.id}, ${item.qty - 1})">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" onclick="APP.updateQty(${item.id}, ${item.qty + 1})">+</button>
              <button class="cart-remove" onclick="APP.removeFromCart(${item.id})">Remove</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    const total = this.calculateTotal();
    document.getElementById('cartTotal').textContent = `${this.currency}${total.toLocaleString()}`;
  },

  calculateTotal() {
    const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    return subtotal;
  },

  openCart() {
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
    document.body.style.overflow = 'auto';
  },

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  },

  loadCart() {
    const saved = localStorage.getItem('cart');
    this.cart = saved ? JSON.parse(saved) : [];
  },

  // ==================== CHECKOUT ====================
  startCheckout() {
    if (this.cart.length === 0) {
      this.showToast('Please add items to cart first', 'error');
      return;
    }
    
    this.closeCart();
    document.getElementById('checkoutSection').style.display = 'block';
    document.getElementById('checkoutSection').scrollIntoView({ behavior: 'smooth' });
    this.currentStep = 1;
    this.updateCheckoutUI();
  },

  goToStep(step) {
    if (step < this.currentStep) {
      // Allowing backward navigation
      this.currentStep = step;
      this.updateCheckoutUI();
      return;
    }

    // Validate current step before moving forward
    if (this.currentStep === 1) {
      if (!this.validateShippingForm()) {
        this.showToast('Please fill all required fields correctly', 'error');
        return;
      }
    }

    if (this.currentStep === 3) {
      if (!this.validatePaymentForm()) {
        this.showToast('Please fill payment details correctly', 'error');
        return;
      }
    }

    this.currentStep = step;
    this.updateCheckoutUI();
  },

  updateCheckoutUI() {
    // Hide all steps
    document.querySelectorAll('.checkout-step').forEach(step => step.classList.remove('active'));
    // Show current step
    document.querySelector(`.checkout-step[data-step="${this.currentStep}"]`).classList.add('active');

    // Update progress
    const progress = (this.currentStep / 4) * 100;
    document.querySelector('.progress-fill').style.width = progress + '%';

    document.querySelectorAll('.progress-step').forEach((step, idx) => {
      if (idx + 1 <= this.currentStep) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    // Update specific step content
    if (this.currentStep === 2) this.updateOrderSummary();
    if (this.currentStep === 4) this.updateConfirmation();
  },

  validateShippingForm() {
    const fields = ['fullName', 'email', 'phone', 'address', 'city', 'state', 'zip', 'country'];
    let valid = true;

    fields.forEach(fieldId => {
      const input = document.getElementById(fieldId);
      if (!this.validateField(input)) {
        valid = false;
      }
    });

    return valid;
  },

  validateField(field) {
    const value = field.value.trim();
    const parent = field.closest('.form-group');
    const errorMsg = parent.querySelector('.error-msg');
    let error = '';

    if (!value) {
      error = 'This field is required';
    } else if (field.id === 'email' && !this.isValidEmail(value)) {
      error = 'Invalid email address';
    } else if (field.id === 'phone' && !this.isValidPhone(value)) {
      error = 'Invalid phone number';
    } else if (field.id === 'zip' && value.length < 4) {
      error = 'Invalid PIN code';
    }

    if (error) {
      parent.classList.add('error');
      errorMsg.textContent = error;
      field.classList.add('error');
      return false;
    } else {
      parent.classList.remove('error');
      errorMsg.textContent = '';
      field.classList.remove('error');
      return true;
    }
  },

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  isValidPhone(phone) {
    return /^[\d+\-\s()]{10,}$/.test(phone);
  },

  validatePaymentForm() {
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    return true; // Accept dummy payment for demo
  },

  // ==================== ORDER SUMMARY ====================
  updateOrderSummary() {
    const orderItemsDiv = document.getElementById('orderItems');
    orderItemsDiv.innerHTML = this.cart.map(item => `
      <div class="order-item">
        <div class="order-item-image">${item.icon}</div>
        <div class="order-item-info">
          <div class="order-item-name">${item.name}</div>
          <div>Qty: ${item.qty}</div>
          <div class="order-item-price">${this.currency}${(item.price * item.qty).toLocaleString()}</div>
        </div>
      </div>
    `).join('');

    this.updateSummaryTotals();
  },

  updateSummaryTotals() {
    const subtotal = this.calculateTotal();
    const tax = subtotal * this.taxRate;
    const discount = subtotal * this.discountRate;
    const total = subtotal + tax + this.shippingCost - discount;

    document.getElementById('summarySubtotal').textContent = `${this.currency}${subtotal.toLocaleString()}`;
    document.getElementById('summaryTax').textContent = `${this.currency}${Math.round(tax).toLocaleString()}`;
    document.getElementById('summaryShipping').textContent = `${this.currency}${this.shippingCost}`;
    document.getElementById('summaryDiscount').textContent = `-${this.currency}${Math.round(discount).toLocaleString()}`;
    document.getElementById('summaryTotal').textContent = `${this.currency}${Math.round(total).toLocaleString()}`;
  },

  // ==================== PAYMENT ==================== 
  showPaymentForm(method) {
    const formDiv = document.getElementById('paymentForm');
    
    const forms = {
      card: `
        <div class="form-grid">
          <div class="form-group full-width">
            <label>Card Number *</label>
            <input type="text" placeholder="1234 5678 9012 3456" maxlength="19" />
          </div>
          <div class="form-group">
            <label>Expiry Date *</label>
            <input type="text" placeholder="MM/YY" maxlength="5" />
          </div>
          <div class="form-group">
            <label>CVV *</label>
            <input type="text" placeholder="123" maxlength="3" />
          </div>
        </div>
      `,
      upi: `
        <div class="form-grid">
          <div class="form-group full-width">
            <label>UPI ID *</label>
            <input type="text" placeholder="yourname@bank" />
          </div>
        </div>
      `,
      netbanking: `
        <div class="form-grid">
          <div class="form-group full-width">
            <label>Select Bank *</label>
            <select>
              <option>HDFC Bank</option>
              <option>ICICI Bank</option>
              <option>Axis Bank</option>
              <option>SBI Bank</option>
            </select>
          </div>
        </div>
      `,
      wallet: `
        <div class="form-grid">
          <div class="form-group full-width">
            <label>Select Wallet *</label>
            <select>
              <option>Google Pay</option>
              <option>PhonePe</option>
              <option>Paytm</option>
              <option>Amazon Pay</option>
            </select>
          </div>
        </div>
      `,
      cod: `
        <p style="color: var(--text-secondary); margin: 1rem 0;">
          💳 You will pay when the product is delivered to your address.
        </p>
      `
    };

    formDiv.innerHTML = forms[method] || '';
  },

  // ==================== CONFIRMATION ==================== 
  updateConfirmation() {
    const subtotal = this.calculateTotal();
    const tax = subtotal * this.taxRate;
    const discount = subtotal * this.discountRate;
    const total = subtotal + tax + this.shippingCost - discount;

    this.currentOrderId = 'SC' + Math.random().toString(36).substr(2, 9).toUpperCase();
    const deliveryDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

    document.getElementById('orderId').textContent = '#' + this.currentOrderId;
    document.getElementById('orderDate').textContent = new Date().toLocaleDateString();
    document.getElementById('deliveryDate').textContent = deliveryDate.toLocaleDateString();
    document.getElementById('finalTotal').textContent = `${this.currency}${Math.round(total).toLocaleString()}`;
  },

  // ==================== CURRENCY ==================== 
  updateCurrency() {
    const country = document.getElementById('country').value;
    const currencies = {
      'India': { code: 'INR', symbol: '₹' },
      'United States': { code: 'USD', symbol: '$' },
      'United Kingdom': { code: 'GBP', symbol: '£' },
      'Canada': { code: 'CAD', symbol: 'C$' },
      'Australia': { code: 'AUD', symbol: 'A$' }
    };

    const curr = currencies[country] || currencies['India'];
    this.currency = curr.symbol;
    this.country = country;

    // Convert prices based on country
    if (country === 'India') {
      this.shippingCost = 99;
    } else if (country === 'United States') {
      this.shippingCost = 15;
    } else {
      this.shippingCost = 20;
    }

    this.renderProducts();
    this.renderFeaturedProducts();
    this.updateCartUI();
    if (this.currentStep === 2) this.updateSummaryTotals();
  },

  // ==================== ACTIONS ==================== 
  continueShopping() {
    this.cart = [];
    this.currentStep = 1;
    this.saveCart();
    this.updateCartUI();
    document.getElementById('checkoutSection').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.showToast('Cart cleared. Start shopping again!', 'success');
  },

  downloadInvoice() {
    const subtotal = this.calculateTotal();
    const tax = subtotal * this.taxRate;
    const discount = subtotal * this.discountRate;
    const total = subtotal + tax + this.shippingCost - discount;

    const invoice = `
╔════════════════════════════════════════════════╗
║              SECURECART INVOICE                ║
╠════════════════════════════════════════════════╣
║
║ Order ID: #${this.currentOrderId}
║ Date: ${new Date().toLocaleDateString()}
║
╠════════════════════════════════════════════════╣
║ SHIPPING DETAILS
╠════════════════════════════════════════════════╣
║
║ Name: ${document.getElementById('fullName').value}
║ Email: ${document.getElementById('email').value}
║ Phone: ${document.getElementById('phone').value}
║ Address: ${document.getElementById('address').value}
║ City: ${document.getElementById('city').value}, ${document.getElementById('state').value}
║ PIN: ${document.getElementById('zip').value}
║ Country: ${document.getElementById('country').value}
║
╠════════════════════════════════════════════════╣
║ ORDER ITEMS
╠════════════════════════════════════════════════╣
║
${this.cart.map(item => `║ ${item.name} x${item.qty}: ${this.currency}${(item.price * item.qty).toLocaleString()}`).join('\n')}
║
╠════════════════════════════════════════════════╣
║ PAYMENT SUMMARY
╠════════════════════════════════════════════════╣
║
║ Subtotal:     ${this.currency}${subtotal.toLocaleString()}
║ Tax (18%):    ${this.currency}${Math.round(tax).toLocaleString()}
║ Shipping:     ${this.currency}${this.shippingCost}
║ Discount:     -${this.currency}${Math.round(discount).toLocaleString()}
║ ─────────────────────────────────────
║ TOTAL:        ${this.currency}${Math.round(total).toLocaleString()}
║
║ Payment Method: ${document.querySelector('input[name="payment"]:checked').parentElement.textContent.trim()}
║
╚════════════════════════════════════════════════╝

Thank you for shopping with SecureCart!
Estimated Delivery: 3-5 business days
For support: support@securecart.com
    `;

    const blob = new Blob([invoice], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invoice_${this.currentOrderId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    this.showToast('Invoice downloaded successfully!', 'success');
  },

  // ==================== UTILITIES ==================== 
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideIn 0.3s ease reverse';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  updateBackToTopButton() {
    const btn = document.getElementById('backToTop');
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }
};

// ==================== GLOBAL FUNCTIONS ====================
function scrollToHome(e) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById('mobileMenu').classList.remove('open');
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeSidebar() {
  APP.closeCart();
}

function goToStep(step) {
  APP.goToStep(step);
}

function filterByCategory(category) {
  APP.filterByCategory(category);
}

function showPaymentForm(method) {
  APP.showPaymentForm(method);
}

function updateCurrency() {
  APP.updateCurrency();
}

function downloadInvoice() {
  APP.downloadInvoice();
}

function continueShopping() {
  APP.continueShopping();
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  APP.init();
});
