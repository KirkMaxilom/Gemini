// modules/ProductManagementApp.js
import { fetchProducts } from '../classes/ProductManagement.js';

class ProductManagementApp {
    constructor() {
        this.products = [];
        this.filteredProducts = [];

        // Main page elements
        this.productGrid = document.getElementById('productGrid');
        this.searchInput = document.getElementById('productSearch');
        this.noProductsMessage = document.getElementById('noProductsMessage');
        this.addProductBtn = document.querySelector('.pm-add-button');

        // Modal elements
        this.modal = document.getElementById('addProductModal');
        this.closeModalBtn = document.getElementById('closeModalBtn');
        this.cancelAddProductBtn = document.getElementById('cancelAddProductBtn');
        this.confirmAddProductBtn = document.getElementById('confirmAddProductBtn');
        
        // Form input elements
        this.newProductName = document.getElementById('newProductName');
        this.newProductSKU = document.getElementById('newProductSKU');
        this.newProductStock = document.getElementById('newProductStock');
        this.newProductPrice = document.getElementById('newProductPrice');
        this.newProductCategory = document.getElementById('newProductCategory');
        this.newProductDescription = document.getElementById('newProductDescription');

        this.init();
    }

    async init() {
        await this.loadData();
        this.initEventListeners();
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
                    <p class="pm-card-detail-value">${product.stock}${product.unit}</p>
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

    initEventListeners() {
        this.searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            this.filteredProducts = this.products.filter(p =>
                p.name.toLowerCase().includes(searchTerm) ||
                p.sku.toLowerCase().includes(searchTerm)
            );
            this.renderProducts();
        });

        this.productGrid.addEventListener('click', (e) => {
            if (e.target.closest('.pm-delete-btn')) {
                const card = e.target.closest('.pm-card');
                const productId = card.dataset.id;
                if (confirm('Are you sure you want to delete this product?')) {
                    this.deleteProduct(productId);
                }
            }
        });

        // Modal event listeners
        this.addProductBtn.addEventListener('click', () => this.openModal());
        this.closeModalBtn.addEventListener('click', () => this.closeModal());
        this.cancelAddProductBtn.addEventListener('click', () => this.closeModal());
        this.confirmAddProductBtn.addEventListener('click', () => this.addProduct());
    }
    
    openModal() {
        this.modal.style.display = 'flex';
    }

    closeModal() {
        this.modal.style.display = 'none';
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

    async addProduct() {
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
                this.loadData(); // Refresh the product list
            } else {
                alert(`Error: ${result.message}`);
            }
        } catch (error) {
            console.error('Failed to add product:', error);
            alert('An error occurred while adding the product.');
        }
    }

    deleteProduct(id) {
        // For now, just remove from the UI.
        // Later, this will involve an API call to the backend.
        this.products = this.products.filter(p => p.id != id);
        this.filteredProducts = this.filteredProducts.filter(p => p.id != id);
        this.renderProducts();
        alert(`Product with ID: ${id} deleted.`);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    new ProductManagementApp();
});
