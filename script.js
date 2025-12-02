// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar Transparency on Scroll
const navbar = document.querySelector('.glass-nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.12)';
        navbar.style.boxShadow = '0 8px 32px 0 rgba(31, 38, 135, 0.5)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.08)';
        navbar.style.boxShadow = '0 8px 32px 0 rgba(31, 38, 135, 0.37)';
    }
    
    lastScroll = currentScroll;
});

// Add Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all gig cards and category sections
document.querySelectorAll('.gig-card, .category-section, .desk-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Gig Card Click Handler
document.querySelectorAll('.gig-card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('.gig-title').textContent;
        const seller = card.querySelector('.gig-seller').textContent;
        const price = card.querySelector('.price').textContent;
        
        // Create a simple modal effect (you can enhance this)
        console.log(`Clicked: ${title} ${seller} - ${price}`);
        
        // Add a subtle animation
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 200);
    });
});

// Search Input Enhancement
const searchInput = document.querySelector('.glass-input');
if (searchInput) {
    searchInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    searchInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
    
    // Search functionality
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        console.log('Searching for:', searchTerm);
        
        // You can implement actual search filtering here
        // For now, we'll just log the search term
    });
}

// Button Click Animations
document.querySelectorAll('.btn-glow, .btn-glass').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax Effect for Hero Background
const heroSection = document.querySelector('.hero');
const glassBackdrop = document.querySelector('.glass-backdrop');

if (heroSection && glassBackdrop) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        glassBackdrop.style.transform = `translate(-50%, calc(-50% + ${rate}px))`;
    });
}

// Mouse Follow Effect for Glow (optimized with throttle)
let glowElement = null;
let glowTimeout = null;

function throttle(func, delay) {
    let lastCall = 0;
    return function(...args) {
        const now = new Date().getTime();
        if (now - lastCall < delay) {
            return;
        }
        lastCall = now;
        return func(...args);
    };
}

const updateMouseGlow = throttle((e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // Only show on desktop
    if (window.innerWidth > 768) {
        if (!glowElement) {
            glowElement = document.createElement('div');
            glowElement.style.position = 'fixed';
            glowElement.style.width = '300px';
            glowElement.style.height = '300px';
            glowElement.style.borderRadius = '50%';
            glowElement.style.background = 'radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%)';
            glowElement.style.pointerEvents = 'none';
            glowElement.style.transition = 'opacity 0.3s';
            glowElement.style.opacity = '0.5';
            glowElement.style.zIndex = '1';
            document.body.appendChild(glowElement);
        }
        
        glowElement.style.left = (mouseX - 150) + 'px';
        glowElement.style.top = (mouseY - 150) + 'px';
        
        clearTimeout(glowTimeout);
        glowTimeout = setTimeout(() => {
            if (glowElement) {
                glowElement.style.opacity = '0';
            }
        }, 1000);
    }
}, 50);

document.addEventListener('mousemove', updateMouseGlow);

// Counter Animation for Stats (using requestAnimationFrame)
const animateCounter = (element, target, duration = 2000) => {
    const start = 0;
    const startTime = performance.now();
    const hasPlus = element.textContent.includes('+');
    
    const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = start + (target - start) * progress;
        
        element.textContent = Math.floor(current).toLocaleString() + (hasPlus ? '+' : '');
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    };
    
    requestAnimationFrame(animate);
};

// Observe stats section
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                if (!isNaN(number)) {
                    stat.textContent = '0';
                    animateCounter(stat, number);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsGrid = document.querySelector('.stats-grid');
if (statsGrid) {
    statsObserver.observe(statsGrid);
}

// Add typing effect to hero subtitle
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    const text = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    let i = 0;
    
    const typeWriter = () => {
        if (i < text.length) {
            heroSubtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);
}

// Gig Desk Button Handlers
document.querySelectorAll('.desk-card .btn-glass').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const deskCard = btn.closest('.desk-card');
        const title = deskCard.querySelector('h3').textContent;
        
        // Show notification instead of alert
        showNotification(`Opening ${title}...`);
        
        // In a real application, you would navigate to the appropriate page
        console.log(`Navigating to: ${title}`);
    });
});

// Modern notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '16px 24px';
    notification.style.background = 'rgba(102, 126, 234, 0.9)';
    notification.style.color = 'white';
    notification.style.borderRadius = '12px';
    notification.style.boxShadow = '0 8px 32px rgba(31, 38, 135, 0.37)';
    notification.style.backdropFilter = 'blur(10px)';
    notification.style.zIndex = '10000';
    notification.style.animation = 'slideIn 0.3s ease';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add notification animations
const notifStyle = document.createElement('style');
notifStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notifStyle);

// Add loading state to buttons
document.querySelectorAll('.btn-glow').forEach(btn => {
    btn.addEventListener('click', function() {
        if (!this.classList.contains('loading')) {
            const originalText = this.textContent;
            this.classList.add('loading');
            this.textContent = 'Loading...';
            
            setTimeout(() => {
                this.classList.remove('loading');
                this.textContent = originalText;
            }, 1500);
        }
    });
});

// Console greeting
console.log('%c🚀 Welcome to gig.com.bd! ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 10px 20px; border-radius: 5px; font-size: 16px; font-weight: bold;');
console.log('%cBangladesh\'s Premier Freelance Marketplace', 'color: #667eea; font-size: 14px;');

// Initialize tooltips or additional features as needed
document.addEventListener('DOMContentLoaded', () => {
    console.log('✓ Marketplace initialized successfully');
    console.log('✓ Liquid Glass design active');
    console.log('✓ Glowing effects enabled');
});
