/**
 * hero-animations.js
 * Handles Text Splitting and Parallax Logic for Hero Section
 */

document.addEventListener('DOMContentLoaded', () => {
    initTextReveal();
    initHeroParallax();
});

// 1. Text Reveal Logic
function initTextReveal() {
    // Target specific Hero Titles
    const mainTitle = document.querySelector('.title-main');
    const subTitle = document.querySelector('.title-sub');
    const tagline = document.querySelector('.hero-tagline');

    if (mainTitle) splitText(mainTitle);
    if (subTitle) splitText(subTitle, 10); // Start index offset

    // Simple word stagger for tagline
    if (tagline) {
        tagline.classList.add('word-reveal');
        tagline.style.animationDelay = '1s';
    }
}

function splitText(element, delayOffset = 0) {
    const text = element.innerText;
    element.innerHTML = '';

    [...text].forEach((char, index) => {
        const span = document.createElement('span');
        span.innerText = char;
        span.className = 'char-reveal';
        // Stagger delays: 0.05s per char
        span.style.animationDelay = `${(index + delayOffset) * 0.05}s`;
        element.appendChild(span);
    });
}

// 2. Parallax Logic
function initHeroParallax() {
    const hero = document.getElementById('hero');
    const blobs = document.querySelectorAll('.blob');
    const floatItems = document.querySelectorAll('.float-item');

    if (!hero) return;

    // Use requestAnimationFrame for smoother performance
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;

    // Center of screen is 0,0
    const windowCenterX = window.innerWidth / 2;
    const windowCenterY = window.innerHeight / 2;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX - windowCenterX;
        mouseY = e.clientY - windowCenterY;
    });

    const animate = () => {
        // Lerp
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        // Animate Blobs (Background) - Standard transform
        blobs.forEach((blob, i) => {
            const speed = (i + 1) * 0.02;
            blob.style.transform = `translate(${-targetX * speed}px, ${-targetY * speed}px)`;
        });

        // Animate Floating Elements Container (Foreground)
        const container = document.querySelector('.floating-elements');
        if (container) {
            // Move the whole container against mouse
            container.style.transform = `translate(${targetX * 0.03}px, ${targetY * 0.03}px)`;
            // Note: We need to ensure .floating-elements has preserve-3d in CSS
        }

        requestAnimationFrame(animate);
    }

    animate();
}

// Inject CSS variables support into the CSS via JS rule (or update CSS file)
// We will update style of items to use transform: translate(var(--mouse-x), ...)
// But wait, the keyframes are running.
// Strategy: Apply parallax to the PARENT container of floating items or use `margin`.
// Actually, modifying `transform` directly conflicts with keyframes unless we wrap animation.
// Quick fix: Apply parallax to `.floating-elements` container for global move, 
// and let items float individually.

document.querySelector('.floating-elements')?.style.setProperty('transition', 'transform 0.1s linear');
/* Update the loop to move container */
// ... Modified logic above logic to just move container for simplicity & safety vs keyframes
