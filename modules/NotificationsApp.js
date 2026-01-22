import { Notifications } from '../classes/Notifications.js';

document.addEventListener('DOMContentLoaded', () => {
    const notificationsApp = new Notifications();

    // Fetch initial data
    notificationsApp.fetchNotifications();

    // Set up filter buttons
    const filterAllBtn = document.getElementById('filter-all');
    const filterUnreadBtn = document.getElementById('filter-unread');

    filterAllBtn.addEventListener('click', () => {
        notificationsApp.setFilter('all');
        filterAllBtn.classList.add('active');
        filterUnreadBtn.classList.remove('active');
    });

    filterUnreadBtn.addEventListener('click', () => {
        notificationsApp.setFilter('unread');
        filterUnreadBtn.classList.add('active');
        filterAllBtn.classList.remove('active');
    });
    
    // TODO: "Mark all as read" functionality
    const markAllReadBtn = document.getElementById('mark-all-read-btn');
    markAllReadBtn.addEventListener('click', () => {
        // This will be implemented later
        console.log('Mark all as read clicked');
    });
});
