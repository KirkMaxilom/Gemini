// modules/DataTablesApp.js

class DataTablesApp {
    constructor() {
        this.data = {
            sales: [],
            inventory: [],
            transactions: []
        };
        this.activeTab = 'sales';
        this.searchTerm = '';

        this.tabsContainer = document.getElementById('tabsContainer');
        this.tableHead = document.getElementById('dt-table-head');
        this.tableBody = document.getElementById('dt-table-body');
        this.searchInput = document.getElementById('dtSearchInput');
        this.recordCount = document.querySelector('.dt-record-count');

        this.headers = {
            sales: ['Sale ID', 'Product', 'Quantity', 'Unit Price', 'Total', 'Date', 'Customer'],
            inventory: ['SKU', 'Product', 'Stock', 'Unit Price', 'Total Value', 'Status', 'Last Updated'],
            transactions: ['Transaction ID', 'Type', 'Product', 'Amount', 'Payment Method', 'Date & Time', 'Status']
        };

        this.init();
    }

    async init() {
        await this.loadAllData();
        this.render();
        this.initEventListeners();
    }

    async loadAllData() {
        const [sales, inventory, transactions] = await Promise.all([
            this.fetchData('api/get_sales_data.php'),
            this.fetchData('api/get_inventory_data.php'),
            this.fetchData('api/get_transactions_data.php')
        ]);
        this.data.sales = sales;
        this.data.inventory = inventory;
        this.data.transactions = transactions;
    }

    async fetchData(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            return await response.json();
        } catch (error) {
            console.error(`Could not fetch data from ${url}:`, error);
            return [];
        }
    }
    
    render() {
        this.renderTableHead();
        this.renderTableBody();
        this.updateRecordCount();
    }

    renderTableHead() {
        this.tableHead.innerHTML = '';
        const headerRow = document.createElement('tr');
        this.headers[this.activeTab].forEach(headerText => {
            const th = document.createElement('th');
            th.textContent = headerText;
            headerRow.appendChild(th);
        });
        this.tableHead.appendChild(headerRow);
    }

    renderTableBody() {
        this.tableBody.innerHTML = '';
        const currentData = this.data[this.activeTab];
        const filteredData = this.getFilteredData(currentData);

        if (filteredData.length === 0) {
            const tr = document.createElement('tr');
            const td = document.createElement('td');
            td.colSpan = this.headers[this.activeTab].length;
            td.textContent = 'No records found.';
            td.style.textAlign = 'center';
            td.style.padding = '20px';
            tr.appendChild(td);
            this.tableBody.appendChild(tr);
            return;
        }
        
        filteredData.forEach(row => {
            const tr = document.createElement('tr');
            Object.values(row).forEach(cellData => {
                const td = document.createElement('td');
                td.textContent = cellData;
                tr.appendChild(td);
            });
            this.tableBody.appendChild(tr);
        });
    }
    
    getFilteredData(data) {
        if (!this.searchTerm) {
            return data;
        }
        const lowerCaseSearchTerm = this.searchTerm.toLowerCase();
        return data.filter(row => 
            Object.values(row).some(value => 
                String(value).toLowerCase().includes(lowerCaseSearchTerm)
            )
        );
    }
    
    updateRecordCount() {
        const currentData = this.data[this.activeTab];
        const filteredData = this.getFilteredData(currentData);
        this.recordCount.textContent = `Showing ${filteredData.length} of ${currentData.length} records`;
    }

    initEventListeners() {
        this.tabsContainer.addEventListener('click', (e) => {
            if (e.target.matches('.dt-tab-button')) {
                const tabName = e.target.dataset.tab;
                if (tabName !== this.activeTab) {
                    this.activeTab = tabName;
                    this.searchInput.value = '';
                    this.searchTerm = '';
                    
                    this.tabsContainer.querySelector('.active').classList.remove('active');
                    e.target.classList.add('active');

                    this.render();
                }
            }
        });
        
        this.searchInput.addEventListener('input', (e) => {
            this.searchTerm = e.target.value;
            this.renderTableBody();
            this.updateRecordCount();
        });
    }
}

window.addEventListener('DOMContentLoaded', () => {
    new DataTablesApp();
});
