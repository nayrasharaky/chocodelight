
    let currentUser = null;
    let cart = [];
    let products = [
      {
        id: 1,
        name: "Raspberry Chocolate Hearts",
        price: 89.99,
        image: "images/Raspberrychocolate.jpeg",
        description: "Delicious raspberry chocolate hearts perfect for special occasions"
      },
      {
        id: 2,
        name: "Hazelnut Praline Fudge",
        price: 4.50,
        image: "images/Decadent Hazelnut Praline Fudge_ Perfect Christmas Recipe!.jpeg",
        description: "Decadent hazelnut praline fudge, perfect for Christmas celebrations"
      },
      {
        id: 3,
        name: "Chocolate Ganache Truffles",
        price: 42.00,
        image: "images/TRUFFLES.jpeg",
        description: "Rich chocolate ganache truffles made with premium ingredients"
      },
      {
        id: 4,
        name: "Dark Chocolate Truffles",
        price: 24.99,
        image: "images/Chocolate Cheesecake Bites (1).jpeg",
        description: "Rich dark chocolate truffles with a smooth, velvety texture"
      },
      {
        id: 5,
        name: "Milk Chocolate Hearts",
        price: 19.99,
        image: "images/chocolatehearts.jpeg",
        description: "Creamy milk chocolate hearts perfect for romantic gifts"
      },
      {
        id: 6,
        name: "Chocolate Gift Box",
        price: 49.99,
        image: "images/elegantredchocolategiftbox.jpeg",
        description: "Assorted chocolate collection in elegant gift packaging"
      }
    ];

    document.addEventListener("DOMContentLoaded", () => {
      initializeApp();
      setupEventListeners();
      checkAuthStatus();
    });

    function initializeApp() {
      loadCartFromStorage();
      updateCartCount();
    }

    function setupEventListeners() {
      const loginForm = document.getElementById("loginFormElement");
      if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
      }

      const addProductForm = document.getElementById("addProductForm");
      if (addProductForm) {
        addProductForm.addEventListener("submit", handleAddProduct);
      }
    }

    function handleLogin(e) {
      e.preventDefault();
      
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      if (!email || !password) {
        showAlert("Error", "Please fill in all fields", "error");
        return;
      }

      if (email === "admin@test.com" && password === "123456") {
        currentUser = { email, name: "Admin User" };
        
        document.getElementById("authPage").classList.add("d-none");
        document.getElementById("mainApp").classList.remove("d-none");
        
        initializeMainApp();
        showAlert("Success", "Welcome to ChocoDelight!", "success");
      } else {
        showAlert("Error", "Invalid email or password", "error");
      }
    }

    function checkAuthStatus() {
      const loggedInUser = localStorage.getItem("loggedInUser");
      if (loggedInUser) {
        currentUser = JSON.parse(loggedInUser);
        document.getElementById("authPage").classList.add("d-none");
        document.getElementById("mainApp").classList.remove("d-none");
        initializeMainApp();
      }
    }

    function logout() {
      currentUser = null;
      localStorage.removeItem("loggedInUser");
      localStorage.removeItem("cart");
      cart = [];
      
      document.getElementById("authPage").classList.remove("d-none");
      document.getElementById("mainApp").classList.add("d-none");
      
      showAlert("Success", "You have been logged out successfully", "success");
    }

    function initializeMainApp() {
      initializeSwiper();
      showPage('home');
      loadFeaturedProducts();
      updateCartCount();
    }

    function showPage(pageName) {
      const pages = ['homePage', 'productsPage', 'aboutPage', 'addProductPage', 'cartPage'];
      pages.forEach(page => {
        const element = document.getElementById(page);
        if (element) {
          element.classList.add('d-none');
        }
      });
      
      const selectedPage = document.getElementById(pageName + 'Page');
      if (selectedPage) {
        selectedPage.classList.remove('d-none');
      }
      
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
      });
      
      const navLinks = document.querySelectorAll('.nav-link');
      navLinks.forEach(link => {
        const onclick = link.getAttribute('onclick');
        if (onclick && onclick.includes(`'${pageName}'`)) {
          link.classList.add('active');
        }
      });
      
      switch(pageName) {
        case 'products':
          loadProducts();
          break;
        case 'cart':
          loadCart();
          break;
        case 'home':
          loadFeaturedProducts();
          break;
      }
    }

    function loadProducts() {
      const container = document.getElementById('productsContainer');
      if (!container) return;
      
      container.innerHTML = '';
      
      products.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
      });
    }

    function loadFeaturedProducts() {
      const container = document.getElementById('featuredProducts');
      if (!container) return;
      
      container.innerHTML = '';
      
      const featuredProducts = products.slice(0, 6);
      
      featuredProducts.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
      });
    }

    function createProductCard(product) {
      const col = document.createElement('div');
      col.className = 'col-lg-4 col-md-6 mb-4';
      
      col.innerHTML = `
        <div class="card product-card h-100">
          <div class="position-relative">
            <img src="${product.image}" class="card-img-top product-image" alt="${product.name}" 
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="product-image-placeholder" style="display:none;">
              <i class="fas fa-image"></i>
            </div>
            <div class="product-overlay">
              <button class="btn btn-warning" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus me-2"></i>Add to Cart
              </button>
              <button class="btn btn-light" onclick="viewProduct(${product.id})">
                <i class="fas fa-eye me-2"></i>View Details
              </button>
            </div>
          </div>
          <div class="card-body d-flex flex-column">
            <h5 class="card-title text-chocolate">${product.name}</h5>
            <p class="card-text text-muted flex-grow-1">${product.description}</p>
            <div class="d-flex justify-content-between align-items-center mt-auto">
              <span class="h4 text-chocolate mb-0">$${product.price.toFixed(2)}</span>
              <div class="btn-group">
                <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">
                  <i class="fas fa-shopping-cart me-1"></i>Add to Cart
                </button>
                <button class="btn btn-outline-danger btn-sm" onclick="removeProduct(${product.id})">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      
      return col;
    }

    function viewProduct(productId) {
      const product = products.find(p => p.id === productId);
      if (!product) return;
      
      Swal.fire({
        title: product.name,
        text: product.description,
        imageUrl: product.image,
        imageWidth: 300,
        imageHeight: 200,
        imageAlt: product.name,
        showCancelButton: true,
        confirmButtonText: `Add to Cart - $${product.price.toFixed(2)}`,
        cancelButtonText: 'Close',
        confirmButtonColor: '#8B4513',
        cancelButtonColor: '#6c757d'
      }).then((result) => {
        if (result.isConfirmed) {
          addToCart(productId);
        }
      });
    }

    function removeProduct(productId) {
      Swal.fire({
        title: 'Are you sure?',
        text: "This product will be permanently deleted!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, delete it!'
      }).then((result) => {
        if (result.isConfirmed) {
          const index = products.findIndex(p => p.id === productId);
          if (index > -1) {
            products.splice(index, 1);
            loadProducts();
            loadFeaturedProducts();
            showAlert('Deleted!', 'Product has been deleted successfully.', 'success');
          }
        }
      });
    }

    function handleAddProduct(e) {
      e.preventDefault();
      
      const name = document.getElementById("productName").value.trim();
      const price = parseFloat(document.getElementById("productPrice").value);
      const description = document.getElementById("productDescription").value.trim();
      const image = document.getElementById("productImage").value.trim();
      
      if (!name || !price || !description || !image) {
        showAlert("Error", "Please fill in all fields", "error");
        return;
      }
      
      if (price <= 0) {
        showAlert("Error", "Price must be greater than 0", "error");
        return;
      }
      
      const newProduct = {
        id: Date.now(),
        name,
        price,
        description,
        image
      };
      
      products.push(newProduct);
      
      showAlert("Success", "Product added successfully!", "success");
      document.getElementById("addProductForm").reset();
      
      const productsPage = document.getElementById('productsPage');
      if (productsPage && !productsPage.classList.contains('d-none')) {
        loadProducts();
      }
    }

    function loadCartFromStorage() {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        cart = JSON.parse(savedCart);
      }
    }

    function saveCartToStorage() {
      localStorage.setItem('cart', JSON.stringify(cart));
    }

    function addToCart(productId) {
      const product = products.find(p => p.id === productId);
      if (!product) return;
      
      const existingItem = cart.find(item => item.id === productId);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1
        });
      }
      
      saveCartToStorage();
      updateCartCount();
      showAlert("Added to Cart!", `${product.name} has been added to your cart.`, "success", 2000);
    }

    function updateCartCount() {
      const countEl = document.getElementById("cartCount");
      if (countEl) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countEl.textContent = totalItems;
        countEl.style.display = totalItems > 0 ? 'flex' : 'none';
      }
    }

    function loadCart() {
      const container = document.getElementById('cartItems');
      if (!container) return;
      
      if (cart.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <i class="fas fa-shopping-cart"></i>
            <h4>Your cart is empty</h4>
            <p>Add some delicious chocolates to get started!</p>
            <button class="btn btn-primary btn-lg" onclick="showPage('products')">
              <i class="fas fa-shopping-bag me-2"></i>Start Shopping
            </button>
          </div>
        `;
        updateCartSummary(0);
        return;
      }
      
      container.innerHTML = '';
      let subtotal = 0;
      
      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
          <div class="row align-items-center">
            <div class="col-md-2">
              <img src="${item.image}" class="cart-item-image" alt="${item.name}">
            </div>
            <div class="col-md-4">
              <h5 class="mb-1 text-chocolate">${item.name}</h5>
              <p class="text-muted mb-0">$${item.price.toFixed(2)} each</p>
            </div>
            <div class="col-md-3">
              <div class="input-group">
                <button class="btn btn-outline-secondary" onclick="updateQuantity(${item.id}, -1)">
                  <i class="fas fa-minus"></i>
                </button>
                <input type="number" class="form-control text-center" value="${item.quantity}" min="1" 
                       onchange="updateQuantity(${item.id}, 0, this.value)" style="max-width: 80px;">
                <button class="btn btn-outline-secondary" onclick="updateQuantity(${item.id}, 1)">
                  <i class="fas fa-plus"></i>
                </button>
              </div>
            </div>
            <div class="col-md-2">
              <h5 class="mb-0 text-chocolate">$${itemTotal.toFixed(2)}</h5>
            </div>
            <div class="col-md-1">
              <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id})" title="Remove item">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        `;
        container.appendChild(cartItem);
      });
      
      updateCartSummary(subtotal);
    }

    function updateCartSummary(subtotal) {
      const tax = subtotal * 0.1;
      const total = subtotal + tax;
      
      const subtotalEl = document.getElementById('cartSubtotal');
      const taxEl = document.getElementById('cartTax');
      const totalEl = document.getElementById('cartTotal');
      
      if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
      if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
      if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    }

    function updateQuantity(productId, change, newValue) {
      const item = cart.find(item => item.id === productId);
      
      if (item) {
        if (newValue !== undefined) {
          const quantity = parseInt(newValue);
          if (quantity > 0) {
            item.quantity = quantity;
          } else {
            removeFromCart(productId);
            return;
          }
        } else {
          item.quantity += change;
          if (item.quantity < 1) {
            removeFromCart(productId);
            return;
          }
        }

        saveCartToStorage();
        loadCart();
        updateCartCount();
      }
    }

    function removeFromCart(productId) {
      cart = cart.filter(item => item.id !== productId);
      saveCartToStorage();
      loadCart();
      updateCartCount();
      showAlert("Removed", "Item removed from cart", "info", 1500);
    }

    function checkout() {
      if (cart.length === 0) {
        showAlert('Error', 'Your cart is empty!', 'error');
        return;
      }
      
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const tax = total * 0.1;
      const finalTotal = total + tax;
      
      Swal.fire({
        title: 'Order Confirmed!',
        html: `
          <div class="text-start">
            <p><strong>Order Summary:</strong></p>
            <p>Subtotal: $${total.toFixed(2)}</p>
            <p>Tax (10%): $${tax.toFixed(2)}</p>
            <p><strong>Total: $${finalTotal.toFixed(2)}</strong></p>
            <hr>
            <p class="text-muted">Thank you for your purchase! Your order will be processed shortly.</p>
          </div>
        `,
        icon: 'success',
        confirmButtonText: 'Continue Shopping',
        confirmButtonColor: '#8B4513'
      }).then(() => {
        cart = [];
        saveCartToStorage();
        updateCartCount();
        loadCart();
        showPage('products');
      });
    }

    function initializeSwiper() {
      if (typeof Swiper !== 'undefined') {
        new Swiper('.hero-swiper', {
          loop: true,
          autoplay: {
            delay: 5000,
            disableOnInteraction: false,
          },
          effect: 'fade',
          fadeEffect: {
            crossFade: true
          },
          pagination: {
            el: '.swiper-pagination',
            clickable: true,
          },
          navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          },
        });
      }
    }

    function showAlert(title, text, icon, timer = null) {
      const config = {
        title,
        text,
        icon,
        confirmButtonColor: '#8B4513',
        cancelButtonColor: '#6c757d'
      };
      
      if (timer) {
        config.timer = timer;
        config.showConfirmButton = false;
      }
      
      Swal.fire(config);
    }
