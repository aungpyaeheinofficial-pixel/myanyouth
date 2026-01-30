/**
 * app-features.js
 * Handles additional features: Notifications, Chat, Forms, Settings
 */

document.addEventListener('DOMContentLoaded', () => {
    initFeatures();
});

function initFeatures() {
    injectStyles();
    injectNotificationBell();
    injectChatWidget();
    injectModals();
    initSettingsPage();

    // Slight delay to ensure elements are injected before attaching logic
    setTimeout(() => {
        initNotificationLogic();
        initChatLogic();
        initFormsLogic();
    }, 100);
}

// 1. Inject Styles
function injectStyles() {
    if (!document.querySelector('link[href="features.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'features.css';
        document.head.appendChild(link);
    }
}

// 2. Inject Notification Bell
function injectNotificationBell() {
    const navActions = document.querySelector('.nav-actions');
    if (!navActions) return;

    // Check if already exists (settings.html has it hardcoded, others don't)
    if (document.getElementById('notification-btn')) return;

    // Create wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'notification-wrapper';
    wrapper.style.marginRight = '1rem';

    wrapper.innerHTML = `
        <button class="btn-icon" id="notification-btn" aria-label="Notifications">
            <span class="icon-bell">🔔</span>
            <span class="notification-badge" id="notification-badge">3</span>
        </button>
        <div class="notification-dropdown" id="notification-dropdown">
            <div class="notification-header">
                <h3>Notifications</h3>
                <button class="mark-read-btn" id="mark-read-btn">Mark all as read</button>
            </div>
            <div class="notification-list" id="notification-list">
                <!-- Items will be injected -->
            </div>
            <div style="padding: 10px; text-align: center; border-top: 1px solid var(--bg-secondary);">
                <a href="settings.html" style="font-size: 0.8rem; color: var(--color-primary);">View Settings</a>
            </div>
        </div>
    `;

    // Insert before the last child (usually profile/join button)
    // or just append to navActions context
    const profileBtn = navActions.querySelector('.btn-primary') || navActions.lastElementChild;
    navActions.insertBefore(wrapper, profileBtn);
}

// 3. Inject Chat Widget
function injectChatWidget() {
    if (document.getElementById('chat-widget-btn')) return;

    const chatHTML = `
        <!-- Floating Action Button -->
        <button class="chat-widget-btn" id="chat-widget-btn" aria-label="Chat">
            💬
            <span class="chat-badge" style="display: none;">1</span>
        </button>

        <!-- Chat Window -->
        <div class="chat-window" id="chat-window">
            <div class="chat-header">
                <span class="chat-title">Community Chat</span>
                <span class="chat-close" id="chat-close">×</span>
            </div>
            <div class="chat-messages" id="chat-messages">
                <div class="chat-msg received">Hello! 👋 How can we help you today?</div>
            </div>
            <form class="chat-input-area" id="chat-form">
                <input type="text" id="chat-input" placeholder="Type a message..." autocomplete="off">
                <button type="submit" class="btn-send">➤</button>
            </form>
        </div>
    `;

    const div = document.createElement('div');
    div.innerHTML = chatHTML;
    document.body.appendChild(div);
}

// 4. Inject Modals (Create Community, Create Event)
function injectModals() {
    const modalsHTML = `
        <!-- Create Community Modal -->
        <div class="feature-modal" id="modal-create-community">
            <div class="feature-modal-content">
                <div class="feature-modal-header">
                    <h3 class="feature-modal-title">Create New Community</h3>
                    <button class="close-feature-modal" data-modal="modal-create-community">×</button>
                </div>
                <form id="form-create-community">
                    <div class="form-group">
                        <label>Community Name</label>
                        <input type="text" required placeholder="e.g. Yangon AI Enthusiasts">
                    </div>
                    <div class="form-group">
                        <label>Category</label>
                        <select required>
                            <option value="">Select Category</option>
                            <option>Tech & Development</option>
                            <option>Creative & Arts</option>
                            <option>Business & Startups</option>
                            <option>Education</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea rows="3" required placeholder="What is this community about?"></textarea>
                    </div>
                    <div class="form-group">
                        <label>Privacy</label>
                        <select>
                            <option>Public</option>
                            <option>Private</option>
                        </select>
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%">Create Community</button>
                </form>
            </div>
        </div>

        <!-- Create Event Modal -->
        <div class="feature-modal" id="modal-create-event">
            <div class="feature-modal-content">
                <div class="feature-modal-header">
                    <h3 class="feature-modal-title">Create New Event</h3>
                    <button class="close-feature-modal" data-modal="modal-create-event">×</button>
                </div>
                <form id="form-create-event">
                    <div class="form-group">
                        <label>Event Title</label>
                        <input type="text" required placeholder="e.g. Monthly Meetup">
                    </div>
                    <div class="form-group">
                        <label>Date & Time</label>
                        <input type="datetime-local" required>
                    </div>
                    <div class="form-group">
                        <label>Location</label>
                        <input type="text" required placeholder="Online or Address">
                    </div>
                     <div class="form-group">
                        <label>Type</label>
                        <select>
                            <option>Workshop</option>
                            <option>Meetup</option>
                            <option>Networking</option>
                            <option>Hackathon</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea rows="3" required></textarea>
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%">Publish Event</button>
                </form>
            </div>
        </div>
    `;

    const div = document.createElement('div');
    div.innerHTML = modalsHTML;
    document.body.appendChild(div);

    // Add Trigger Buttons to UI (Create Buttons)
    // We'll add a floating "Quick Create" menu near the chat or in the corner
    const floatMenu = document.createElement('div');
    floatMenu.className = 'btn-create-floating';
    floatMenu.innerHTML = `
        <button class="btn-create" onclick="openFeatureModal('modal-create-community')">
            <span>👥</span> Create Community
        </button>
        <button class="btn-create" onclick="openFeatureModal('modal-create-event')">
            <span>📅</span> Create Event
        </button>
    `;
    document.body.appendChild(floatMenu);

    // Make global for onclick
    window.openFeatureModal = (id) => {
        document.getElementById(id)?.classList.add('active');
    };
}

// 5. Notification Logic
function initNotificationLogic() {
    const btn = document.getElementById('notification-btn');
    const dropdown = document.getElementById('notification-dropdown');
    const list = document.getElementById('notification-list');
    const badge = document.getElementById('notification-badge');
    const markReadBtn = document.getElementById('mark-read-btn');

    if (!btn || !dropdown) return;

    // Toggle Dropdown
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('active');
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
        if (!wrapperContains(btn, e.target) && !wrapperContains(dropdown, e.target)) {
            dropdown.classList.remove('active');
        }
    });

    const wrapperContains = (wrapper, target) => {
        return wrapper === target || wrapper?.contains(target);
    };

    // Mock Notifications
    const mockNotifs = [
        { id: 1, icon: '🎉', text: 'Welcome to Myanma Youth Community!', time: 'Just now', unread: true },
        { id: 2, icon: '💬', text: 'Su Su Win commented on your post.', time: '5 min ago', unread: true },
        { id: 3, icon: '📅', text: 'Reminder: AI Workshop starts in 1 hour.', time: '1 hour ago', unread: true },
        { id: 4, icon: '🚀', text: 'Tech Pioneers Myanmar posted a new update.', time: '2 hours ago', unread: false },
    ];

    const renderNotifs = () => {
        list.innerHTML = mockNotifs.map(n => `
            <div class="notification-item ${n.unread ? 'unread' : ''}">
                <div class="notif-icon">${n.icon}</div>
                <div class="notif-content">
                    <p>${n.text}</p>
                    <span class="notif-time">${n.time}</span>
                </div>
            </div>
        `).join('');

        const unreadCount = mockNotifs.filter(n => n.unread).length;
        if (unreadCount > 0) {
            badge.style.display = 'flex';
            badge.textContent = unreadCount;
        } else {
            badge.style.display = 'none';
        }
    };

    renderNotifs();

    // Mark all as read
    markReadBtn?.addEventListener('click', () => {
        mockNotifs.forEach(n => n.unread = false);
        renderNotifs();
        showToast('All notifications marked as read');
    });
}

