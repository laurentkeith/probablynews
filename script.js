document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------
    // Initialize UI Components
    // ----------------------------
    initMobileMenu();
    initHeaderScroll();
    initScrollAnimations();
    initSmoothScrolling();
});

function initMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    if (!mobileMenu) return;

    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (mobileMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Handle clicks on nav links
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Close mobile menu
            mobileMenu.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
            
            // Set active class
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function initHeaderScroll() {
    const header = document.getElementById('header');
    
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Element is visible when 15% is on screen
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add class to trigger CSS transition
                entry.target.classList.add('visible');
                // Unobserve after animating once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in');
    
    animatedElements.forEach((el, index) => {
        // Stagger children if they are cards in a grid
        if (el.classList.contains('grid-cards')) {
            const children = el.children;
            Array.from(children).forEach((child, i) => {
                child.style.transitionDelay = `${i * 0.1}s`;
            });
        }
        
        observer.observe(el);
    });
    
    // Trigger animations instantly if they are already in viewport on load
    setTimeout(() => {
        animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom >= 0) {
                el.classList.add('visible');
            }
        });
    }, 100);
}

function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Calculate position considering fixed header (80px)
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ----------------------------
// Feedback Form Logic
// ----------------------------

function submitFeedback() {
    const btn = document.getElementById('submit-btn');
    const originalText = btn.innerHTML;
    
    // UI state: loading
    btn.innerHTML = 'Submitting... <i class="bx bx-loader-alt bx-spin"></i>';
    btn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        const successState = document.getElementById('success-state');
        if (successState) {
            successState.classList.remove('hidden');
        }
        
        // Restore button state
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 1200);
}

function resetForm() {
    // Hide success state
    const successState = document.getElementById('success-state');
    if (successState) {
        successState.classList.add('hidden');
    }
    
    // Reset form fields
    const form = document.getElementById('feedback-form');
    if (form) {
        form.reset();
    }
}
