// Home Page Specific JavaScript

// Initialize Vanta.js Background
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on the home page
    if (document.querySelector('.hero')) {
        initVantaBackground();
        initHologramEffect();
    }
});

function initVantaBackground() {
    VANTA.NET({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x00f0ff,
        backgroundColor: 0x0a0a1a,
        points: 12.00,
        maxDistance: 22.00,
        spacing: 17.00
    });
}

function initHologramEffect() {
    const hologram = document.querySelector('.hologram');
    if (!hologram) return;

    // Create floating particles in the hologram
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'hologram-particle';
        
        // Random properties
        const size = Math.random() * 6 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const animationDuration = Math.random() * 20 + 10;
        const animationDelay = Math.random() * 10;
        const opacity = Math.random() * 0.5 + 0.2;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.animationDuration = `${animationDuration}s`;
        particle.style.animationDelay = `-${animationDelay}s`;
        particle.style.opacity = opacity;
        
        hologram.appendChild(particle);
    }
}

// Add hover effect to feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.feature-icon i');
        if (icon) {
            icon.style.transform = 'scale(1.2)';
            icon.style.transition = 'transform 0.3s ease';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.feature-icon i');
        if (icon) {
            icon.style.transform = 'scale(1)';
        }
    });
});