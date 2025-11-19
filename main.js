// TeknoMak Industrial Equipment - Main JavaScript File

// Global Variables
let cart = JSON.parse(localStorage.getItem('teknomak-cart')) || [];
let products = [];
let filteredProducts = [];

// Product Data
const productData = [
    {
        id: 'cnc-machine',
        name: 'Precision CNC Machine',
        category: 'cnc',
        image: 'https://kimi-web-img.moonshot.cn/img/fractory.com/6dbe699c59eab3b08bd545c6f4e4ae6371fc8498.jpg',
        description: 'High-precision 5-axis CNC machining center with advanced control system',
        specifications: 'Working area: 800x600x500mm, Spindle: 15kW, Accuracy: ±0.005mm',
        currentBid: 125000,
        bidHistory: [120000, 122000, 124000],
        timeRemaining: '2d 14h 32m',
        bidStatus: 'winning'
    },
    {
        id: 'robot-arm',
        name: 'Industrial Robot Arm',
        category: 'robotics',
        image: 'https://kimi-web-img.moonshot.cn/img/www.therobotreport.com/ff463562f5e7163660ef6ac166ed36a195cda0de.jpg',
        description: '6-axis robotic arm for automated assembly and manufacturing processes',
        specifications: 'Reach: 1800mm, Payload: 20kg, Repeatability: ±0.02mm',
        currentBid: 89500,
        bidHistory: [85000, 87000, 88000],
        timeRemaining: '1d 8h 15m',
        bidStatus: 'pending'
    },
    {
        id: 'metal-center',
        name: 'Metal Working Center',
        category: 'metalwork',
        image: 'https://kimi-web-img.moonshot.cn/img/selmach.com/e45ea625927944b9e4c04fc7a6fd66bdf7b54099.jpg',
        description: 'Multi-function metal fabrication system with integrated tools',
        specifications: 'Processing range: 2000x1000mm, Power: 25kW, Material thickness: 20mm',
        currentBid: 156000,
        bidHistory: [150000, 152000, 154000],
        timeRemaining: '3d 22h 45m',
        bidStatus: 'winning'
    },
    {
        id: 'packaging-line',
        name: 'Automated Packaging Line',
        category: 'packaging',
        image: 'https://kimi-web-img.moonshot.cn/img/shemeshautomation.com/139a70b6a34f4b36af306e1c93a033af31f5d2a2.jpg',
        description: 'High-speed packaging and sealing system for industrial products',
        specifications: 'Speed: 120 units/min, Package size: 100-500mm, Power: 12kW',
        currentBid: 198000,
        bidHistory: [190000, 192000, 195000],
        timeRemaining: '4d 16h 20m',
        bidStatus: 'losing'
    },
    {
        id: 'cnc-lathe',
        name: 'CNC Turning Center',
        category: 'cnc',
        image: 'https://kimi-web-img.moonshot.cn/img/www.zintilon.com/ec0e3c75c5d33672e25e4d4f3784189965551c97.png',
        description: 'Precision CNC lathe for complex turning operations',
        specifications: 'Max diameter: 400mm, Length: 1000mm, Spindle speed: 4000 RPM',
        currentBid: 98000,
        bidHistory: [95000, 96000, 97000],
        timeRemaining: '1d 12h 30m',
        bidStatus: 'winning'
    },
    {
        id: 'welding-robot',
        name: 'Welding Robot System',
        category: 'robotics',
        image: 'https://kimi-web-img.moonshot.cn/img/www.nevatio.com/3c7e35e465bd5f1408da49ba48541354ba202b66.png',
        description: 'Advanced robotic welding system with vision guidance',
        specifications: 'Welding range: 2000mm, Welding speed: 1-5m/min, Power: 30kW',
        currentBid: 145000,
        bidHistory: [140000, 142000, 143000],
        timeRemaining: '5d 8h 45m',
        bidStatus: 'pending'
    },
    {
        id: 'press-brake',
        name: 'Hydraulic Press Brake',
        category: 'metalwork',
        image: 'https://kimi-web-img.moonshot.cn/img/www.tuofa-cncmachining.com/7ce675b0af2cf5d0fc2c2416c4fdecc316e88cfe.jpg',
        description: 'Precision bending machine for sheet metal fabrication',
        specifications: 'Bending length: 3000mm, Force: 200 tons, Accuracy: ±0.5°',
        currentBid: 112000,
        bidHistory: [108000, 110000, 111000],
        timeRemaining: '2d 18h 15m',
        bidStatus: 'winning'
    },
    {
        id: 'conveyor-system',
        name: 'Industrial Conveyor System',
        category: 'packaging',
        image: 'https://kimi-web-img.moonshot.cn/img/www.sronsilo.com.cn/47e69cff3b52d61a8837a272fd8ac54a01a62a67.jpg',
        description: 'Modular conveyor system for material handling',
        specifications: 'Length: 50m, Speed: 0.5-2m/s, Load capacity: 100kg/m',
        currentBid: 67000,
        bidHistory: [65000, 66000],
        timeRemaining: '3d 10h 20m',
        bidStatus: 'pending'
    },
    {
        id: 'milling-machine',
        name: 'Vertical Milling Center',
        category: 'cnc',
        image: 'https://kimi-web-img.moonshot.cn/img/www.3dsculplab.xyz/b288ab9527dfbcfc2db540b1abd5a5d02d6896b3.jpg',
        description: 'High-speed vertical machining center for precision parts',
        specifications: 'Table: 1200x600mm, Spindle: 12kW, Speed: 12000 RPM',
        currentBid: 134000,
        bidHistory: [130000, 132000],
        timeRemaining: '4d 14h 35m',
        bidStatus: 'winning'
    },
    {
        id: 'pneumatic-system',
        name: 'Pneumatic Tool System',
        category: 'robotics',
        image: 'https://kimi-web-img.moonshot.cn/img/3.files.edl.io/cc50a30134873148fa0f7af732c32411bd5ac266.jpg',
        description: 'Complete pneumatic tooling system for assembly lines',
        specifications: 'Pressure: 6-8 bar, Flow rate: 500L/min, Tools: 12 stations',
        currentBid: 45000,
        bidHistory: [43000, 44000],
        timeRemaining: '2d 6h 45m',
        bidStatus: 'losing'
    },
    {
        id: 'plasma-cutter',
        name: 'CNC Plasma Cutter',
        category: 'metalwork',
        image: 'https://kimi-web-img.moonshot.cn/img/www.klugpneumatics.com/9c52e8f8946993800979721fe9457e022e43d39d.webp',
        description: 'High-precision plasma cutting system for metal fabrication',
        specifications: 'Cutting area: 2000x3000mm, Thickness: 50mm, Speed: 10m/min',
        currentBid: 89000,
        bidHistory: [85000, 87000, 88000],
        timeRemaining: '1d 20h 10m',
        bidStatus: 'winning'
    },
    {
        id: 'packaging-machine',
        name: 'Flow Packaging Machine',
        category: 'packaging',
        image: 'https://kimi-web-img.moonshot.cn/img/www.paxiom.com/4e6f2a30da7789f9c0e26954fe30f5c8e06c6a8c.png',
        description: 'Automatic flow wrapping system for various products',
        specifications: 'Film width: 600mm, Speed: 200 packs/min, Product size: 50-300mm',
        currentBid: 76000,
        bidHistory: [74000, 75000],
        timeRemaining: '3d 16h 25m',
        bidStatus: 'pending'
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    products = [...productData];
    filteredProducts = [...products];
    
    initializeApp();
    updateCartDisplay();
    
    // Page-specific initialization
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initializeHomePage();
            break;
        case 'products.html':
            initializeProductsPage();
            break;
        case 'about.html':
            initializeAboutPage();
            break;
    }
});

