// DashboardApp.js
import { Sidebar } from '../classes/Sidebar.js';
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

export class DashboardApp {
    constructor() {
        this.sidebar = new Sidebar();
        this.cards = [
            new Card('Total Revenue', '₱0'),
            new Card('Stock Level', '85%'),
            new Card('Quick Actions', '<button id="recordSaleBtn" class="action-btn">Record New Sale</button>')
        ];
        this.products = [];
        this.transactions = [];
        this.initEventListeners();
        this.loadData();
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
        const cardElements = document.querySelectorAll('.card-value');
        this.cards.forEach((card, index) => {
            if (cardElements[index]) {
                if (card.title === 'Quick Actions') {
                    cardElements[index].innerHTML = card.value;
                } else {
                    cardElements[index].textContent = card.value;
                }
            }
        });

        const recordSaleBtn = document.getElementById('recordSaleBtn');
        if (recordSaleBtn) {
            recordSaleBtn.addEventListener('click', () => this.recordNewSale());
        }
    }

    renderProducts() {
        const productsSection = document.querySelector('.content-section > div:first-child');
        if (!productsSection) return;
        // Remove old product items
        productsSection.querySelectorAll('.product-item, .no-data-message').forEach(e => e.remove());

        if (this.products.length === 0) {
            const noDataMessage = document.createElement('div');
            noDataMessage.className = 'no-data-message';
            noDataMessage.textContent = 'No products to display.';
            productsSection.appendChild(noDataMessage);
            return;
        }

        // Insert new product items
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
            productsSection.appendChild(div);
        });
    }

    renderTransactions() {
        const transactionsSection = document.querySelector('.content-section > div:last-child');
        if (!transactionsSection) return;
        // Remove old transaction items
        transactionsSection.querySelectorAll('.transaction-item, .no-data-message').forEach(e => e.remove());

        if (this.transactions.length === 0) {
            const noDataMessage = document.createElement('div');
            noDataMessage.className = 'no-data-message';
            noDataMessage.textContent = 'No transactions to display.';
            transactionsSection.appendChild(noDataMessage);
            return;
        }

        // Insert new transaction items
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
            transactionsSection.appendChild(div);
        });
    }

    initEventListeners() {
        document.querySelectorAll('.nav-icon').forEach(icon => {
            icon.addEventListener('click', function() {
                document.querySelectorAll('.nav-icon').forEach(i => i.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    recordNewSale() {
        alert('Record New Sale clicked!\n\nThis will open your sales form.');
    }
}

// Initialize the dashboard app
window.addEventListener('DOMContentLoaded', () => {
    new DashboardApp();
});
