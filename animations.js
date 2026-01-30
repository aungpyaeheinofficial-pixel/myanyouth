/**
 * animations.js
 * Handles scroll triggers, parallax, custom cursor, and micro-interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initParallax();
    initCustomCursor();
    initRippleEffect();
    initMarqueeDuplication();
    init3DTilt();
});

// 1. Reveal on Scroll
function initScrollReveal() {
    const reveals = document.querySelectorAll('.feature-card, .community-card, .event-card, .section-title, .hero-content > *');

    // Add initial class
    reveals.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Unobserve to only animate once
                // observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(el => observer.observe(el));
}

// 2. Parallax Effects
function initParallax() {
    const hero = document.getElementById('hero');
    const floatItems = document.querySelectorAll('.float-item');
    const blobs = document.querySelectorAll('.blob');

    if (!hero) return;

    window.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        floatItems.forEach((item, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (x - 0.5) * speed;
            const yOffset = (y - 0.5) * speed;
            item.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });

        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 30;
            const xOffset = (x - 0.5) * speed * -1; // Invert
            const yOffset = (y - 0.5) * speed * -1;
            blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });
}

// 3. Custom Cursor
function initCustomCursor() {
    // Only for desktop
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.display = 'block';
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Expand on interactive elements
    const interactives = document.querySelectorAll('a, button, input, select, textarea, .card');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });

    // Hide when leaving window
    document.addEventListener('mouseout', () => cursor.style.display = 'none');
}

// 4. Button Ripple Effect
function initRippleEffect() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-hero, .btn-submit, .btn-auth');

    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const circle = document.createElement('span');
            circle.classList.add('ripple');
            circle.style.left = x + 'px';
            circle.style.top = y + 'px';

            this.appendChild(circle);

            setTimeout(() => circle.remove(), 600);
        });

        // Ensure relative position for overflow hidden
        if (getComputedStyle(btn).position === 'static') {
            btn.style.position = 'relative';
        }
        btn.style.overflow = 'hidden';
    });
}

// 5. Marquee Seamless Loop - Duplicate content
function initMarqueeDuplication() {
    const tracks = document.querySelectorAll('.marquee-track');
    tracks.forEach(track => {
        // Clone children to ensure seamless loop
        // We already did this manually in HTML, but this ensures it matches track width requirements
        // If content is short, we might need triple.
        // For now, HTML structure assumes 2 sets which is standard for 100% translate animation.
    });
}

// 6. 3D Tilt for Cards (Optional extra)
function init3DTilt() {
    const cards = document.querySelectorAll('.community-card, .feature-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5; // Max 5 deg
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}
