// Router.js - Central routing system for modular SPA
import { DashboardApp } from './DashboardApp.js';
import { ProductManagementApp } from './ProductManagementApp.js';
import { DataTablesApp } from './DataTablesApp.js';
import { NotificationsApp } from './NotificationsApp.js';
import { SettingsApp } from './SettingsApp.js';

class Router {
    constructor() {
        this.routes = {
            dashboard: DashboardApp,
            products: ProductManagementApp,
            tables: DataTablesApp,
            notifications: NotificationsApp,
            settings: SettingsApp
        };
        this.currentApp = null;
        this.init();
    }

    init() {
        // Handle browser back/forward buttons
        window.addEventListener('popstate', () => this.navigate());
        
        // Handle initial load
        this.navigate();
    }

    navigate(path = null) {
        // Get path from URL or parameter
        const currentPath = path || this.getPathFromURL();
        
        // Load the appropriate module
        this.loadModule(currentPath);
        
        // Update URL without page reload
        if (path) {
            window.history.pushState(null, '', `/${currentPath || 'dashboard'}`);
        }
    }

    getPathFromURL() {
        const hash = window.location.pathname.split('/').pop() || 'dashboard';
        return hash.replace('.html', '');
    }

    loadModule(moduleName) {
        const AppClass = this.routes[moduleName] || this.routes.dashboard;
        
        // Destroy previous app instance if exists
        if (this.currentApp && typeof this.currentApp.destroy === 'function') {
            this.currentApp.destroy();
        }

        // Clear app container
        const appContainer = document.getElementById('app');
        appContainer.innerHTML = '';

        // Initialize new app module
        this.currentApp = new AppClass();
        this.currentApp.render(appContainer);
        
        // Update active nav state
        this.updateActiveNav(moduleName);
    }

    updateActiveNav(moduleName) {
        document.querySelectorAll('.nav-icon').forEach(icon => {
            icon.classList.remove('active');
        });
        
        const mapping = {
            'dashboard': 0,
            'products': 2,
            'tables': 4,
            'notifications': 5,
            'settings': 7
        };
        
        const navIndex = mapping[moduleName];
        if (navIndex !== undefined) {
            const navIcons = document.querySelectorAll('.nav-icon');
            navIcons[navIndex]?.classList.add('active');
        }
    }

    // Public method for navigation from within modules
    static goTo(moduleName) {
        if (router) {
            router.navigate(moduleName);
        }
    }
}

// Initialize router and make it globally accessible
const router = new Router();
window.Router = Router;
window.router = router;

export { Router };
