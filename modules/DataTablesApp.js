// modules/DataTablesApp.js
import { AppBase } from '../classes/AppBase.js';

export class DataTablesApp extends AppBase {
    constructor() {
        super();
        this.activeTab = 'sales';
        this.data = {
            sales: [],
            inventory: [],
            transactions: []
        };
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
                <a href="#" class="nav-icon active" data-module="tables">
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
                <div class="dt-header">
                    <h1 class="dt-title">Data Tables</h1>
                    <p class="dt-subtitle">View and export your business data</p>
                </div>

                <div class="dt-controls">
                    <div id="tabsContainer" class="dt-tabs">
                        <button class="dt-tab-button active" data-tab="sales">Sales</button>
                        <button class="dt-tab-button" data-tab="inventory">Inventory</button>
                        <button class="dt-tab-button" data-tab="transactions">Transactions</button>
                    </div>
                    <div class="dt-export-buttons">
                        <button class="dt-export-btn excel"><span>Export Excel</span></button>
                        <button class="dt-export-btn pdf"><span>Export PDF</span></button>
                    </div>
                </div>

                <div class="dt-search-bar">
                    <input type="text" id="dtSearchInput" placeholder="Search records..." class="dt-search-input">
                </div>

                <div class="dt-table-container">
                    <table class="dt-table">
                        <thead id="dt-table-head"></thead>
                        <tbody id="dt-table-body"></tbody>
                    </table>
                </div>
                <div class="dt-pagination" id="dt-pagination">
                    <p class="dt-record-count">Showing 0 of 0 records</p>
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

        // Tab switching
        this.container.querySelectorAll('.dt-tab-button').forEach(tab => {
            this.addEventListener(tab, 'click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Load data
        await this.loadAllData();
        this.renderTable();
    }

    async loadAllData() {
        try {
            const [sales, inventory, transactions] = await Promise.all([
                this.fetchData('api/get_sales_data.php'),
                this.fetchData('api/get_inventory_data.php'),
                this.fetchData('api/get_transactions_data.php')
            ]);
            this.data.sales = sales || [];
            this.data.inventory = inventory || [];
            this.data.transactions = transactions || [];
        } catch (err) {
            console.error('Error loading data:', err);
        }
    }

    async fetchData(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            return await response.json();
        } catch (error) {
            console.error(`Error fetching from ${url}:`, error);
            return [];
        }
    }

    switchTab(tabName) {
        this.activeTab = tabName;
        this.container.querySelectorAll('.dt-tab-button').forEach(t => t.classList.remove('active'));
        this.container.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        this.renderTable();
    }

    renderTable() {
        const headers = {
            sales: ['Sale ID', 'Product', 'Quantity', 'Unit Price', 'Total', 'Date'],
            inventory: ['SKU', 'Product', 'Stock', 'Unit Price', 'Total Value', 'Status'],
            transactions: ['ID', 'Type', 'Product', 'Amount', 'Payment Method', 'Date']
        };

        const headRow = this.container.querySelector('#dt-table-head');
        const bodyRow = this.container.querySelector('#dt-table-body');
        
        headRow.innerHTML = '';
        bodyRow.innerHTML = '';

        // Render headers
        const headerCells = headers[this.activeTab] || [];
        headerCells.forEach(header => {
            const th = document.createElement('th');
            th.textContent = header;
            headRow.appendChild(th);
        });

        // Render body
        const data = this.data[this.activeTab] || [];
        data.forEach(row => {
            const tr = document.createElement('tr');
            Object.values(row).forEach(cell => {
                const td = document.createElement('td');
                td.textContent = cell;
                tr.appendChild(td);
            });
            bodyRow.appendChild(tr);
        });

        const recordCount = this.container.querySelector('.dt-record-count');
        recordCount.textContent = `${data.length} records`;
    }
}
