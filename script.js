// Product Data
const products = {
    clothes: [
        {
            id: 1,
            name: "Premium Cotton T-Shirt",
            category: "Clothes",
            price: 599,
            originalPrice: 999,
            description: "Comfortable and breathable premium cotton t-shirt perfect for everyday wear.",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
            rating: 4.5,
            reviews: 128,
            discount: 40,
            sizes: ["XS", "S", "M", "L", "XL", "XXL"],
            featured: true
        },
        {
            id: 2,
            name: "Casual Denim Jacket",
            category: "Clothes",
            price: 1899,
            originalPrice: 2999,
            description: "Classic blue denim jacket that goes with any outfit. Water-resistant fabric.",
            image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=300&h=300&fit=crop",
            rating: 4.7,
            reviews: 95,
            discount: 37,
            sizes: ["S", "M", "L", "XL"],
            featured: true
        },
        {
            id: 3,
            name: "Summer Floral Dress",
            category: "Clothes",
            price: 1299,
            originalPrice: 1999,
            description: "Light and breezy summer dress with beautiful floral print. Perfect for casual outings.",
            image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&h=300&fit=crop",
            rating: 4.6,
            reviews: 87,
            discount: 35,
            sizes: ["XS", "S", "M", "L", "XL"],
            featured: true
        },
        {
            id: 4,
            name: "Formal White Shirt",
            category: "Clothes",
            price: 899,
            originalPrice: 1499,
            description: "Crisp white formal shirt made from premium cotton blend. Perfect for office and events.",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
            rating: 4.4,
            reviews: 156,
            discount: 40,
            sizes: ["S", "M", "L", "XL", "XXL"],
            featured: false
        },
        {
            id: 5,
            name: "Black Leggings",
            category: "Clothes",
            price: 749,
            originalPrice: 1299,
            description: "Stretchable and comfortable black leggings for workouts and casual wear.",
            image: "https://images.unsplash.com/photo-1595928749075-d0864e9945f9?w=300&h=300&fit=crop",
            rating: 4.5,
            reviews: 203,
            discount: 42,
            sizes: ["XS", "S", "M", "L", "XL"],
            featured: false
        },
        {
            id: 6,
            name: "Striped Polo Shirt",
            category: "Clothes",
            price: 799,
            originalPrice: 1299,
            description: "Stylish striped polo shirt for a smart casual look. Made with breathable fabric.",
            image: "https://images.unsplash.com/photo-1578345154702-aca25263470d?w=300&h=300&fit=crop",
            rating: 4.3,
            reviews: 73,
            discount: 38,
            sizes: ["S", "M", "L", "XL"],
            featured: false
        },
        {
            id: 7,
            name: "Slim Fit Jeans",
            category: "Clothes",
            price: 1499,
            originalPrice: 2299,
            description: "Comfortable slim fit blue jeans with perfect stretch. Great for all occasions.",
            image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=300&h=300&fit=crop",
            rating: 4.6,
            reviews: 312,
            discount: 35,
            sizes: ["28", "30", "32", "34", "36", "38"],
            featured: true
        },
        {
            id: 8,
            name: "Casual Hoodie",
            category: "Clothes",
            price: 1199,
            originalPrice: 1899,
            description: "Soft and warm hoodie perfect for cold weather. Available with pocket.",
            image: "https://images.unsplash.com/photo-1556821552-5ae0d0b5c1a1?w=300&h=300&fit=crop",
            rating: 4.4,
            reviews: 145,
            discount: 37,
            sizes: ["S", "M", "L", "XL", "XXL"],
            featured: false
        }
    ],
    shoes: [
        {
            id: 101,
            name: "Running Sports Shoes",
            category: "Shoes",
            price: 2999,
            originalPrice: 4999,
            description: "High-performance running shoes with cushioning and enhanced grip.",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
            rating: 4.7,
            reviews: 234,
            discount: 40,
            sizes: ["6", "7", "8", "9", "10", "11", "12"],
            featured: true
        },
        {
            id: 102,
            name: "Formal Oxford Shoes",
            category: "Shoes",
            price: 3499,
            originalPrice: 5999,
            description: "Classic leather oxford shoes for formal occasions and office wear.",
            image: "https://images.unsplash.com/photo-1613227215029-0f2e8b91d666?w=300&h=300&fit=crop",
            rating: 4.5,
            reviews: 156,
            discount: 42,
            sizes: ["6", "7", "8", "9", "10", "11", "12"],
            featured: true
        },
        {
            id: 103,
            name: "Casual Sneakers",
            category: "Shoes",
            price: 1999,
            originalPrice: 3499,
            description: "Trendy and comfortable casual sneakers. Perfect for everyday wear.",
            image: "https://images.unsplash.com/photo-1556821552-5ae0d0b5c1a1?w=300&h=300&fit=crop",
            rating: 4.6,
            reviews: 289,
            discount: 43,
            sizes: ["6", "7", "8", "9", "10", "11", "12"],
            featured: true
        },
        {
            id: 104,
            name: "Comfortable Loafers",
            category: "Shoes",
            price: 2499,
            originalPrice: 4299,
            description: "Slip-on loafers with cushioned insoles for all-day comfort.",
            image: "https://images.unsplash.com/photo-1633328005997-f5b8f1d6d44c?w=300&h=300&fit=crop",
            rating: 4.4,
            reviews: 98,
            discount: 42,
            sizes: ["6", "7", "8", "9", "10", "11", "12"],
            featured: false
        },
        {
            id: 105,
            name: "Summer Sandals",
            category: "Shoes",
            price: 899,
            originalPrice: 1499,
            description: "Lightweight and breathable sandals perfect for summer season.",
            image: "https://images.unsplash.com/photo-1572099660566-fc0aed566980?w=300&h=300&fit=crop",
            rating: 4.3,
            reviews: 167,
            discount: 40,
            sizes: ["6", "7", "8", "9", "10", "11", "12"],
            featured: false
        },
        {
            id: 106,
            name: "Training Gym Shoes",
            category: "Shoes",
            price: 2299,
            originalPrice: 3999,
            description: "Durable gym shoes with excellent ankle support for training sessions.",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
            rating: 4.5,
            reviews: 134,
            discount: 43,
            sizes: ["6", "7", "8", "9", "10", "11", "12"],
            featured: false
        },
        {
            id: 107,
            name: "Premium Leather Boots",
            category: "Shoes",
            price: 4299,
            originalPrice: 7499,
            description: "Stylish leather boots perfect for casual and formal occasions.",
            image: "https://images.unsplash.com/photo-1608256546803-792e8ba27c7d?w=300&h=300&fit=crop",
            rating: 4.6,
            reviews: 89,
            discount: 43,
            sizes: ["6", "7", "8", "9", "10", "11", "12"],
            featured: true
        },
        {
            id: 108,
            name: "Canvas Casual Shoes",
            category: "Shoes",
            price: 1299,
            originalPrice: 2299,
            description: "Lightweight canvas shoes with rubber sole. Great for casual outings.",
            image: "https://images.unsplash.com/photo-1572099660566-fc0aed566980?w=300&h=300&fit=crop",
            rating: 4.4,
            reviews: 201,
            discount: 43,
            sizes: ["6", "7", "8", "9", "10", "11", "12"],
            featured: false
        }
    ]
};

