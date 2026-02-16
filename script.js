/**
 * ASPRA - Premium HVAC Website
 * Advanced JavaScript with GSAP, Canvas, and Smooth Scroll
 */

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initLoadingScreen();
    initLenis();
    initCustomCursor();
    initScrollProgress();
    initBackToTop();
    initHeader();
    initMobileMenu();
    initParticles();
    initHeroSlider();
    initHeroAnimations();
    initScrollAnimations();
    initCounters();
    initTestimonialsCarousel();
    initContactForm();
});

// ========================================
// LOADING SCREEN (INTELLIGENT)
// ========================================
function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    const minLoadTime = 1200;
    const startTime = Date.now();

    function hideLoader() {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(0, minLoadTime - elapsedTime);

        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            document.body.classList.add('loaded');

            setTimeout(() => {
                animateHeroElements();
            }, 300);
        }, remainingTime);
    }

    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader);
        setTimeout(hideLoader, 5000);
    }
}

// ========================================
// LENIS SMOOTH SCROLL
// ========================================
let lenis;

function initLenis() {
    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    // On connecte Lenis Ã  ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // CRUCIAL : On utilise le ticker GSAP pour piloter Lenis
    // (Suppression de la boucle requestAnimationFrame manuelle qui causait le bug)
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
}

// ========================================
// CUSTOM CURSOR
// ========================================
function initCustomCursor() {
    // Check if touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
        return;
    }

    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor animation
    function animateCursor() {
        // Cursor ring follows with delay
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        // Dot follows closely
        dotX += (mouseX - dotX) * 0.5;
        dotY += (mouseY - dotY) * 0.5;
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Hover effects on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .service-card, .nav-btn, .dot');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
}

// ========================================
// SCROLL PROGRESS BAR
// ========================================
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = scrollTop / docHeight;

        progressBar.style.transform = `scaleX(${scrollPercent})`;
    }, { passive: true });
}

// ========================================
// BACK TO TOP BUTTON
// ========================================
function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    if (!backToTopBtn) return;

    function toggleBackToTop() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener('click', () => {
        if (lenis) {
            lenis.scrollTo(0, { duration: 1.1 });
            return;
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========================================
// HEADER BEHAVIOR
// ========================================
function initHeader() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        // Add/remove scrolled class
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });
}

