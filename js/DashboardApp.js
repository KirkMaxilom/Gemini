// DashboardApp.js
import { Sidebar } from './Sidebar.js';
import { Card } from './Card.js';

export class DashboardApp {
    constructor() {
        this.sidebar = new Sidebar();
        this.cards = [
            new Card('Total Revenue', '₱45,230', '+12%', 'icon-blue'),
            new Card('Stock Level', '85%', '', 'icon-purple')
        ];
        this.initEventListeners();
    }

    initEventListeners() {
        document.querySelectorAll('.nav-icon').forEach(icon => {
            icon.addEventListener('click', function() {
                document.querySelectorAll('.nav-icon').forEach(i => i.classList.remove('active'));
                this.classList.add('active');
            });
        });
        const saleBtn = document.querySelector('.action-btn');
        if (saleBtn) {
            saleBtn.addEventListener('click', this.recordNewSale);
        }
    }

    recordNewSale() {
        alert('Record New Sale clicked!\n\nThis will open your sales form.');
    }
}

// Initialize the dashboard app
window.addEventListener('DOMContentLoaded', () => {
    new DashboardApp();
});