// Initialize common app functionality
function initializeApp() {
    // Cart button functionality
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', openCartSidebar);
    }
    
    // Scroll reveal animation
    initializeScrollReveal();
    
    // Mobile menu toggle
    initializeMobileMenu();
}

// Initialize homepage functionality
function initializeHomePage() {
    // Initialize product carousel
    if (document.getElementById('featured-products')) {
        initializeProductCarousel();
    }
    
    // Quick bid buttons
    const quickBidBtns = document.querySelectorAll('.quick-bid-btn');
    quickBidBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            const product = products.find(p => p.id === productId);
            if (product) {
                openBidModal(product);
            }
        });
    });
    
    // Animated counters
    initializeCounters();
    
    // Quick bid button in hero
    const quickBidHeroBtn = document.getElementById('quick-bid-btn');
    if (quickBidHeroBtn) {
        quickBidHeroBtn.addEventListener('click', function() {
            // Open bid modal with a featured product
            openBidModal(products[0]);
        });
    }
}

// Initialize products page functionality
function initializeProductsPage() {
    renderProducts();
    initializeFilters();
    initializeCartSidebar();
    
    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }
    
    // Price range slider
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        priceRange.addEventListener('input', handlePriceFilter);
    }
    
    // Sort functionality
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
    
    // Clear filters
    const clearFiltersBtn = document.getElementById('clear-filters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearAllFilters);
    }
    
    // Load more button
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreProducts);
    }
}

