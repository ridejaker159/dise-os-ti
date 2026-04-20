/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  TECHNOLOGICAL IMPERIUS — DISEÑOS Y SISTEMAS               ║
 * ║  Main JavaScript                                            ║
 * ║  Version: 2.0.0                                             ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

'use strict';

/* ─── DOM Ready ─── */
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

/* ─── Main Application ─── */
const App = {
    init() {
        this.navbar();
        this.mobileMenu();
        this.smoothScroll();
        this.activeNavHighlight();
        this.magneticButtons();
        this.counterAnimation();
        this.lazyImages();
    },

    /* ── Navbar Scroll Effect ── */
    navbar() {
        const nav = document.getElementById('main-nav');
        if (!nav) return;

        let lastScroll = 0;
        let ticking = false;

        const handleScroll = () => {
            const scrollY = window.scrollY;

            if (scrollY > 80) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }

            // Auto-hide on scroll down, show on scroll up
            if (scrollY > 300) {
                if (scrollY > lastScroll && scrollY - lastScroll > 10) {
                    nav.style.transform = 'translateY(-100%)';
                } else if (lastScroll - scrollY > 10) {
                    nav.style.transform = 'translateY(0)';
                }
            } else {
                nav.style.transform = 'translateY(0)';
            }

            lastScroll = scrollY;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(handleScroll);
                ticking = true;
            }
        }, { passive: true });
    },

    /* ── Mobile Menu Toggle ── */
    mobileMenu() {
        const toggle = document.getElementById('mobile-toggle');
        const menu = document.getElementById('mobile-menu');
        if (!toggle || !menu) return;

        toggle.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('open');
            const icon = toggle.querySelector('.material-symbols-outlined');
            if (icon) {
                icon.textContent = isOpen ? 'close' : 'menu';
            }
            toggle.setAttribute('aria-expanded', isOpen);
        });

        // Close on link click
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('open');
                const icon = toggle.querySelector('.material-symbols-outlined');
                if (icon) icon.textContent = 'menu';
                toggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && !toggle.contains(e.target) && menu.classList.contains('open')) {
                menu.classList.remove('open');
                const icon = toggle.querySelector('.material-symbols-outlined');
                if (icon) icon.textContent = 'menu';
            }
        });
    },

    /* ── Smooth Scroll ── */
    smoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    const offset = 100;
                    const top = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            });
        });
    },

    /* ── Active Navigation Highlight ── */
    activeNavHighlight() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-links a, .mobile-menu a');

        if (!sections.length || !navLinks.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, {
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        });

        sections.forEach(section => observer.observe(section));
    },

    /* ── Magnetic Buttons ── */
    magneticButtons() {
        if (window.matchMedia('(pointer: coarse)').matches) return;

        document.querySelectorAll('.magnetic-button').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.02)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0) scale(1)';
            });
        });
    },

    /* ── Counter Animation ── */
    counterAnimation() {
        const counters = document.querySelectorAll('[data-count]');
        if (!counters.length) return;

        const animateCounter = (el) => {
            const target = parseInt(el.dataset.count, 10);
            const duration = 2000;
            const startTime = performance.now();
            const suffix = el.dataset.suffix || '';

            const tick = (now) => {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);

                el.textContent = current + suffix;

                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    el.textContent = target + suffix;
                }
            };

            requestAnimationFrame(tick);
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    },

    /* ── Lazy Image Loading ── */
    lazyImages() {
        const images = document.querySelectorAll('img[data-src]');
        if (!images.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '50px' });

        images.forEach(img => observer.observe(img));
    }
};
