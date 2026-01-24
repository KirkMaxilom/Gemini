// DashboardApp.js - Modular Dashboard Module
import { AppBase } from '../classes/AppBase.js';
import { Card } from '../classes/Card.js';
import { Product, fetchProducts } from '../classes/Products.js';
import { Transaction, fetchTransactions } from '../classes/Transactions.js';

async function fetchRevenue() {
    try {
        const response = await fetch('api/get_revenue.php');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const responseText = await response.text();
        try {
            const data = JSON.parse(responseText);
            return data.total_revenue ?? 0;
        } catch (err) {
            console.error('Error parsing revenue JSON:', err);
            console.error('Received non-JSON response for revenue:', responseText);
            return 0;
        }
    } catch (err) {
        console.error('Error fetching revenue:', err);
        return 0;
    }
}

export class DashboardApp extends AppBase {
    constructor() {
        super();
        this.cards = [
            new Card('Total Revenue', '₱0'),
            new Card('Stock Level', '85%'),
            new Card('Quick Actions', '<button id="recordSaleBtn" class="action-btn">Record New Sale</button>')
        ];
        this.products = [];
        this.transactions = [];
        this.loadData();
    }

    buildDOM() {
        // Create sidebar
        const sidebarHTML = `
            <div class="sidebar">
                <div class="logo">
                    <div class="logo-icon"></div>
                </div>
                
                <a href="#" class="nav-icon active" data-module="dashboard">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                    </svg>
                </a>
                
                <div class="nav-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                    </svg>
                </div>
                
                <a href="#" class="nav-icon" data-module="products">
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
                <div class="header">
                    <h1>Admin Dashboard</h1>
                    <p>Welcome back!</p>
                </div>

                <div class="dashboard-grid">
                    <div class="card">
                        <div class="card-header">
                            <span class="card-title">Total Revenue</span>
                            <div class="card-icon icon-blue">
                                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                                </svg>
                            </div>
                        </div>
                        <div class="card-value">₱0</div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <span class="card-title">Stock Level</span>
                            <div class="card-icon icon-purple">
                                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                                </svg>
                            </div>
                        </div>
                        <div class="card-value">85%</div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <span class="card-title">Quick Actions</span>
                            <div class="card-icon icon-green">
                                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                                </svg>
                            </div>
                        </div>
                        <div class="card-value"><button id="recordSaleBtn" class="action-btn">Record New Sale</button></div>
                    </div>
                </div>

                <div class="content-section">
                    <div class="section-container">
                        <h3>Recent Products</h3>
                        <div id="productsContainer"></div>
                    </div>
                    <div class="section-container">
                        <h3>Recent Transactions</h3>
                        <div id="transactionsContainer"></div>
                    </div>
                </div>
            </div>
        `;

        this.container.innerHTML = sidebarHTML;
    }

    async attachEventListeners() {
        // Navigation listeners
        this.container.querySelectorAll('[data-module]').forEach(navItem => {
            this.addEventListener(navItem, 'click', (e) => {
                e.preventDefault();
                const moduleName = navItem.dataset.module;
                this.navigateTo(moduleName);
            });
        });

        // Load data
        await this.loadData();

        // Record sale button
        const recordSaleBtn = this.container.querySelector('#recordSaleBtn');
        if (recordSaleBtn) {
            this.addEventListener(recordSaleBtn, 'click', () => this.recordNewSale());
        }
    }

    async loadData() {
        const revenue = await fetchRevenue();
        this.cards[0].value = `₱${new Intl.NumberFormat('en-US').format(revenue)}`;
        this.renderCards();

        this.products = await fetchProducts();
        this.transactions = await fetchTransactions();
        this.renderProducts();
        this.renderTransactions();
    }

    renderCards() {
        const cardElements = this.container.querySelectorAll('.card-value');
        if (cardElements[0]) {
            cardElements[0].textContent = this.cards[0].value;
        }
    }

    renderProducts() {
        const container = this.container.querySelector('#productsContainer');
        if (!container) return;
        container.innerHTML = '';

        if (this.products.length === 0) {
            container.innerHTML = '<div class="no-data-message">No products to display.</div>';
            return;
        }

        this.products.forEach(product => {
            const div = document.createElement('div');
            div.className = 'product-item';
            div.innerHTML = `
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-type">${product.type}</div>
                </div>
                <div class="product-details">
                    <div class="product-quantity">${product.quantity}</div>
                    <div class="product-price">${product.price}</div>
                </div>
            `;
            container.appendChild(div);
        });
    }

    renderTransactions() {
        const container = this.container.querySelector('#transactionsContainer');
        if (!container) return;
        container.innerHTML = '';

        if (this.transactions.length === 0) {
            container.innerHTML = '<div class="no-data-message">No transactions to display.</div>';
            return;
        }

        this.transactions.forEach(tx => {
            const div = document.createElement('div');
            div.className = 'transaction-item';
            div.innerHTML = `
                <div class="transaction-info">
                    <div class="transaction-name">${tx.name}</div>
                    <div class="transaction-meta">${tx.meta}</div>
                </div>
                <div class="transaction-amount">${tx.amount}</div>
            `;
            container.appendChild(div);
        });
    }

    recordNewSale() {
        alert('Record New Sale clicked!\n\nThis will open your sales form.');
    }
}
