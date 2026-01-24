export class Notifications {
    constructor() {
        this.listElement = document.getElementById('notifications-list');
        this.emptyStateElement = document.getElementById('empty-state');
        this.unreadCountHeaderElement = document.getElementById('unread-count-header');
        this.unreadCountBubbleElement = document.getElementById('unread-count-bubble');
        
        this.allNotifications = [];
        this.currentFilter = 'all'; // 'all' or 'unread'
    }

    async fetchNotifications() {
        try {
            const response = await fetch('api/get_notifications.php');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();

            if (result.success) {
                this.allNotifications = result.data;
                this.render();
            } else {
                console.error('Failed to fetch notifications:', result.error);
            }
        } catch (error) {
            console.error('Error fetching notifications:', error);
            this.listElement.innerHTML = '<p>Error loading notifications. Please try again later.</p>';
        }
    }

    render() {
        this.listElement.innerHTML = '';

        const notificationsToRender = this.currentFilter === 'unread'
            ? this.allNotifications.filter(n => !n.is_read)
            : this.allNotifications;

        if (notificationsToRender.length === 0) {
            this.emptyStateElement.style.display = 'block';
        } else {
            this.emptyStateElement.style.display = 'none';
            notificationsToRender.forEach(notification => {
                const item = this.createNotificationElement(notification);
                this.listElement.appendChild(item);
            });
        }

        this.updateUnreadCount();
    }
    
    setFilter(filter) {
        this.currentFilter = filter;
        this.render();
    }

    updateUnreadCount() {
        const unreadCount = this.allNotifications.filter(n => !n.is_read).length;

        this.unreadCountHeaderElement.textContent = unreadCount;
        this.unreadCountBubbleElement.textContent = unreadCount;

        if (unreadCount > 0) {
            this.unreadCountBubbleElement.classList.add('visible');
        } else {
            this.unreadCountBubbleElement.classList.remove('visible');
        }
    }

    createNotificationElement(notification) {
        const item = document.createElement('div');
        item.className = `notification-item ${!notification.is_read ? 'unread' : ''}`;
        item.dataset.id = notification.id;

        const iconType = notification.type.toLowerCase();

        item.innerHTML = `
            <div class="notification-item-content">
                <div class="notification-icon icon-${iconType}">
                    ${this.getIcon(iconType)}
                </div>
                <div class="notification-body">
                    <div class="notification-header">
                        <h3 class="notification-title">${notification.title}</h3>
                        <span class="notification-time">${notification.time_ago}</span>
                    </div>
                    <p class="notification-message">${notification.message}</p>
                </div>
                <div class="notification-actions">
                    <button class="read-toggle ${notification.is_read ? 'read' : ''}" title="${notification.is_read ? 'Mark as unread' : 'Mark as read'}"></button>
                    <button class="delete-btn" title="Delete">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                </div>
            </div>
        `;
        
        // Add event listeners for actions
        item.querySelector('.read-toggle').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleReadStatus(notification.id);
        });

        item.querySelector('.delete-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.deleteNotification(notification.id);
        });

        return item;
    }

    async toggleReadStatus(id) {
        const notification = this.allNotifications.find(n => n.id == id);
        if (!notification) return;

        const originalStatus = notification.is_read;
        const newStatus = !originalStatus;

        // Optimistic UI update
        notification.is_read = newStatus;
        this.render();

        try {
            const response = await fetch('api/update_notification_status.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: id, is_read: newStatus })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (!result.success) {
                throw new Error(result.error || 'API request failed');
            }
        } catch (error) {
            console.error('Failed to update notification status:', error);
            // Revert UI on failure
            notification.is_read = originalStatus;
            this.render();
            alert('Failed to update notification. Please try again.');
        }
    }

    async deleteNotification(id) {
        const originalNotifications = [...this.allNotifications];
        
        // Optimistic UI update
        this.allNotifications = this.allNotifications.filter(n => n.id != id);
        this.render();

        try {
            const response = await fetch('api/delete_notification.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: id })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (!result.success) {
                throw new Error(result.error || 'API request failed');
            }
        } catch (error) {
            console.error('Failed to delete notification:', error);
            // Revert UI on failure
            this.allNotifications = originalNotifications;
            this.render();
            alert('Failed to delete notification. Please try again.');
        }
    }

    async markAllAsRead() {
        // Optimistic UI update
        this.allNotifications.forEach(n => {
            if (!n.is_deleted) { // Only mark as read if not deleted
                n.is_read = true;
            }
        });
        this.render();

        try {
            const response = await fetch('api/mark_all_read.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (!result.success) {
                throw new Error(result.error || 'API request failed');
            }
        } catch (error) {
            console.error('Failed to mark all notifications as read:', error);
            // Revert UI on failure (re-fetch to get correct state)
            this.fetchNotifications(); 
            alert('Failed to mark all notifications as read. Please try again.');
        }
    }

    getIcon(type) {
        switch (type) {
            case 'success':
                return '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';
            case 'warning':
                return '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>';
            case 'info':
            default:
                return '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';
        }
    }
}
