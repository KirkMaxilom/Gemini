// modules/ProductManagementApp.js
import { AppBase } from '../classes/AppBase.js';
import { fetchProducts } from '../classes/ProductManagement.js';

export class ProductManagementApp extends AppBase {
    constructor() {
        super();
        this.products = [];
        this.filteredProducts = [];
    }

    buildDOM() {
        this.container.innerHTML = `
            <div class="sidebar">
                <div class="logo">
                    <div class="logo-icon"></div>
                </div>
                <a href="#" class="nav-icon" data-module="dashboard">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                    </svg>
                </a>
                <div class="nav-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                    </svg>
                </div>
                <a href="#" class="nav-icon active" data-module="products">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                    </svg>
                </a>
                <div class="nav-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                </div>
                <a href="#" class="nav-icon" data-module="tables">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                    </svg>
                </a>
                <a href="#" class="nav-icon" data-module="notifications">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                    </svg>
                </a>
                <div class="nav-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                </div>
                <a href="#" class="nav-icon" data-module="settings" style="margin-top: auto;">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                </a>
                <a href="/xampp/capstone/api/logout.php" class="nav-icon" title="Logout">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                    </svg>
                </a>
            </div>

            <div class="main-content">
                <div class="pm-header">
                    <h1 class="pm-title">Product Management</h1>
                    <p class="pm-subtitle">Manage your product inventory and details</p>
                </div>

                <div class="pm-controls">
                    <div class="pm-search-wrapper">
                        <input type="text" id="productSearch" placeholder="Search products by name or SKU..." class="pm-search-input">
                    </div>
                    <button class="pm-add-button" style="background-color: #4f46e5; color: white; padding: 12px 24px; border-radius: 8px; border: none; display: flex; align-items: center; font-size: 16px; font-weight: 500; cursor: pointer;">
                        <span>+ Add Product</span>
                    </button>
                </div>

                <div id="productGrid" class="pm-grid"></div>
                <div id="noProductsMessage" class="pm-no-products-message" style="display: none;">
                    <p>No products found</p>
                </div>

                <!-- Add Product Modal -->
                <div id="addProductModal" class="pm-modal-overlay" style="display: none;">
                    <div class="pm-modal">
                        <div class="pm-modal-header">
                            <h2 class="pm-modal-title">Add New Product</h2>
                            <button id="closeModalBtn" class="pm-modal-close-btn">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        </div>
                        <div class="pm-modal-content">
                            <div class="pm-grid-col-2">
                                <div class="pm-form-group">
                                    <label for="newProductName" class="pm-form-label">Product Name <span class="text-red-500">*</span></label>
                                    <input type="text" id="newProductName" placeholder="e.g., Jasmine Rice" class="pm-form-input">
                                </div>
                                <div class="pm-form-group">
                                    <label for="newProductSKU" class="pm-form-label">SKU <span class="text-red-500">*</span></label>
                                    <input type="text" id="newProductSKU" placeholder="e.g., JAS-001" class="pm-form-input">
                                </div>
                            </div>
                            <div class="pm-grid-col-2">
                                <div class="pm-form-group">
                                    <label for="newProductStock" class="pm-form-label">Stock Quantity (kg) <span class="text-red-500">*</span></label>
                                    <input type="number" id="newProductStock" placeholder="e.g., 150" class="pm-form-input">
                                </div>
                                <div class="pm-form-group">
                                    <label for="newProductPrice" class="pm-form-label">Unit Price (₱) <span class="text-red-500">*</span></label>
                                    <input type="number" id="newProductPrice" placeholder="e.g., 50" class="pm-form-input">
                                </div>
                            </div>
                            <div class="pm-form-group">
                                <label for="newProductCategory" class="pm-form-label">Category</label>
                                <select id="newProductCategory" class="pm-form-select">
                                    <option value="Rice">Rice</option>
                                    <option value="Premium">Premium</option>
                                    <option value="Organic">Organic</option>
                                </select>
                            </div>
                            <div class="pm-form-group">
                                <label for="newProductDescription" class="pm-form-label">Description</label>
                                <textarea id="newProductDescription" placeholder="Enter product description..." rows="4" class="pm-form-textarea"></textarea>
                            </div>
                        </div>
                        <div class="pm-modal-footer">
                            <button id="cancelAddProductBtn" class="pm-btn pm-btn-secondary">Cancel</button>
                            <button id="confirmAddProductBtn" class="pm-btn pm-btn-primary">Add Product</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    async attachEventListeners() {
        // Navigation
        this.container.querySelectorAll('[data-module]').forEach(navItem => {
            this.addEventListener(navItem, 'click', (e) => {
                e.preventDefault();
                const moduleName = navItem.dataset.module;
                this.navigateTo(moduleName);
            });
        });

        // Get elements
        this.productGrid = this.container.querySelector('#productGrid');
        this.searchInput = this.container.querySelector('#productSearch');
        this.noProductsMessage = this.container.querySelector('#noProductsMessage');
        this.addProductBtn = this.container.querySelector('.pm-add-button');
        this.modal = this.container.querySelector('#addProductModal');
        this.closeModalBtn = this.container.querySelector('#closeModalBtn');
        this.cancelAddProductBtn = this.container.querySelector('#cancelAddProductBtn');
        this.confirmAddProductBtn = this.container.querySelector('#confirmAddProductBtn');
        
        this.newProductName = this.container.querySelector('#newProductName');
        this.newProductSKU = this.container.querySelector('#newProductSKU');
        this.newProductStock = this.container.querySelector('#newProductStock');
        this.newProductPrice = this.container.querySelector('#newProductPrice');
        this.newProductCategory = this.container.querySelector('#newProductCategory');
        this.newProductDescription = this.container.querySelector('#newProductDescription');

        // Load data
        await this.loadData();

        // Event listeners
        if (this.addProductBtn) {
            this.addEventListener(this.addProductBtn, 'click', () => this.openModal());
        }
        if (this.closeModalBtn) {
            this.addEventListener(this.closeModalBtn, 'click', () => this.closeModal());
        }
        if (this.cancelAddProductBtn) {
            this.addEventListener(this.cancelAddProductBtn, 'click', () => this.closeModal());
        }
        if (this.confirmAddProductBtn) {
            this.addEventListener(this.confirmAddProductBtn, 'click', () => this.confirmAddProduct());
        }
        if (this.searchInput) {
            this.addEventListener(this.searchInput, 'input', (e) => this.filterProducts(e.target.value));
        }
        
        // Close modal when clicking outside
        if (this.modal) {
            this.addEventListener(this.modal, 'click', (e) => {
                if (e.target === this.modal) {
                    this.closeModal();
                }
            });
        }
    }

    async loadData() {
        this.products = await fetchProducts();
        this.filteredProducts = this.products;
        this.renderProducts();
    }

    renderProducts() {
        this.productGrid.innerHTML = '';
        if (this.filteredProducts.length === 0) {
            this.noProductsMessage.style.display = 'block';
            this.productGrid.style.display = 'none';
        } else {
            this.noProductsMessage.style.display = 'none';
            this.productGrid.style.display = 'grid';
        }

        this.filteredProducts.forEach(product => {
            const card = this.createProductCard(product);
            this.productGrid.appendChild(card);
        });
    }

    filterProducts(searchTerm) {
        const term = searchTerm.toLowerCase();
        this.filteredProducts = this.products.filter(p =>
            p.name.toLowerCase().includes(term) ||
            p.sku.toLowerCase().includes(term)
        );
        this.renderProducts();
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'pm-card';
        card.dataset.id = product.id;

        const statusColorClass = this.getStatusColor(product.status);

        card.innerHTML = `
            <div class="pm-card-header">
                <div>
                    <h3 class="pm-card-title">${product.name}</h3>
                    <p class="pm-card-sku">${product.sku}</p>
                </div>
                <span class="pm-status-badge ${statusColorClass}">${product.status}</span>
            </div>
            <p class="pm-card-description">${product.description}</p>
            <div class="pm-card-details">
                <div>
                    <p class="pm-card-detail-label">Stock</p>
                    <p class="pm-card-detail-value">${product.stock}${product.unit || ''}</p>
                </div>
                <div>
                    <p class="pm-card-detail-label">Price</p>
                    <p class="pm-card-detail-value">₱${product.price}</p>
                </div>
                <div>
                    <p class="pm-card-detail-label">Category</p>
                    <p class="pm-card-detail-value">${product.category}</p>
                </div>
            </div>
            <div class="pm-card-actions">
                <button class="pm-action-btn pm-edit-btn">
                    <span>Edit</span>
                </button>
                <button class="pm-action-btn pm-delete-btn">
                    <span>Delete</span>
                </button>
            </div>
        `;
        return card;
    }

    getStatusColor(status) {
        switch (status) {
            case 'in stock':
                return 'status-green';
            case 'low stock':
                return 'status-orange';
            case 'out of stock':
                return 'status-red';
            default:
                return 'status-gray';
        }
    }

    openModal() {
        if (this.modal) {
            this.modal.style.display = 'flex';
        }
    }

    closeModal() {
        if (this.modal) {
            this.modal.style.display = 'none';
        }
        this.clearForm();
    }
    
    clearForm() {
        this.newProductName.value = '';
        this.newProductSKU.value = '';
        this.newProductStock.value = '';
        this.newProductPrice.value = '';
        this.newProductCategory.value = 'Rice';
        this.newProductDescription.value = '';
    }

    async confirmAddProduct() {
        const newProduct = {
            name: this.newProductName.value.trim(),
            sku: this.newProductSKU.value.trim(),
            stock: this.newProductStock.value,
            price: this.newProductPrice.value,
            category: this.newProductCategory.value,
            description: this.newProductDescription.value.trim()
        };

        if (!newProduct.name || !newProduct.sku || newProduct.stock === '' || newProduct.price === '') {
            alert('Please fill in all required fields.');
            return;
        }

        try {
            const response = await fetch('api/add_product.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newProduct)
            });

            const result = await response.json();

            if (result.success) {
                alert(result.message);
                this.closeModal();
                this.loadData();
            } else {
                alert(`Error: ${result.message}`);
            }
        } catch (error) {
            console.error('Failed to add product:', error);
            alert('An error occurred while adding the product.');
        }
    }
}
