// ===== PAGES.JS - Additional Pages JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initRegistration();
    initCommunityActions();
});

// ===== TAB FUNCTIONALITY =====
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            const tabContainer = button.closest('.community-main, .profile-main, .event-main');

            // Remove active from all buttons in this container
            tabContainer?.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });

            // Remove active from all content in this container
            tabContainer?.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });

            // Add active to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(tabId)?.classList.add('active');

            // Add a subtle animation
            const activeContent = document.getElementById(tabId);
            if (activeContent) {
                activeContent.style.opacity = '0';
                activeContent.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    activeContent.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                    activeContent.style.opacity = '1';
                    activeContent.style.transform = 'translateY(0)';
                }, 10);
            }
        });
    });
}

// ===== REGISTRATION FUNCTIONALITY =====
function initRegistration() {
    const registerBtns = document.querySelectorAll('.btn-register, .btn-register-sidebar');

    registerBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            const originalContent = btn.innerHTML;

            // Add loading state
            btn.innerHTML = 'Registering...';
            btn.disabled = true;
            btn.style.opacity = '0.7';

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Success state
            btn.innerHTML = '✅ Registered!';
            btn.style.background = '#10b981';
            btn.style.opacity = '1';

            // Show success message
            showToast('You have successfully registered for this event! 🎉');

            // Update spots counter if exists
            const spotsText = document.querySelector('.btn-subtitle');
            if (spotsText) {
                const match = spotsText.textContent.match(/(\d+)\/(\d+)/);
                if (match) {
                    const newCount = parseInt(match[1]) + 1;
                    spotsText.textContent = `${newCount}/${match[2]} spots filled`;
                }
            }
        });
    });

    // Calendar button
    const calendarBtn = document.querySelector('.btn-calendar');
    calendarBtn?.addEventListener('click', () => {
        showToast('Calendar event downloaded! 📅');
    });

    // Share button
    const shareBtns = document.querySelectorAll('.btn-share, .btn-share-event');
    shareBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            const url = window.location.href;

            if (navigator.share) {
                try {
                    await navigator.share({
                        title: document.title,
                        url: url
                    });
                } catch (err) {
                    copyToClipboard(url);
                }
            } else {
                copyToClipboard(url);
            }
        });
    });
}

// ===== COMMUNITY ACTIONS =====
function initCommunityActions() {
    // Join Community
    const joinBtn = document.querySelector('.btn-join-community');
    joinBtn?.addEventListener('click', async () => {
        const originalText = joinBtn.textContent;

        joinBtn.textContent = 'Joining...';
        joinBtn.disabled = true;

        await new Promise(resolve => setTimeout(resolve, 1500));

        joinBtn.textContent = '✅ Joined!';
        joinBtn.style.background = '#10b981';

        showToast('Welcome to the community! 🎉');

        // Update member count
        const memberStat = document.querySelector('.stat-badge .stat-value');
        if (memberStat) {
            const count = parseInt(memberStat.textContent.replace(',', ''));
            memberStat.textContent = (count + 1).toLocaleString();
        }
    });

    // Post actions
    const postActions = document.querySelectorAll('.post-action');
    postActions.forEach(action => {
        action.addEventListener('click', () => {
            // Toggle like
            if (action.textContent.includes('❤️')) {
                const match = action.textContent.match(/(\d+)/);
                if (match) {
                    const count = parseInt(match[0]);
                    if (action.classList.contains('liked')) {
                        action.textContent = `❤️ ${count - 1}`;
                        action.classList.remove('liked');
                    } else {
                        action.textContent = `❤️ ${count + 1}`;
                        action.classList.add('liked');
                        action.style.color = 'var(--color-pink)';
                    }
                }
            }
        });
    });

    // Post button
    const postBtn = document.querySelector('.btn-post');
    const postInput = document.querySelector('.post-input');

    postBtn?.addEventListener('click', () => {
        if (postInput?.value.trim()) {
            showToast('Post shared successfully! 💬');
            postInput.value = '';
        } else {
            showToast('Please enter something to post', 'error');
        }
    });

    // Edit profile
    const editProfileBtn = document.querySelector('.btn-edit-profile');
    editProfileBtn?.addEventListener('click', () => {
        showToast('Edit profile feature coming soon! ✨');
    });

    // Settings
    const settingsBtn = document.querySelector('.btn-settings');
    settingsBtn?.addEventListener('click', () => {
        window.location.href = 'settings.html';
    });

    // Load more members
    const loadMoreBtn = document.querySelector('.btn-load-more');
    loadMoreBtn?.addEventListener('click', async () => {
        loadMoreBtn.textContent = 'Loading...';
        await new Promise(resolve => setTimeout(resolve, 1000));
        loadMoreBtn.textContent = 'Load More Members';
        showToast('More members loaded!');
    });
}

// ===== UTILITY FUNCTIONS =====
function showToast(message, type = 'success') {
    // Remove existing toasts
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 30px;
        font-weight: 600;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        z-index: 9999;
        transition: transform 0.3s ease;
    `;

    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);

    // Animate out
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Link copied to clipboard! 🔗');
    }).catch(() => {
        showToast('Failed to copy link', 'error');
    });
}

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('toggle', () => {
        if (item.open) {
            document.querySelectorAll('.faq-item').forEach(other => {
                if (other !== item) {
                    other.open = false;
                }
            });
        }
    });
});

console.log('📄 Myanma Youth Pages - Loaded');