// Customer Reviews Data
const reviews = [
    {
        name: "Priya Sharma",
        rating: 5,
        text: "Excellent quality and affordable prices! The delivery was super fast. Highly recommended!",
        product: "Premium Cotton T-Shirt"
    },
    {
        name: "Rajesh Kumar",
        rating: 5,
        text: "Great collection of shoes. The formal Oxford shoes are perfect and very comfortable. Best shopping experience!",
        product: "Formal Oxford Shoes"
    },
    {
        name: "Anjali Patel",
        rating: 4,
        text: "Love the denim jacket! Good quality and the price is very competitive. Fast shipping too.",
        product: "Casual Denim Jacket"
    },
    {
        name: "Vikram Singh",
        rating: 5,
        text: "Consistently good products. The running shoes are comfortable and durable. Worth every rupee!",
        product: "Running Sports Shoes"
    },
    {
        name: "Neha Verma",
        rating: 4,
        text: "Amazing collection! The summer dress is beautiful and fits perfectly. Great customer service.",
        product: "Summer Floral Dress"
    }
];

// Global Variables
let cart = [];
let currentReviewIndex = 0;
let selectedProduct = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    loadReviews();
    setupEventListeners();
    loadCartFromStorage();
});

// Load Products
function loadProducts() {
    // Featured Products
    const featuredProducts = [...products.clothes, ...products.shoes].filter(p => p.featured);
    displayProducts(featuredProducts, 'featuredProducts');

    // Clothes Products
    displayProducts(products.clothes, 'clothesProducts');

    // Shoes Products
    displayProducts(products.shoes, 'shoesProducts');
}

