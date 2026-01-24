// modules/NotificationsApp.js
import { AppBase } from '../classes/AppBase.js';
import { Notifications } from '../classes/Notifications.js';

export class NotificationsApp extends AppBase {
    constructor() {
        super();
        this.notificationsService = new Notifications();
        this.currentFilter = 'all';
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
                <a href="#" class="nav-icon" data-module="tables">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                    </svg>
                </a>
                <a href="#" class="nav-icon active" data-module="notifications">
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
                <div class="notifications-container">
                    <!-- Header -->
                    <div class="notifications-header">
                        <h1 class="notifications-title">Notifications</h1>
                        <p><span id="unread-count-header">0</span> unread notifications</p>
                    </div>

                    <!-- Action Bar -->
                    <div class="action-bar">
                        <div class="filters">
                            <button id="filter-all" class="filter-btn active">All</button>
                            <button id="filter-unread" class="filter-btn">Unread</button>
                        </div>
                        <button id="mark-all-read-btn" class="mark-all-btn">Mark all as read</button>
                    </div>

                    <!-- Notifications List -->
                    <div id="notifications-list" class="notifications-list"></div>

                    <!-- Empty State -->
                    <div id="empty-state" class="empty-state" style="display: none;">
                        <div class="empty-state-icon">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                        </div>
                        <p>No notifications</p>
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

        // Filter buttons
        const filterAllBtn = this.container.querySelector('#filter-all');
        const filterUnreadBtn = this.container.querySelector('#filter-unread');
        if (filterAllBtn) {
            this.addEventListener(filterAllBtn, 'click', () => this.setFilter('all'));
        }
        if (filterUnreadBtn) {
            this.addEventListener(filterUnreadBtn, 'click', () => this.setFilter('unread'));
        }

        // Mark all as read
        const markAllReadBtn = this.container.querySelector('#mark-all-read-btn');
        if (markAllReadBtn) {
            this.addEventListener(markAllReadBtn, 'click', () => this.markAllAsRead());
        }

        // Load notifications
        await this.loadNotifications();
    }

    async loadNotifications() {
        await this.notificationsService.fetchNotifications();
        this.renderNotifications();
    }

    setFilter(filter) {
        this.currentFilter = filter;
        this.container.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        this.container.querySelector(`#filter-${filter}`).classList.add('active');
        this.renderNotifications();
    }

    renderNotifications() {
        const container = this.container.querySelector('#notifications-list');
        const emptyState = this.container.querySelector('#empty-state');
        const unreadCountHeader = this.container.querySelector('#unread-count-header');
        
        if (!container) return;
        
        container.innerHTML = '';

        let notifications = this.notificationsService.notifications;
        
        if (this.currentFilter === 'unread') {
            notifications = notifications.filter(n => !n.is_read);
        }

        if (notifications.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';

        // Update unread count
        const unreadCount = this.notificationsService.notifications.filter(n => !n.is_read).length;
        if (unreadCountHeader) {
            unreadCountHeader.textContent = unreadCount;
        }

        notifications.forEach(notification => {
            const notifEl = document.createElement('div');
            notifEl.className = `notification-item notification-${notification.type}`;
            if (notification.is_read) {
                notifEl.classList.add('read');
            }

            notifEl.innerHTML = `
                <div class="notification-content">
                    <h4 class="notification-title">${notification.title}</h4>
                    <p class="notification-message">${notification.message || ''}</p>
                    <span class="notification-time">${new Date(notification.created_at).toLocaleString()}</span>
                </div>
                <div class="notification-actions">
                    <button class="notification-close" data-id="${notification.id}">×</button>
                </div>
            `;

            const closeBtn = notifEl.querySelector('.notification-close');
            if (closeBtn) {
                this.addEventListener(closeBtn, 'click', (e) => {
                    e.preventDefault();
                    this.deleteNotification(notification.id);
                });
            }

            container.appendChild(notifEl);
        });
    }

    async markAllAsRead() {
        await this.notificationsService.markAllAsRead();
        this.renderNotifications();
    }

    async deleteNotification(id) {
        await this.notificationsService.deleteNotification(id);
        this.renderNotifications();
    }
}