// ========================================
// MOBILE MENU
// ========================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');

        // Prevent body scroll when menu is open
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ========================================
// PARTICLES CANVAS
// ========================================
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    let isActive = true;

    // Check if touch device (reduce particles)
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    const particleCount = isTouchDevice ? 25 : 60;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.color = Math.random() > 0.5 ? '#38bdf8' : '#2dd4bf'; // Bleu ciel et vert d'eau
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Wrap around edges
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Draw connections between nearby particles
    function drawConnections() {
        const maxDistance = 100;
        const maxConnections = 3;

        for (let i = 0; i < particles.length; i++) {
            let connections = 0;

            for (let j = i + 1; j < particles.length; j++) {
                if (connections >= maxConnections) break;

                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    const opacity = (1 - distance / maxDistance) * 0.2;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${opacity})`; // Bleu ciel lumineux
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                    connections++;
                }
            }
        }
    }

    // Animation loop
    let frameCount = 0;
    function animate() {
        if (!isActive) return;

        // Render every 2nd frame for performance (30fps)
        frameCount++;
        if (frameCount % 2 !== 0) {
            animationId = requestAnimationFrame(animate);
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        drawConnections();

        animationId = requestAnimationFrame(animate);
    }

    animate();

    // Pause when not visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            isActive = entry.isIntersecting;
            if (isActive && !animationId) {
                animate();
            }
        });
    }, { threshold: 0.1 });

    observer.observe(canvas);

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        cancelAnimationFrame(animationId);
        observer.disconnect();
    });
}

// ========================================
// HERO SLIDER
// ========================================
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    let current = 0;
    let slideInterval; // On crée une variable pour stocker notre minuteur

    if (!slides.length || !dots.length) {
        return;
    }

    function goToSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');

        gsap.fromTo(
            slides[index].querySelector('.slide-content'),
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
        );
    }

    goToSlide(current);

    // Fonction pour démarrer le slider automatique
    function startAutoSlide() {
        slideInterval = setInterval(() => {
            current = (current + 1) % slides.length;
            goToSlide(current);
        }, 3500); // <-- Changé à 3.5 secondes pour plus de dynamisme
    }

    // On lance l'automatisme au chargement
    startAutoSlide();

    // Quand on clique sur un point...
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            current = idx;
            goToSlide(current);
            // ... on ARRÊTE DÉFINITIVEMENT le slider automatique !
            clearInterval(slideInterval);
        });
    });
}

// ========================================
// HERO ANIMATIONS
// ========================================
function initHeroAnimations() {
    if (!document.querySelector('.hero-line')) {
        return;
    }

    // Set initial states
    gsap.set('.hero-line', { opacity: 0, y: 50 });
    gsap.set('.hero-subtitle', { opacity: 0, x: -30 });
    gsap.set('.btn-hero', { opacity: 0, scale: 0.8 });
}

function animateHeroElements() {
    if (!document.querySelector('.hero-line')) {
        return;
    }

    const tl = gsap.timeline();

    // Animate headline lines
    tl.to('.hero-line.line-1', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    })
        .to('.hero-line.line-2', {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.6')
        .to('.hero-subtitle', {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: 'power2.out'
        }, '-=0.4')
        .to('.btn-hero', {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: 'back.out(1.7)'
        }, '-=0.2');
}

// ========================================
// SCROLL ANIMATIONS (GSAP ScrollTrigger)
// ========================================
function initScrollAnimations() {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Stats Section
    gsap.from('.stat-item', {
        scrollTrigger: {
            trigger: '.stats-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    });

    gsap.from('.stat-icon', {
        scrollTrigger: {
            trigger: '.stats-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        stagger: 0.15,
        delay: 0.3,
        ease: 'back.out(1.7)'
    });

    gsap.to('.stat-line', {
        scrollTrigger: {
            trigger: '.stats-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        scaleX: 1,
        duration: 0.6,
        stagger: 0.15,
        delay: 0.5,
        ease: 'power2.out'
    });

    // Services Section
    gsap.from('.services-section .section-title', {
        scrollTrigger: {
            trigger: '.services-section',
            start: 'top 75%',
            toggleActions: 'play none none none'
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 75%',
            toggleActions: 'play none none none'
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    });

    // Why Section
    gsap.from('.why-section .section-title', {
        scrollTrigger: {
            trigger: '.why-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.why-item', {
        scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
    });

    gsap.from('.why-icon', {
        scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        scale: 0.8,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.2,
        ease: 'back.out(1.7)'
    });

    // Process Section
    gsap.from('.process-section .section-title', {
        scrollTrigger: {
            trigger: '.process-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.to('.timeline-line', {
        scrollTrigger: {
            trigger: '.process-timeline',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        scaleY: 1,
        duration: 1.5,
        ease: 'power2.out'
    });

    gsap.to('.step-number', {
        scrollTrigger: {
            trigger: '.process-timeline',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.2,
        delay: 0.3,
        ease: 'back.out(1.7)'
    });

    document.querySelectorAll('.process-step:nth-child(odd) .step-content').forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out'
        });
    });

    document.querySelectorAll('.process-step:nth-child(even) .step-content').forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out'
        });
    });

    // Testimonials Section
    gsap.from('.testimonials-section .section-title', {
        scrollTrigger: {
            trigger: '.testimonials-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.testimonials-carousel', {
        scrollTrigger: {
            trigger: '.testimonials-carousel',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        scale: 0.95,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out'
    });

    // Contact Section
    gsap.from('.contact-section .section-title', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.info-item', {
        scrollTrigger: {
            trigger: '.info-items',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out'
    });

    gsap.from('.contact-form-wrapper', {
        scrollTrigger: {
            trigger: '.contact-form-wrapper',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        x: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    // Portfolio Section
    gsap.from('.portfolio-section .section-title', {
        scrollTrigger: {
            trigger: '.portfolio-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.portfolio-item', {
        scrollTrigger: {
            trigger: '.portfolio-grid',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out'
    });

    // Footer
    gsap.from('.footer', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 95%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    });
}

// ========================================
// ANIMATED COUNTERS
// ========================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-item');

    counters.forEach(counterBox => {
        const counterElement = counterBox.querySelector('.counter');
        const targetValue = parseInt(counterBox.dataset.count);

        ScrollTrigger.create({
            trigger: counterBox,
            start: 'top 85%',
            once: true,
            onEnter: () => {
                let progress = { val: 0 };
                gsap.to(progress, {
                    val: targetValue,
                    duration: 2,
                    ease: 'power2.out',
                    onUpdate: function () {
                        counterElement.textContent = Math.floor(progress.val);
                    }
                });
            }
        });
    });
}

// ========================================
// TESTIMONIALS CAROUSEL
// ========================================
function initTestimonialsCarousel() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentSlide = 0;
    let autoPlayInterval;
    const autoPlayDelay = 5000;

    function goToSlide(index) {
        // Remove active class from current
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');

        // Update index
        currentSlide = index;
        if (currentSlide >= slides.length) currentSlide = 0;
        if (currentSlide < 0) currentSlide = slides.length - 1;

        // Add active class to new
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    // Event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoPlay();
        });
    });

    // Auto-play
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    // Start auto-play
    startAutoPlay();

    // Pause on hover
    const carousel = document.querySelector('.testimonials-carousel');
    carousel.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });

    carousel.addEventListener('mouseleave', () => {
        startAutoPlay();
    });
}

// ========================================
// CONTACT FORM (AJAX FORMSPREE)
// ========================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('formSuccess');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validation basique
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        if (!data.name || !data.email || !data.message) {
            showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
            return;
        }

        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;

        // UI: Mode chargement
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
        submitBtn.disabled = true;

        try {
            // Envoi en arrière-plan (AJAX)
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    Accept: 'application/json'
                }
            });

            if (response.ok) {
                // Succès !
                form.style.display = 'none';
                successMessage.classList.add('show');
                form.reset();
                showNotification('Message envoyé avec succès !', 'success');
            } else {
                // Erreur de Formspree (ex: email invalide)
                const errorData = await response.json();
                let errorMsg = 'Une erreur est survenue lors de l\'envoi.';
                if (Object.hasOwn(errorData, 'errors')) {
                    errorMsg = errorData.errors.map(error => error.message).join(', ');
                }
                showNotification(errorMsg, 'error');
            }
        } catch (error) {
            // Erreur réseau (pas d'internet, etc)
            showNotification('Erreur réseau. Veuillez vérifier votre connexion.', 'error');
        } finally {
            // Quoi qu'il arrive, on remet le bouton à son état normal
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });

    // Input focus effects (On garde ton effet CSS très sympa)
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });
}

// ========================================
// NOTIFICATION SYSTEM
// ========================================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    // Styles
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${type === 'success' ? '#2ed573' : type === 'error' ? '#ff4757' : '#3742fa'};
        color: white;
        padding: 15px 25px;
        border-radius: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: 'Open Sans', sans-serif;
        font-size: 0.95rem;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(150%);
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    `;

    document.body.appendChild(notification);

    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
    });

    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target && lenis) {
            lenis.scrollTo(target, {
                offset: -80,
                duration: 1.2
            });
        }
    });
});

// ========================================
// PARALLAX EFFECTS
// ========================================
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;

    // Parallax for gradient orbs
    const blueOrb = document.querySelector('.hero-gradient-blue');
    const redOrb = document.querySelector('.hero-gradient-red');

    if (blueOrb && redOrb) {
        blueOrb.style.transform = `translateY(${scrolled * 0.2}px)`;
        redOrb.style.transform = `translateY(${scrolled * 0.15}px)`;
    }
}, { passive: true });

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================
// Pause animations when tab is hidden
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        gsap.globalTimeline.pause();
    } else {
        gsap.globalTimeline.resume();
    }
});

// Console message
console.log('%c ASPRA ', 'background: linear-gradient(90deg, #3742fa, #ff4757); color: white; font-size: 24px; font-weight: bold; padding: 10px 20px;');
console.log('%c Premium HVAC Solutions ', 'color: #3742fa; font-size: 14px;');

