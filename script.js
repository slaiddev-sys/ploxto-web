// ============================================
// PLOXTO LANDING PAGE — JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar scroll behavior ---
    const navbar = document.getElementById('navbar');
    let lastScrollY = 0;

    const handleNavScroll = () => {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScrollY = scrollY;
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    /* Parallax Effect (optional, disabled for clarity with slider)
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroVisual = document.querySelector('.hero-visual');
        if (heroVisual) {
            heroVisual.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    }); 
    */

    /* ==========================================
       BEFORE/AFTER SLIDER LOGIC
       ========================================== */
    const sliderContainer = document.getElementById('hero-compare');
    const sliderHandle = document.getElementById('compare-handle');
    const sliderAfter = document.getElementById('compare-after');
    
    if (sliderContainer && sliderHandle && sliderAfter) {
        let isSliding = false;

        const slide = (e) => {
            if (!isSliding) return;
            const containerRect = sliderContainer.getBoundingClientRect();
            // Get x position depending on mouse or touch event
            const x = (e.touches ? e.touches[0].clientX : e.clientX) - containerRect.left;
            
            // Calculate percentage
            let percentage = (x / containerRect.width) * 100;
            
            // Clamp value between 0 and 100
            percentage = Math.max(0, Math.min(percentage, 100));
            
            // Apply percentage
            sliderAfter.style.width = `${percentage}%`;
            sliderHandle.style.left = `${percentage}%`;
        };

        const startSlide = () => {
            isSliding = true;
            sliderContainer.style.cursor = 'grabbing';
        };

        const stopSlide = () => {
            isSliding = false;
            sliderContainer.style.cursor = 'ew-resize';
        };

        // Mouse Events
        sliderContainer.addEventListener('mousedown', startSlide);
        window.addEventListener('mouseup', stopSlide);
        window.addEventListener('mousemove', slide);

        // Touch Events
        sliderContainer.addEventListener('touchstart', startSlide);
        window.addEventListener('touchend', stopSlide);
        window.addEventListener('touchmove', slide);
    }

    // --- Mobile nav toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        // Close nav when clicking a link
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // --- Hero floating particles ---
    const particlesContainer = document.getElementById('hero-particles');
    if (particlesContainer) {
        const particleCount = 30;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${8 + Math.random() * 12}s`;
            particle.style.animationDelay = `${Math.random() * 10}s`;
            particle.style.width = `${1 + Math.random() * 2}px`;
            particle.style.height = particle.style.width;
            particle.style.opacity = `${0.2 + Math.random() * 0.5}`;
            particlesContainer.appendChild(particle);
        }
    }

    // --- Scroll-triggered animations (IntersectionObserver) ---
    const animateElements = () => {
        // Add animate-on-scroll class to target elements
        const selectors = [
            '.feature-card',
            '.step',
            '.showcase-card',
            '.section-header',
            '.app-preview-text',
            '.app-preview-image',
            '.cta-content'
        ];

        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach((el, index) => {
                el.classList.add('animate-on-scroll');
                // Stagger cards
                if (selector === '.feature-card' || selector === '.step') {
                    el.classList.add(`delay-${Math.min(index + 1, 5)}`);
                }
            });
        });

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -40px 0px'
            }
        );

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    };

    animateElements();

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Parallax-like subtle mouse movement on hero ---
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual && window.matchMedia('(min-width: 768px)').matches) {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const moveX = (clientX - centerX) / centerX * 8;
            const moveY = (clientY - centerY) / centerY * 8;

            heroVisual.style.transform = `perspective(1000px) rotateY(${moveX * 0.3}deg) rotateX(${-moveY * 0.3}deg)`;
        });
    }
});