// Display Products
function displayProducts(productList, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    productList.forEach(product => {
        const stars = '⭐'.repeat(Math.floor(product.rating));
        const productHTML = `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    <span class="discount-badge">-${product.discount}%</span>
                </div>
                <div class="product-card-body">
                    <p class="product-category">${product.category}</p>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <span class="stars">${stars}</span>
                        <span>(${product.reviews})</span>
                    </div>
                    <div class="product-price">
                        <span class="price">₹${product.price}</span>
                        <span class="original-price">₹${product.originalPrice}</span>
                    </div>
                    <div class="product-actions">
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Add
                        </button>
                        <button class="view-details-btn" onclick="showProductDetails(${product.id})">View</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += productHTML;
    });
}

// Load Reviews
function loadReviews() {
    const container = document.getElementById('reviewsCarousel');
    container.innerHTML = '';

    reviews.forEach((review, index) => {
        const stars = '⭐'.repeat(review.rating);
        const reviewHTML = `
            <div class="review-card ${index === 0 ? 'active' : ''}">
                <div class="review-header">
                    <span class="reviewer-name">${review.name}</span>
                    <span class="review-rating">${stars}</span>
                </div>
                <p class="review-text">"${review.text}"</p>
                <span class="review-product">${review.product}</span>
            </div>
        `;
        container.innerHTML += reviewHTML;
    });
}

// Product Details Modal
function showProductDetails(productId) {
    const allProducts = [...products.clothes, ...products.shoes];
    selectedProduct = allProducts.find(p => p.id === productId);

    if (selectedProduct) {
        document.getElementById('modalProductImage').src = selectedProduct.image;
        document.getElementById('modalProductName').textContent = selectedProduct.name;
        document.getElementById('modalProductCategory').textContent = selectedProduct.category;
        document.getElementById('modalProductPrice').textContent = selectedProduct.price;
        document.getElementById('modalProductDiscount').textContent = `-${selectedProduct.discount}%`;
        document.getElementById('modalProductDescription').textContent = selectedProduct.description;
        document.getElementById('modalProductReviews').textContent = `${selectedProduct.reviews} reviews`;

        // Display rating
        const ratingHTML = '⭐'.repeat(Math.floor(selectedProduct.rating)) + ' (' + selectedProduct.rating + ')';
        document.getElementById('modalProductRating').innerHTML = ratingHTML;

        // Display sizes
        const sizesContainer = document.getElementById('modalProductSizes');
        sizesContainer.innerHTML = '';
        selectedProduct.sizes.forEach(size => {
            const sizeBtn = document.createElement('button');
            sizeBtn.className = 'size-btn';
            sizeBtn.textContent = size;
            sizeBtn.onclick = function() {
                document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('selected'));
                this.classList.add('selected');
            };
            sizesContainer.appendChild(sizeBtn);
        });

        openModal('productModal');
    }
}

// Add to Cart from Modal
function addToCartFromModal() {
    const selectedSize = document.querySelector('.size-btn.selected');
    if (!selectedSize) {
        alert('Please select a size!');
        return;
    }
    addToCart(selectedProduct.id, selectedSize.textContent);
    closeProductModal();
}

// Add to Cart
function addToCart(productId, size = null) {
    const allProducts = [...products.clothes, ...products.shoes];
    const product = allProducts.find(p => p.id === productId);

    if (product) {
        const selectedSize = size || (product.sizes ? product.sizes[0] : null);
        const cartItem = {
            ...product,
            selectedSize: selectedSize,
            cartItemId: Date.now()
        };

        cart.push(cartItem);
        saveCartToStorage();
        updateCart();
        showNotification('Added to cart!');
    }
}

// Remove from Cart
function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    saveCartToStorage();
    updateCart();
}

// Update Cart Quantity
function updateQuantity(cartItemId, change) {
    const item = cart.find(item => item.cartItemId === cartItemId);
    if (item) {
        item.quantity = (item.quantity || 1) + change;
        if (item.quantity <= 0) {
            removeFromCart(cartItemId);
        } else {
            saveCartToStorage();
            updateCart();
        }
    }
}

// Update Cart UI
function updateCart() {
    const cartBtn = document.getElementById('cartBtn');
    const cartCount = document.querySelector('.cart-count');
    const cartItemsContainer = document.getElementById('cartItems');
    const subtotalSpan = document.getElementById('subtotal');
    const gstSpan = document.getElementById('gst');
    const totalSpan = document.getElementById('total');

    // Update Cart Count
    cartCount.textContent = cart.length;

    // Update Cart Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const quantity = item.quantity || 1;
            const itemTotal = item.price * quantity;
            const cartItemHTML = `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">₹${item.price}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity(${item.cartItemId}, -1)">-</button>
                            <span>${quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.cartItemId}, 1)">+</button>
                        </div>
                        ${item.selectedSize ? `<small>Size: ${item.selectedSize}</small>` : ''}
                        <button class="remove-btn" onclick="removeFromCart(${item.cartItemId})">Remove</button>
                    </div>
                </div>
            `;
            cartItemsContainer.innerHTML += cartItemHTML;
        });
    }

    // Calculate Totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const gst = Math.round(subtotal * 0.18);
    const total = subtotal + gst;

    subtotalSpan.textContent = `₹${subtotal}`;
    gstSpan.textContent = `₹${gst}`;
    totalSpan.textContent = `₹${total}`;

    // Update Checkout Modal
    document.getElementById('checkoutSubtotal').textContent = `₹${subtotal}`;
    document.getElementById('checkoutGst').textContent = `₹${gst}`;
    document.getElementById('checkoutTotal').textContent = `₹${total}`;

    // Enable/Disable Checkout Button
    document.getElementById('checkoutBtn').disabled = cart.length === 0;
}

// Toggle Cart Sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
    const overlay = document.getElementById('overlay');
    overlay.classList.toggle('active');
}

// Go to Checkout
function goToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    toggleCart();
    openModal('checkoutModal');
}

// Complete Order
function completeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Generate Order ID
    const orderId = 'ORD' + Date.now();

    // Show Success Modal
    document.getElementById('orderId').textContent = `Order ID: ${orderId}`;
    closeCheckout();
    openModal('successModal');

    // Reset cart
    cart = [];
    saveCartToStorage();
    updateCart();
}

// Close Success Modal
function closeSuccess() {
    closeAllModals();
}

// Modals
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('overlay');
    modal.classList.add('active');
    overlay.classList.add('active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => modal.classList.remove('active'));
    document.getElementById('overlay').classList.remove('active');
}

function closeProductModal() {
    closeModal('productModal');
}

function closeCheckout() {
    closeModal('checkoutModal');
}

// Filter Products
function filterByPrice(range) {
    const clothesList = filterProductsByPrice(products.clothes, range);
    displayProducts(clothesList, 'clothesProducts');

    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function filterShoesByPrice(range) {
    const shoesList = filterProductsByPrice(products.shoes, range);
    displayProducts(shoesList, 'shoesProducts');

    // Update active button
    document.querySelectorAll('.filter-btn').forEach((btn, index) => {
        if (btn.textContent === event.target.textContent) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function filterProductsByPrice(productList, range) {
    if (range === 'all') return productList;

    return productList.filter(product => {
        if (range === 'low') {
            return product.category === 'Clothes' ? product.price >= 500 && product.price <= 1000 : product.price >= 1000 && product.price <= 2000;
        } else if (range === 'mid') {
            return product.category === 'Clothes' ? product.price > 1000 && product.price <= 2000 : product.price > 2000 && product.price <= 4000;
        } else if (range === 'high') {
            return product.category === 'Clothes' ? product.price > 2000 : product.price > 4000;
        }
        return true;
    });
}

// Reviews Carousel
function prevReview() {
    const reviews = document.querySelectorAll('.review-card');
    reviews[currentReviewIndex].classList.remove('active');
    currentReviewIndex = (currentReviewIndex - 1 + reviews.length) % reviews.length;
    reviews[currentReviewIndex].classList.add('active');
}

function nextReview() {
    const reviews = document.querySelectorAll('.review-card');
    reviews[currentReviewIndex].classList.remove('active');
    currentReviewIndex = (currentReviewIndex + 1) % reviews.length;
    reviews[currentReviewIndex].classList.add('active');
}

// Newsletter
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    showNotification(`Thanks for subscribing with ${email}!`);
    event.target.reset();
}

// Notification
function showNotification(message) {
    // Create and show a temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27AE60;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 5000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Local Storage
function saveCartToStorage() {
    localStorage.setItem('trendystyle_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const storedCart = localStorage.getItem('trendystyle_cart');
    if (storedCart) {
        cart = JSON.parse(storedCart);
        updateCart();
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart Button
    document.getElementById('cartBtn').addEventListener('click', toggleCart);

    // Mobile Menu Toggle
    document.getElementById('menuToggle').addEventListener('click', function() {
        const navLinks = document.querySelector('.nav-links');
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });

    // Close cart on successful order
    document.getElementById('checkoutModal').addEventListener('submit', function(e) {
        e.preventDefault();
        completeOrder(e);
    });
}

// Smooth scrolling for links
document.addEventListener('click', function(event) {
    if (event.target.tagName === 'A' && event.target.getAttribute('href').startsWith('#')) {
        event.preventDefault();
        const target = document.querySelector(event.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Close modals on overlay click
document.getElementById('overlay').addEventListener('click', function(e) {
    if (e.target === this) {
        closeAllModals();
        const cartSidebar = document.getElementById('cartSidebar');
        cartSidebar.classList.remove('active');
    }
});

// Responsive menu
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
});
