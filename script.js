// ============================================
// DAILIVIO - Premium Frozen Grated Coconut
// JavaScript Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSizeSelector();
    initFormSubmission();
    initSmoothScroll();
    initHeaderSticky();
});

// ============================================
// Mobile Menu Toggle
// ============================================
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = navMenu.querySelectorAll('.nav-link');

    // Toggle menu on button click
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target) || mobileMenuToggle.contains(event.target);
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ============================================
// Product Size Selector
// ============================================
function initSizeSelector() {
    const sizeButtons = document.querySelectorAll('.size-btn');

    sizeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            sizeButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Log selected size (can be used for form submission)
            console.log('Selected size:', this.dataset.size);
        });
    });
}

// ============================================
// Form Submission Handler
// ============================================
function initFormSubmission() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            // Validate form
            if (!validateForm(formData)) {
                alert('Please fill in all required fields correctly.');
                return;
            }

            // Show success message (in a real application, you would send this to a server)
            showFormMessage('success', 'Thank you for your message! We\'ll get back to you soon.');

            // Reset form
            contactForm.reset();

            // Log form data (replace with actual API call)
            console.log('Form submitted with data:', formData);
        });
    }
}

// Form Validation
function validateForm(formData) {
    // Check required fields
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        return false;
    }

    return true;
}

// Show Form Message
function showFormMessage(type, message) {
    const formContainer = document.querySelector('.contact-form');
    const messageDiv = document.createElement('div');

    messageDiv.style.cssText = `
        padding: 1rem;
        margin: 1rem 0;
        border-radius: 8px;
        text-align: center;
        font-weight: 600;
        animation: slideDown 0.3s ease-out;
    `;

    if (type === 'success') {
        messageDiv.style.background = '#4CAF50';
        messageDiv.style.color = 'white';
    } else {
        messageDiv.style.background = '#f44336';
        messageDiv.style.color = 'white';
    }

    messageDiv.textContent = message;

    // Insert message at the top of form container
    formContainer.insertBefore(messageDiv, formContainer.firstChild);

    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

// ============================================
// Smooth Scroll Function
// ============================================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const sectionTop = section.offsetTop - headerHeight;

        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });

        // Close mobile menu if open
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const navMenu = document.getElementById('navMenu');
        if (mobileMenuToggle.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
}

function initSmoothScroll() {
    // Handle internal anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.getElementById(href.slice(1))) {
                e.preventDefault();
                scrollToSection(href.slice(1));
            }
        });
    });
}

// ============================================
// Sticky Header Behavior
// ============================================
function initHeaderSticky() {
    const header = document.getElementById('header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Add/remove shadow on scroll
        if (scrollTop > 50) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// ============================================
// Intersection Observer for Animations
// ============================================
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe feature cards and product cards
    const cards = document.querySelectorAll('.feature-card, .step-card, .product-content');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
}

// Initialize intersection observer on load
window.addEventListener('load', initIntersectionObserver);

// ============================================
// Utility Functions
// ============================================

// Toggle button active state
function toggleButton(buttonElement) {
    buttonElement.classList.toggle('active');
}

// Log analytics event (for integration with analytics tools)
function logAnalyticsEvent(eventName, eventData = {}) {
    console.log(`[Analytics] ${eventName}:`, eventData);
    
    // Uncomment and configure for real analytics service
    // if (window.gtag) {
    //     gtag('event', eventName, eventData);
    // }
}

// ============================================
// Keyboard Navigation
// ============================================
document.addEventListener('keydown', function(event) {
    // Close mobile menu on Escape
    if (event.key === 'Escape') {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const navMenu = document.getElementById('navMenu');
        if (mobileMenuToggle.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }

    // Navigate to sections with keyboard shortcuts
    if (event.ctrlKey || event.metaKey) {
        switch(event.key.toLowerCase()) {
            case 'h':
                event.preventDefault();
                scrollToSection('home');
                break;
            case 'p':
                event.preventDefault();
                scrollToSection('product');
                break;
            case 'a':
                event.preventDefault();
                scrollToSection('about');
                break;
        }
    }
});

// ============================================
// Performance Optimization
// ============================================

// Lazy load images (if images are added)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ============================================
// Console Logging for Development
// ============================================
console.log('%cDailivio Website', 'font-size: 24px; font-weight: bold; color: #2D5A3D;');
console.log('%cPremium Frozen Grated Coconut', 'font-size: 14px; color: #8B6F47;');
console.log('Version: 1.0.0');
console.log('For support, contact: hello@dailivio.com');
