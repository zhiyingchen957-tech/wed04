/**
 * Pikmin Adventure - Interactive Scripts
 */

// 1. Generate Floating Background Elements
const floatingContainer = document.getElementById('floating-elements');
const icons = ['🥕', '🥔', '🥬', '🌾', '🌽', '🍎', '🍐'];

function createFloatingIcon() {
    const icon = document.createElement('div');
    icon.className = 'floating-icon';
    icon.textContent = icons[Math.floor(Math.random() * icons.length)];
    
    // Randomize position and animation properties
    const startX = Math.random() * 100;
    const size = Math.random() * 20 + 20; // 20px to 40px
    const duration = Math.random() * 10 + 10; // 10s to 20s
    const delay = Math.random() * 5;
    
    icon.style.left = `${startX}%`;
    icon.style.fontSize = `${size}px`;
    icon.style.animationDuration = `${duration}s`;
    icon.style.animationDelay = `${delay}s`;
    
    floatingContainer.appendChild(icon);
    
    // Remove icon after animation finishes
    setTimeout(() => {
        icon.remove();
    }, (duration + delay) * 1000);
}

// Create icons periodically
setInterval(createFloatingIcon, 1500);
// Initial batch
for(let i=0; i<10; i++) createFloatingIcon();


// 2. Scroll Reveal Observer with "Bouncy" Effect
const observerOptions = {
    threshold: 0.15,
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('bounce-in');
            entry.target.style.opacity = '1';
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Select items to animate
const itemsToAnimate = document.querySelectorAll('.main-card, .timeline-box, .feature-item, .details-card');
itemsToAnimate.forEach(item => {
    item.style.opacity = '0';
    revealObserver.observe(item);
});


// 3. Smooth Scrolling for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 100, // Offset for the rounded header
                behavior: 'smooth'
            });
        }
    });
});
