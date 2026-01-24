# Modular SPA Architecture - Quick Start Guide

## What Changed & Why

Your frontend is now a **Single Page Application (SPA)** with proper modular routing. Instead of separate HTML files, everything loads from **one entry point**.

### Before
- `Dashboard.html`, `ProductManagement.html`, `Notifications.html` (separate files)
- Each click = full page reload
- No shared state between pages
- Hard to maintain consistency

### After
- Single `index.html` entry point
- Module switching happens **without page reloads**
- Shared routing system
- Clean module structure

---

## File Structure

```
capstone/
├── index.html                    ← NEW: Main entry point (replaces Dashboard.html)
├── classes/
│   ├── AppBase.js               ← NEW: Base class for all modules
│   ├── Sidebar.js
│   ├── Card.js
│   └── [other classes...]
├── modules/
│   ├── Router.js                ← NEW: Central routing system
│   ├── DashboardApp.js           (UPDATED: Now extends AppBase)
│   ├── ProductManagementApp.js   (UPDATED: Now extends AppBase)
│   ├── DataTablesApp.js          (UPDATED: Now extends AppBase)
│   └── NotificationsApp.js       (UPDATED: Now extends AppBase)
└── [other files...]
```

---

## How to Use

### 1. **Start Your App**
Instead of opening `Dashboard.html`, open **`index.html`** in your browser.

```
http://localhost/xampp/capstone/index.html
```

### 2. **Navigate Between Modules**
Click the sidebar icons to switch between sections:
- Dashboard → Home page
- Products → Product management
- Tables → Data tables view
- Notifications → Notifications center

**No page reload!** Just clean module switching.

### 3. **URL Navigation**
The router supports direct URL navigation:
```
http://localhost/xampp/capstone/
http://localhost/xampp/capstone/dashboard
http://localhost/xampp/capstone/products
http://localhost/xampp/capstone/tables
http://localhost/xampp/capstone/notifications
```

---

## How It Works (Technical)

### Router.js - The Brain
The `Router` class manages all module switching:

```javascript
Router.navigate('products')  // Switch to products module
Router.goTo('dashboard')     // Global navigation
```

### AppBase.js - Base Module Class
All app modules extend this base class:

```javascript
export class ProductManagementApp extends AppBase {
    buildDOM() {
        // Create HTML structure
    }
    
    attachEventListeners() {
        // Setup event handlers
    }
    
    destroy() {
        // Cleanup on module switch (automatic)
    }
}
```

### Module Lifecycle
1. **buildDOM()** → Creates HTML
2. **attachEventListeners()** → Adds event handlers
3. **destroy()** → Cleanup when switching modules

---

## Adding New Modules

To add a new page/feature:

### 1. Create the Module Class
```javascript
// modules/MyNewApp.js
import { AppBase } from '../classes/AppBase.js';

export class MyNewApp extends AppBase {
    buildDOM() {
        this.container.innerHTML = `
            <!-- Your HTML here -->
        `;
    }
    
    attachEventListeners() {
        // Setup listeners
        // Remember to use this.addEventListener() for cleanup
    }
}
```

### 2. Register in Router
```javascript
// In modules/Router.js, add to routes object:
this.routes = {
    dashboard: DashboardApp,
    products: ProductManagementApp,
    tables: DataTablesApp,
    notifications: NotificationsApp,
    mynewtab: MyNewApp,  // ← Add here
};
```

### 3. Add Navigation Link
Add a button/icon in the sidebar with `data-module="mynewtab"`.

---

## Key Features

✅ **No Full Page Reloads** - Smooth transitions between modules  
✅ **Automatic Cleanup** - Event listeners removed when switching  
✅ **Browser History** - Back/forward buttons work correctly  
✅ **Modular Code** - Each feature in its own file  
✅ **Centralized Routing** - Easy to add new pages  
✅ **State Management** - Pass data between modules via Router  

---

## Debugging

### Check Active Module
```javascript
console.log(window.router.currentApp)  // View active module
```

### View Router Instance
```javascript
window.Router.goTo('dashboard')  // Force navigation
```

### Monitor Routing
Open DevTools → Application tab → Check `window.router` object

---

## Migration Checklist

- ✅ Created `index.html` (main entry point)
- ✅ Created `Router.js` (centralized routing)
- ✅ Created `AppBase.js` (module base class)
- ✅ Updated `DashboardApp.js` to modular structure
- ✅ Updated `ProductManagementApp.js` to modular structure
- ✅ Updated `DataTablesApp.js` to modular structure
- ✅ Updated `NotificationsApp.js` to modular structure

**Old Files (can be deleted):**
- Dashboard.html
- ProductManagement.html
- DataTables.html
- Notifications.html
- Archive.html

---

## Next Steps

1. Test module switching in `index.html`
2. Verify all API calls work correctly
3. Add any missing navigation links
4. Customize module styles as needed
5. Add new modules following the pattern above

---

## Support

Each module is self-contained and follows the same pattern. Need help? Check:
- `DashboardApp.js` - Simple example
- `ProductManagementApp.js` - Complex example with forms
- `AppBase.js` - Base class documentation
