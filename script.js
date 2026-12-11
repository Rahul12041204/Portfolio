// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li');

    // Navbar scroll state (styled via CSS .navbar.scrolled)
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Mobile menu toggle
    if (burger && navLinks) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            burger.classList.toggle('toggle');
        });

        // Close mobile menu when clicking a nav link
        navItems.forEach(item => {
            const link = item.querySelector('a');
            if (link) {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('open');
                    burger.classList.remove('toggle');
                });
            }
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                entry.target.style.opacity = '1';
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Expose globally so Firebase module can observe dynamically loaded cards
    window._fadeObserver = fadeObserver;

    // Observe initial elements for fade-in
    document.querySelectorAll('.service-card, .timeline-item, .about-details, .project-card').forEach(el => {
        el.style.opacity = '0';
        fadeObserver.observe(el);
    });

    // Typing animation for hero section (safe against async Firebase updates)
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        let typeTimer = null;
        let activeText = (heroTitle.dataset.targetText || heroTitle.textContent).trim();
        heroTitle.dataset.targetText = activeText;

        function runTypewriter(text) {
            clearTimeout(typeTimer);
            activeText = text;
            heroTitle.dataset.targetText = text;
            let i = 0;
            heroTitle.textContent = '';

            function step() {
                if (heroTitle.dataset.targetText !== text) return;
                i++;
                heroTitle.textContent = text.slice(0, i);
                if (i < text.length) {
                    typeTimer = setTimeout(step, 65);
                } else {
                    typeTimer = null;
                }
            }
            step();
        }

        window.setHeroTitle = function (newText) {
            const cleaned = (newText || '').trim();
            if (!cleaned) return;
            if (cleaned === activeText && (typeTimer !== null || heroTitle.textContent === cleaned)) {
                return;
            }
            clearTimeout(typeTimer);
            typeTimer = null;
            activeText = cleaned;
            heroTitle.dataset.targetText = cleaned;
            heroTitle.textContent = cleaned;
        };

        if (document.readyState === 'complete') {
            runTypewriter(activeText);
        } else {
            heroTitle.textContent = '';
            window.addEventListener('load', () => runTypewriter(heroTitle.dataset.targetText || activeText));
        }
    }

    // Back to Top button functionality
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            backToTopBtn.style.display = window.scrollY > 300 ? 'flex' : 'none';
            backToTopBtn.style.alignItems = 'center';
            backToTopBtn.style.justifyContent = 'center';
        });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Contact section animation
    const contactSection = document.querySelector('.contact');
    if (contactSection) {
        const contactObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const contactInfo = document.querySelector('.contact-info');
                    const contactForm = document.querySelector('.contact-form');
                    if (contactInfo) contactInfo.style.animation = 'fadeIn 0.5s ease forwards';
                    if (contactForm) contactForm.style.animation = 'fadeIn 0.5s ease forwards';
                    contactObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        contactObserver.observe(contactSection);
    }
});
