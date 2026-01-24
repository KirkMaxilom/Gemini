// AppBase.js - Base class for all modular apps
export class AppBase {
    constructor() {
        this.container = null;
        this.eventListeners = [];
    }

    /**
     * Render the app into a container
     * @param {HTMLElement} container - The DOM element to render into
     */
    render(container) {
        this.container = container;
        this.buildDOM();
        this.attachEventListeners();
    }

    /**
     * Build the DOM structure (override in subclasses)
     */
    buildDOM() {
        throw new Error('buildDOM() must be implemented in subclass');
    }

    /**
     * Attach event listeners (override in subclasses)
     */
    attachEventListeners() {
        // Override in subclasses
    }

    /**
     * Add an event listener that will be cleaned up on destroy
     */
    addEventListener(element, event, handler) {
        if (element) {
            element.addEventListener(event, handler);
            this.eventListeners.push({ element, event, handler });
        }
    }

    /**
     * Cleanup when switching modules
     */
    destroy() {
        // Remove all event listeners
        this.eventListeners.forEach(({ element, event, handler }) => {
            element.removeEventListener(event, handler);
        });
        this.eventListeners = [];
        
        // Clear container
        if (this.container) {
            this.container.innerHTML = '';
        }
    }

    /**
     * Navigate to another module
     */
    navigateTo(moduleName) {
        window.Router?.goTo(moduleName);
    }
}
