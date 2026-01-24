// modules/SettingsApp.js
import { AppBase } from '../classes/AppBase.js';

export class SettingsApp extends AppBase {
    constructor() {
        super();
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
                <a href="#" class="nav-icon active" data-module="settings" style="margin-top: auto;">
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
                <div class="header">
                    <h1>Settings</h1>
                    <p>Manage your account information and preferences</p>
                </div>

                <div class="content-grid">
                    <!-- Personal Information -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-icon">
                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                                </svg>
                            </div>
                            <h2 class="card-title">Personal Information</h2>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" id="fullName" class="form-input" value="" >
                        </div>

                        <div class="form-group">
                            <label class="form-label">Username</label>
                            <input type="text" id="username" class="form-input" value="" disabled>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" id="phone" class="form-input" value="">
                        </div>
                    </div>

                    <!-- Security -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-icon">
                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                                </svg>
                            </div>
                            <h2 class="card-title">Security</h2>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Current Password</label>
                            <input type="password" id="currentPassword" class="form-input" placeholder="Enter current password">
                        </div>

                        <div class="form-group">
                            <label class="form-label">New Password</label>
                            <input type="password" id="newPassword" class="form-input" placeholder="Enter new password">
                        </div>

                        <div class="form-group">
                            <label class="form-label">Confirm New Password</label>
                            <input type="password" id="confirmNewPassword" class="form-input" placeholder="Confirm new password">
                        </div>
                    </div>

                    <!-- Notification Preferences -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-icon">
                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
                                </svg>
                            </div>
                            <h2 class="card-title">Notification Preferences</h2>
                        </div>

                        <div class="notification-item">
                            <div class="notification-info">
                                <h4>Email Notifications</h4>
                                <p>Receive updates via email</p>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" id="emailNotif" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>

                        <div class="notification-item">
                            <div class="notification-info">
                                <h4>SMS Notifications</h4>
                                <p>Receive updates via SMS</p>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" id="smsNotif">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>

                    <!-- Language & Region -->
                    <div class="card language-card">
                        <div class="card-header">
                            <div class="card-icon">
                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>
                                </svg>
                            </div>
                            <h2 class="card-title">Language & Region</h2>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Display Language</label>
                            <select id="language" class="form-input">
                                <option value="en">English</option>
                                <option value="es">Spanish</option>
                                <option value="fr">French</option>
                                <option value="de">German</option>
                                <option value="zh">Chinese</option>
                                <option value="ja">Japanese</option>
                            </select>
                        </div>
                    </div>

                    <!-- Save Button -->
                    <div class="card save-card">
                        <button id="saveButton" class="save-button">
                            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/>
                            </svg>
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        // Navigation listeners
        this.container.querySelectorAll('[data-module]').forEach(navItem => {
            this.addEventListener(navItem, 'click', (e) => {
                e.preventDefault();
                const moduleName = navItem.dataset.module;
                this.navigateTo(moduleName);
            });
        });

        // Load data
        this.loadUserDetails();

        // Save button
        const saveButton = this.container.querySelector('#saveButton');
        if (saveButton) {
            this.addEventListener(saveButton, 'click', () => this.saveChanges());
        }

        // Handle toggle switches
        this.container.querySelectorAll('.toggle-switch input').forEach(toggle => {
            this.addEventListener(toggle, 'change', function() {
                console.log('Notification preference changed:', this.checked);
            });
        });
    }

    async loadUserDetails() {
        try {
            const response = await fetch('api/get_user_details.php');
            const data = await response.json();

            if (data.success) {
                const user = data.user;
                this.container.querySelector('#fullName').value = `${user.first_name} ${user.last_name}`;
                this.container.querySelector('#username').value = user.username;
                this.container.querySelector('#phone').value = user.phone;
            } else {
                alert('Failed to load user details: ' + data.message);
            }
        } catch (error) {
            console.error('Error fetching user details:', error);
        }
    }

    async saveChanges() {
        const fullName = this.container.querySelector('#fullName').value;
        const phone = this.container.querySelector('#phone').value;
        const currentPassword = this.container.querySelector('#currentPassword').value;
        const newPassword = this.container.querySelector('#newPassword').value;
        const confirmNewPassword = this.container.querySelector('#confirmNewPassword').value;

        if (!fullName.trim()) {
            alert('Please enter your full name.');
            return;
        }

        if (newPassword && newPassword !== confirmNewPassword) {
            alert('New passwords do not match.');
            return;
        }

        if ((newPassword && !currentPassword) || (!newPassword && currentPassword)) {
            alert('Please fill in both current and new password fields to change your password.');
            return;
        }

        const [firstName, ...lastNameParts] = fullName.split(' ');
        const lastName = lastNameParts.join(' ');

        const data = {
            firstName,
            lastName,
            phone,
            currentPassword,
            newPassword
        };

        try {
            const response = await fetch('api/update_user_details.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (result.success) {
                alert('Settings saved successfully!');
                this.container.querySelector('#currentPassword').value = '';
                this.container.querySelector('#newPassword').value = '';
                this.container.querySelector('#confirmNewPassword').value = '';
            } else {
                alert('Failed to save settings: ' + result.message);
            }
        } catch (error) {
            console.error('Error saving settings:', error);
        }
    }
}
