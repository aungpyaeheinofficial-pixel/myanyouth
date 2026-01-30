// ===== MYANMA YOUTH - MAIN JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initThemeToggle();
    initMobileMenu();
    initSmoothScroll();
    initCounterAnimation();
    initFormHandling();
    initScrollAnimations();
    initGlobalSearch();
});

// ===== THEME TOGGLE =====
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);

    themeToggle?.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Add a subtle animation
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuLinks = mobileMenu?.querySelectorAll('a');

    menuToggle?.addEventListener('click', () => {
        mobileMenu?.classList.toggle('active');
        menuToggle.classList.toggle('active');

        // Animate hamburger to X
        const spans = menuToggle.querySelectorAll('span');
        if (mobileMenu?.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking a link
    menuLinks?.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu?.classList.remove('active');
            const spans = menuToggle?.querySelectorAll('span');
            if (spans) {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== COUNTER ANIMATION =====
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');

    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.round(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString() + '+';
            }
        };

        updateCounter();
    };

    // Intersection Observer for triggering animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ===== FORM HANDLING =====
function initFormHandling() {
    const form = document.getElementById('join-form');

    form?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;

        // Add loading state
        submitBtn.textContent = 'Joining...';
        submitBtn.disabled = true;

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Success state
        submitBtn.textContent = '✅ Welcome!';
        submitBtn.style.background = '#10b981';

        // Show success message
        const note = form.querySelector('.join-note') || form.parentElement.querySelector('.join-note');
        if (note) {
            note.textContent = '🎉 You\'re in! Check your email for next steps.';
            note.style.color = 'white';
        }

        // Reset form
        form.reset();

        // Reset button after delay
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
        }, 3000);
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    });

    // Fade in elements on scroll
    const animatedElements = document.querySelectorAll(
        '.feature-card, .community-card, .event-card'
    );

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        fadeObserver.observe(el);
    });
}

// ===== FLOATING ELEMENTS PARALLAX =====
document.addEventListener('mousemove', (e) => {
    const floatItems = document.querySelectorAll('.float-item');
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;

    floatItems.forEach((item, index) => {
        const speed = (index + 1) * 10;
        const x = mouseX * speed;
        const y = mouseY * speed;
        item.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ===== EASTER EGG - Konami Code =====
let konamiCode = [];
const targetCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === targetCode.join(',')) {
        document.body.style.transition = 'filter 0.5s ease';
        document.body.style.filter = 'hue-rotate(180deg)';
        setTimeout(() => {
            document.body.style.filter = 'none';
        }, 3000);
    }
});

// ===== GLOBAL SEARCH MODAL =====
function initGlobalSearch() {
    const searchModal = document.getElementById('search-modal');
    const searchOverlay = document.getElementById('search-modal-overlay');
    const searchClose = document.getElementById('search-modal-close');
    const searchInput = document.getElementById('global-search-input');
    const searchResults = document.getElementById('search-modal-results');
    const searchBtn = document.querySelector('.btn-search');

    if (!searchModal) return;

    // Open modal function
    const openModal = () => {
        searchModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput?.focus(), 100);
    };

    // Close modal function
    const closeModal = () => {
        searchModal.classList.remove('active');
        document.body.style.overflow = '';
        if (searchInput) searchInput.value = '';
    };

    // Search button click
    searchBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    });

    // Keyboard shortcut: Cmd+K or Ctrl+K
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            if (searchModal.classList.contains('active')) {
                closeModal();
            } else {
                openModal();
            }
        }

        // Escape to close
        if (e.key === 'Escape' && searchModal.classList.contains('active')) {
            closeModal();
        }

        // Arrow key navigation
        if (searchModal.classList.contains('active')) {
            const items = searchResults?.querySelectorAll('.search-result-item');
            const selected = searchResults?.querySelector('.search-result-item.selected');

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (!selected && items?.length) {
                    items[0].classList.add('selected');
                } else if (selected) {
                    const next = selected.nextElementSibling;
                    if (next?.classList.contains('search-result-item')) {
                        selected.classList.remove('selected');
                        next.classList.add('selected');
                    }
                }
            }

            if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (selected) {
                    const prev = selected.previousElementSibling;
                    if (prev?.classList.contains('search-result-item')) {
                        selected.classList.remove('selected');
                        prev.classList.add('selected');
                    }
                }
            }

            // Enter to navigate
            if (e.key === 'Enter') {
                const selectedItem = searchResults?.querySelector('.search-result-item.selected');
                if (selectedItem) {
                    window.location.href = selectedItem.href;
                } else if (searchInput?.value.trim()) {
                    window.location.href = `search.html?q=${encodeURIComponent(searchInput.value)}`;
                }
            }
        }
    });

    // Overlay click to close
    searchOverlay?.addEventListener('click', closeModal);

    // Close button click
    searchClose?.addEventListener('click', closeModal);

    // Quick search - filter results as user types
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const items = searchResults?.querySelectorAll('.search-result-item');

        items?.forEach(item => {
            const title = item.querySelector('.search-result-title')?.textContent.toLowerCase() || '';
            const meta = item.querySelector('.search-result-meta')?.textContent.toLowerCase() || '';

            if (!query || title.includes(query) || meta.includes(query)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });

        // Remove selection when typing
        items?.forEach(item => item.classList.remove('selected'));
    });

    // Hover to select
    searchResults?.addEventListener('mouseover', (e) => {
        const item = e.target.closest('.search-result-item');
        if (item) {
            searchResults.querySelectorAll('.search-result-item').forEach(i => i.classList.remove('selected'));
            item.classList.add('selected');
        }
    });
}

console.log('🚀 Myanma Youth Community - Built with ❤️ for Myanmar Youth');