// 6. Chat Logic
function initChatLogic() {
    const btn = document.getElementById('chat-widget-btn');
    const window = document.getElementById('chat-window');
    const close = document.getElementById('chat-close');
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');

    if (!btn || !window) return;

    btn.addEventListener('click', () => {
        window.classList.add('active');
        btn.style.transform = 'scale(0) rotate(180deg)'; // Hide button
        setTimeout(() => input.focus(), 300);
    });

    close.addEventListener('click', () => {
        window.classList.remove('active');
        btn.style.transform = ''; // Show button
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;

        // Add User Message
        addMessage(text, 'sent');
        input.value = '';

        // Simulate Reply
        setTimeout(() => {
            const replies = [
                "That's interesting! Tell me more.",
                "I see. Let me check that for you.",
                "Great idea!",
                "Thanks for reaching out! Someone will be with you shortly."
            ];
            const randomReply = replies[Math.floor(Math.random() * replies.length)];
            addMessage(randomReply, 'received');
        }, 1000);
    });

    function addMessage(text, type) {
        const div = document.createElement('div');
        div.className = `chat-msg ${type}`;
        div.textContent = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }
}

// 7. Forms Logic
function initFormsLogic() {
    // Close Modals
    document.querySelectorAll('.close-feature-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            document.getElementById(modalId)?.classList.remove('active');
        });
    });

    // Close modal on outside click
    document.querySelectorAll('.feature-modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Create Community Form
    const communityForm = document.getElementById('form-create-community');
    communityForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        // Here we would save to backend
        showToast('Community created successfully! 🚀');
        document.getElementById('modal-create-community').classList.remove('active');
        communityForm.reset();
    });

    // Create Event Form
    const eventForm = document.getElementById('form-create-event');
    eventForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Event published successfully! 📅');
        document.getElementById('modal-create-event').classList.remove('active');
        eventForm.reset();
    });
}

// 8. Settings Page Logic
function initSettingsPage() {
    const navItems = document.querySelectorAll('.settings-nav-item');
    const panels = document.querySelectorAll('.settings-panel');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update Nav
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            // Update Panel
            const targetId = item.getAttribute('data-section') + '-settings';
            panels.forEach(p => {
                if (p.id === targetId) {
                    p.style.display = 'block';
                    // Trigger reflow for animation if needed
                } else {
                    p.style.display = 'none';
                }
            });
        });
    });

    // Save Buttons
    document.querySelectorAll('.settings-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const original = btn.textContent;
            btn.textContent = 'Saving...';

            setTimeout(() => {
                btn.textContent = 'Saved!';
                showToast('Settings saved successfully ✅');
                setTimeout(() => btn.textContent = original, 2000);
            }, 800);
        });
    });
}

// Helper: Toast (Reusing if exists, or simple fallback)
// pages.js has showToast, but getting access might be tricky if scope issues.
// We'll define a safe wrapper.
function showToast(msg) {
    if (window.showToast) { // Only if pages.js polluted global scope? 
        // Actually pages.js functions are global in current structure
        window.showToast(msg);
    } else {
        alert(msg);
    }
}
