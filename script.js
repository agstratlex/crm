// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile Navigation Toggle
function toggleMobileNav() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = hamburger.querySelectorAll('span');
    if (hamburger.classList.contains('active')) {
        spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }
}

// Close mobile nav when clicking a link
function closeMobileNav() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
}

// Navbar scroll behavior
function handleNavbarScroll() {
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Smooth scrolling for anchor links
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        const navbarHeight = navbar.offsetHeight;
        const elementPosition = element.offsetTop - navbarHeight - 20;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

// FAQ Accordion functionality
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const faqAnswer = faqItem.querySelector('.faq-answer');
    
    // Close all other FAQ items
    const allFaqItems = document.querySelectorAll('.faq-item');
    allFaqItems.forEach(item => {
        if (item !== faqItem && item.classList.contains('active')) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current FAQ item
    faqItem.classList.toggle('active');
}

// Purchase button handlers
function handlePurchase(type) {
    if (type === 'plug-and-play') {
        // Replace with actual Gumroad or Stripe URL
        const purchaseUrl = 'https://gumroad.com/l/cre-tracker-basic';
        // For demo purposes, show alert
        alert('Redirecting to checkout for Plug-and-Play version ($99).\n\nIn production, this would link to your Gumroad or Stripe checkout.');
        // window.open(purchaseUrl, '_blank', 'noopener,noreferrer');
    } else if (type === 'custom-setup') {
        // Replace with actual booking/purchase URL
        const bookingUrl = 'https://calendly.com/agstrategies/cre-tracker-setup';
        // For demo purposes, show alert
        alert('Redirecting to booking page for Custom Setup + Walkthrough ($149).\n\nIn production, this would link to your booking system or checkout.');
        // window.open(bookingUrl, '_blank', 'noopener,noreferrer');
    }
}

// Support handler
function handleSupport() {
    window.location.href = 'mailto:support@agstrategies.com?subject=CRE Tracker Support';
}

// Intersection Observer for animations
function createScrollAnimations() {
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
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.why-card, .feature-card, .pricing-card, .testimonial-card');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation
    hamburger.addEventListener('click', toggleMobileNav);
    
    // Close mobile nav when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            closeMobileNav();
            
            // Handle smooth scrolling for anchor links
            if (link.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                smoothScroll(link.getAttribute('href'));
            }
        });
    });
    
    // Navbar scroll behavior
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Smooth scrolling for CTA buttons
    const ctaButtons = document.querySelectorAll('a[href^="#"]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            if (button.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                smoothScroll(button.getAttribute('href'));
            }
        });
    });
    
    // Initialize scroll animations
    createScrollAnimations();
    
    // Initialize FAQ items as closed
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.classList.remove('active');
    });
});

// Handle window resize
window.addEventListener('resize', () => {
    // Close mobile nav on resize to desktop
    if (window.innerWidth > 768) {
        closeMobileNav();
    }
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close mobile nav with Escape key
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMobileNav();
    }
    
    // Handle Enter key on FAQ questions
    if (e.key === 'Enter' && e.target.classList.contains('faq-question')) {
        toggleFAQ(e.target);
    }
});

// Add focus styles for keyboard navigation
function addFocusStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .nav-link:focus,
        .btn-primary:focus,
        .btn-secondary:focus,
        .faq-question:focus {
            outline: 2px solid #DAA520;
            outline-offset: 2px;
        }
        
        .faq-question {
            cursor: pointer;
        }
        
        .faq-question:focus {
            background-color: rgba(218, 165, 32, 0.1);
        }
    `;
    document.head.appendChild(style);
}

// Initialize focus styles
addFocusStyles();

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll handler
window.addEventListener('scroll', throttle(handleNavbarScroll, 16));

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});

// Set initial body opacity for loading animation
document.body.style.opacity = '0';