// Initialize about page functionality
function initializeAboutPage() {
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

// Product Carousel Initialization
function initializeProductCarousel() {
    const splide = new Splide('#featured-products', {
        type: 'loop',
        perPage: 3,
        perMove: 1,
        gap: '2rem',
        autoplay: true,
        interval: 4000,
        pauseOnHover: true,
        breakpoints: {
            1024: {
                perPage: 2,
            },
            768: {
                perPage: 1,
            }
        }
    });
    
    splide.mount();
}

// Scroll Reveal Animation
function initializeScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}

// Animated Counters
function initializeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 20);
}

// Mobile Menu
function initializeMobileMenu() {
    // Mobile menu functionality would go here
    // For now, we'll keep it simple
}

// Render Products
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    updateProductCount();
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'card-hover bg-white rounded-2xl shadow-lg overflow-hidden';
    
    const inCart = cart.some(item => item.id === product.id);
    const bidStatusClass = `bid-status-${product.bidStatus}`;
    
    card.innerHTML = `
        <div class="relative">
            <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
            <div class="absolute top-4 right-4 w-3 h-3 ${bidStatusClass} rounded-full"></div>
        </div>
        <div class="p-6">
            <h3 class="font-display text-xl font-semibold text-deep-charcoal mb-2">${product.name}</h3>
            <p class="text-steel-blue text-sm mb-4">${product.description}</p>
            <div class="text-xs text-steel-blue mb-4">
                <strong>Specs:</strong> ${product.specifications}
            </div>
            <div class="flex justify-between items-center mb-4">
                <div>
                    <span class="text-sm text-steel-blue">Current Bid:</span>
                    <div class="font-mono text-lg font-bold text-industrial-orange">$${product.currentBid.toLocaleString()}</div>
                </div>
                <div class="text-right">
                    <div class="text-xs text-steel-blue">Time Left:</div>
                    <div class="font-mono text-sm font-bold">${product.timeRemaining}</div>
                </div>
            </div>
            <div class="flex gap-2">
                <button class="flex-1 bg-industrial-orange hover:bg-warning-amber text-white py-2 px-4 rounded-lg font-semibold transition-colors bid-btn" 
                        data-product-id="${product.id}">
                    ${inCart ? 'Update Bid' : 'Place Bid'}
                </button>
                <button class="px-4 py-2 border border-steel-blue text-steel-blue hover:bg-steel-blue hover:text-white rounded-lg transition-colors details-btn"
                        data-product-id="${product.id}">
                    Details
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners
    const bidBtn = card.querySelector('.bid-btn');
    const detailsBtn = card.querySelector('.details-btn');
    
    bidBtn.addEventListener('click', () => openBidModal(product));
    detailsBtn.addEventListener('click', () => showProductDetails(product));
    
    return card;
}

// Filter and Search Functions
function initializeFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('filter-active'));
            // Add active class to clicked button
            this.classList.add('filter-active');
            
            const category = this.getAttribute('data-category');
            filterByCategory(category);
        });
    });
}

function filterByCategory(category) {
    if (category === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }
    renderProducts();
}

function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    
    if (searchTerm === '') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.specifications.toLowerCase().includes(searchTerm)
        );
    }
    
    renderProducts();
}

function handlePriceFilter(event) {
    const maxPrice = parseInt(event.target.value);
    const priceDisplay = document.getElementById('price-display');
    
    if (priceDisplay) {
        priceDisplay.textContent = `$${maxPrice.toLocaleString()}`;
    }
    
    filteredProducts = products.filter(product => product.currentBid <= maxPrice);
    renderProducts();
}

function handleSort(event) {
    const sortBy = event.target.value;
    
    switch(sortBy) {
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            filteredProducts.sort((a, b) => a.currentBid - b.currentBid);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.currentBid - a.currentBid);
            break;
        case 'bids':
            filteredProducts.sort((a, b) => b.bidHistory.length - a.bidHistory.length);
            break;
        case 'time':
            filteredProducts.sort((a, b) => a.timeRemaining.localeCompare(b.timeRemaining));
            break;
    }
    
    renderProducts();
}

function clearAllFilters() {
    // Reset search
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    
    // Reset price range
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        priceRange.value = 500000;
        const priceDisplay = document.getElementById('price-display');
        if (priceDisplay) {
            priceDisplay.textContent = '$500,000';
        }
    }
    
    // Reset category filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('filter-active'));
    const allBtn = document.querySelector('[data-category="all"]');
    if (allBtn) allBtn.classList.add('filter-active');
    
    // Reset sort
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = 'name';
    
    // Reset products
    filteredProducts = [...products];
    renderProducts();
}

function updateProductCount() {
    const productCount = document.getElementById('product-count');
    if (productCount) {
        productCount.textContent = filteredProducts.length;
    }
}

function loadMoreProducts() {
    // In a real application, this would load more products from the server
    // For now, we'll just show a message
    showNotification('All products are currently displayed', 'info');
}

// Bid Modal Functions
function openBidModal(product) {
    const modal = document.getElementById('bid-modal');
    const modalContent = document.getElementById('modal-content');
    
    if (!modal || !modalContent) return;
    
    const cartItem = cart.find(item => item.id === product.id);
    const userBid = cartItem ? cartItem.userBid : product.currentBid + 1000;
    
    modalContent.innerHTML = `
        <div class="mb-6">
            <img src="${product.image}" alt="${product.name}" class="w-full h-32 object-cover rounded-lg mb-4">
            <h4 class="font-display text-xl font-semibold text-deep-charcoal mb-2">${product.name}</h4>
            <p class="text-steel-blue text-sm mb-4">${product.description}</p>
            <div class="bg-light-gray rounded-lg p-4 mb-4">
                <div class="flex justify-between items-center mb-2">
                    <span class="text-sm text-steel-blue">Current Highest Bid:</span>
                    <span class="font-mono font-bold text-deep-charcoal">$${product.currentBid.toLocaleString()}</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-sm text-steel-blue">Time Remaining:</span>
                    <span class="font-mono font-bold text-industrial-orange">${product.timeRemaining}</span>
                </div>
            </div>
        </div>
        
        <div class="mb-6">
            <label class="block text-sm font-medium text-steel-blue mb-2">Your Bid Amount</label>
            <div class="relative">
                <span class="absolute left-3 top-1/2 transform -translate-y-1/2 text-steel-blue">$</span>
                <input type="number" id="bid-amount" value="${userBid}" min="${product.currentBid + 1000}" 
                       class="w-full pl-8 pr-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-industrial-orange focus:border-transparent font-mono text-lg">
            </div>
            <p class="text-xs text-steel-blue mt-1">Minimum bid: $${(product.currentBid + 1000).toLocaleString()}</p>
        </div>
        
        <div class="flex gap-3">
            <button id="cancel-bid" class="flex-1 bg-steel-blue hover:bg-deep-charcoal text-white py-3 px-4 rounded-lg font-semibold transition-colors">
                Cancel
            </button>
            <button id="submit-bid" class="flex-1 bg-industrial-orange hover:bg-warning-amber text-white py-3 px-4 rounded-lg font-semibold transition-colors">
                ${cartItem ? 'Update Bid' : 'Add to Cart'}
            </button>
        </div>
    `;
    
    // Show modal with animation
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    setTimeout(() => {
        const modalDialog = modal.querySelector('div > div');
        modalDialog.style.transform = 'scale(1)';
        modalDialog.style.opacity = '1';
    }, 10);
    
    // Add event listeners
    const cancelBtn = document.getElementById('cancel-bid');
    const submitBtn = document.getElementById('submit-bid');
    const bidAmount = document.getElementById('bid-amount');
    
    cancelBtn.addEventListener('click', closeBidModal);
    submitBtn.addEventListener('click', () => submitBid(product, bidAmount.value));
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeBidModal();
        }
    });
}

function closeBidModal() {
    const modal = document.getElementById('bid-modal');
    const modalDialog = modal.querySelector('div > div');
    
    modalDialog.style.transform = 'scale(0.95)';
    modalDialog.style.opacity = '0';
    
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 300);
}

function submitBid(product, bidAmount) {
    const amount = parseInt(bidAmount);
    const minBid = product.currentBid + 1000;
    
    if (amount < minBid) {
        showNotification(`Bid must be at least $${minBid.toLocaleString()}`, 'error');
        return;
    }
    
    // Add or update cart item
    const existingIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingIndex >= 0) {
        cart[existingIndex].userBid = amount;
        showNotification('Bid updated successfully!', 'success');
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            image: product.image,
            currentBid: product.currentBid,
            userBid: amount,
            timeRemaining: product.timeRemaining
        });
        showNotification('Product added to bidding cart!', 'success');
    }
    
    // Update localStorage
    localStorage.setItem('teknomak-cart', JSON.stringify(cart));
    
    // Update cart display
    updateCartDisplay();
    
    // Close modal
    closeBidModal();
    
    // Update product display if on products page
    if (document.getElementById('products-grid')) {
        renderProducts();
    }
}

// Shopping Cart Functions
function initializeCartSidebar() {
    const closeCartBtn = document.getElementById('close-cart');
    const cartOverlay = document.getElementById('cart-overlay');
    const toggleCartBtn = document.getElementById('toggle-cart');
    const submitAllBidsBtn = document.getElementById('submit-all-bids');
    
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCartSidebar);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartSidebar);
    }
    
    if (toggleCartBtn) {
        toggleCartBtn.addEventListener('click', openCartSidebar);
    }
    
    if (submitAllBidsBtn) {
        submitAllBidsBtn.addEventListener('click', submitAllBids);
    }
}

function openCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
        
        renderCartItems();
    }
}

function closeCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('active');
    }
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    const mobileCartCount = document.getElementById('mobile-cart-count');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center py-8">
                <svg class="w-16 h-16 text-steel-blue mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6"></path>
                </svg>
                <p class="text-steel-blue">No items in your bidding cart</p>
            </div>
        `;
        
        if (cartTotal) cartTotal.textContent = '$0';
        if (cartCount) cartCount.textContent = '0';
        if (mobileCartCount) mobileCartCount.textContent = '0';
        return;
    }
    
    let total = 0;
    
    cartItemsContainer.innerHTML = cart.map(item => {
        total += item.userBid;
        
        return `
            <div class="bg-light-gray rounded-lg p-4">
                <div class="flex items-start gap-4">
                    <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg flex-shrink-0">
                    <div class="flex-1 min-w-0">
                        <h4 class="font-semibold text-deep-charcoal mb-1 truncate">${item.name}</h4>
                        <div class="flex justify-between items-center mb-2">
                            <span class="text-sm text-steel-blue">Your Bid:</span>
                            <span class="font-mono font-bold text-industrial-orange">$${item.userBid.toLocaleString()}</span>
                        </div>
                        <div class="flex justify-between items-center text-xs text-steel-blue">
                            <span>Time Left: ${item.timeRemaining}</span>
                        </div>
                    </div>
                    <button class="text-error-red hover:text-deep-charcoal transition-colors remove-from-cart" data-product-id="${item.id}">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    // Add event listeners for remove buttons
    cartItemsContainer.querySelectorAll('.remove-from-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            removeFromCart(productId);
        });
    });
    
    if (cartTotal) cartTotal.textContent = `$${total.toLocaleString()}`;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    
    // Update localStorage
    localStorage.setItem('teknomak-cart', JSON.stringify(cart));
    
    // Update displays
    updateCartDisplay();
    renderCartItems();
    
    // Update products display if on products page
    if (document.getElementById('products-grid')) {
        renderProducts();
    }
    
    showNotification('Item removed from cart', 'info');
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const mobileCartCount = document.getElementById('mobile-cart-count');
    
    if (cart.length > 0) {
        if (cartCount) {
            cartCount.textContent = cart.length;
            cartCount.classList.remove('hidden');
        }
        if (mobileCartCount) {
            mobileCartCount.textContent = cart.length;
        }
    } else {
        if (cartCount) {
            cartCount.classList.add('hidden');
        }
        if (mobileCartCount) {
            mobileCartCount.textContent = '0';
        }
    }
}

function submitAllBids() {
    if (cart.length === 0) {
        showNotification('No bids to submit', 'error');
        return;
    }
    
    // Simulate bid submission
    showNotification('All bids submitted successfully!', 'success');
    
    // Clear cart after successful submission
    cart = [];
    localStorage.setItem('teknomak-cart', JSON.stringify(cart));
    updateCartDisplay();
    renderCartItems();
    
    // Close cart sidebar
    closeCartSidebar();
    
    // Update products display
    if (document.getElementById('products-grid')) {
        renderProducts();
    }
}

// Product Details
function showProductDetails(product) {
    // For now, we'll just show a notification
    // In a full implementation, this would open a detailed product modal
    showNotification(`Viewing details for ${product.name}`, 'info');
}

// Contact Form
function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
    
    // Reset form
    event.target.reset();
}

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300`;
    
    // Set colors based on type
    const colors = {
        success: 'bg-success-green text-white',
        error: 'bg-error-red text-white',
        warning: 'bg-warning-amber text-white',
        info: 'bg-steel-blue text-white'
    };
    
    notification.className += ` ${colors[type] || colors.info}`;
    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button class="ml-4 text-white hover:text-gray-200" onclick="this.parentElement.parentElement.remove()">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Close modal when clicking the close button
document.addEventListener('click', function(e) {
    if (e.target.id === 'close-modal') {
        closeBidModal();
    }
});

// Initialize close modal functionality for any modal close buttons
document.addEventListener('DOMContentLoaded', function() {
    const closeModalBtns = document.querySelectorAll('#close-modal');
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const modal = this.closest('.fixed');
            if (modal && modal.id === 'bid-modal') {
                closeBidModal();
            }
        });
    });
});

// Export functions for global access
window.TeknoMak = {
    openBidModal,
    closeBidModal,
    submitBid,
    openCartSidebar,
    closeCartSidebar,
    removeFromCart,
    showNotification
};