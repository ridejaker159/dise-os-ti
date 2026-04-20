/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  TECHNOLOGICAL IMPERIUS — DISEÑOS Y SISTEMAS               ║
 * ║  Visual Effects & Animations Engine                         ║
 * ║  Version: 2.0.0                                             ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    Effects.init();
});

const Effects = {
    init() {
        this.revealOnScroll();
        this.particles();
        this.customCursor();
        this.pageLoader();
        this.tiltCards();
    },

    /* ── Reveal Elements on Scroll ── */
    revealOnScroll() {
        const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
        if (!elements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.08,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(el => observer.observe(el));
    },

    /* ── Particles System ── */
    particles() {
        const container = document.getElementById('particles-container');
        if (!container) return;

        const count = Math.min(window.innerWidth / 25, 50);

        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const size = Math.random() * 2.5 + 0.5;
            p.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: pulseGlow ${Math.random() * 4 + 3}s infinite ${Math.random() * 5}s;
            `;
            container.appendChild(p);
        }
    },

    /* ── Custom Cursor (Desktop Only) ── */
    customCursor() {
        if (window.matchMedia('(pointer: coarse)').matches) return;
        if (window.innerWidth < 1024) return;

        const dot = document.createElement('div');
        dot.className = 'cursor-dot';
        const ring = document.createElement('div');
        ring.className = 'cursor-ring';
        document.body.appendChild(dot);
        document.body.appendChild(ring);

        let mouseX = 0, mouseY = 0;
        let ringX = 0, ringY = 0;
        let isActive = false;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (!isActive) {
                isActive = true;
                dot.classList.add('active');
                ring.classList.add('active');
            }

            dot.style.left = mouseX - 4 + 'px';
            dot.style.top = mouseY - 4 + 'px';
        });

        const animateRing = () => {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            ring.style.left = ringX - 20 + 'px';
            ring.style.top = ringY - 20 + 'px';
            requestAnimationFrame(animateRing);
        };
        animateRing();

        // Enlarge on hoverable elements
        const hoverables = document.querySelectorAll('a, button, .service-card, .pricing-card, .system-card, .testimonial-card, .promo-card');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => ring.classList.add('hover'));
            el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
        });

        // Hide when leaving window
        document.addEventListener('mouseleave', () => {
            dot.classList.remove('active');
            ring.classList.remove('active');
            isActive = false;
        });

        document.addEventListener('mouseenter', () => {
            dot.classList.add('active');
            ring.classList.add('active');
            isActive = true;
        });
    },

    /* ── Page Loader ── */
    pageLoader() {
        const loader = document.getElementById('page-loader');
        if (!loader) return;

        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('loaded');
                setTimeout(() => loader.remove(), 600);
            }, 400);
        });
    },

    /* ── 3D Tilt Cards ── */
    tiltCards() {
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const cards = document.querySelectorAll('.tilt-card');
        if (!cards.length) return;

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });
    }
};
