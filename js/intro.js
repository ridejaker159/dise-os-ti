/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  TECHNOLOGICAL IMPERIUS — DISEÑOS Y SISTEMAS               ║
 * ║  Cinematic Intro Controller                                 ║
 * ║  Version: 1.0.0                                             ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

'use strict';

const Intro = {
    /** Duration in ms before auto-dismiss */
    DURATION: 5300,

    /** Session key to track if intro was already shown */
    SESSION_KEY: 'ti_intro_shown',

    init() {
        const overlay = document.getElementById('intro-overlay');
        if (!overlay) return;

        // Skip intro if already seen this session
        if (this._wasShown()) {
            overlay.remove();
            document.body.classList.remove('intro-active');
            return;
        }

        document.body.classList.add('intro-active');
        this._lockScroll();
        this._bindSkip(overlay);
        this._scheduleEnd(overlay);
    },

    /* ── Skip Button & Click-to-Skip ── */
    _bindSkip(overlay) {
        const skipBtn = overlay.querySelector('.intro-skip-btn');
        if (skipBtn) {
            skipBtn.addEventListener('click', () => this._end(overlay));
        }
        // Also allow pressing Escape or Enter
        const keyHandler = (e) => {
            if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
                this._end(overlay);
                document.removeEventListener('keydown', keyHandler);
            }
        };
        document.addEventListener('keydown', keyHandler);
    },

    /* ── Auto-dismiss timer ── */
    _scheduleEnd(overlay) {
        this._timer = setTimeout(() => {
            this._end(overlay);
        }, this.DURATION);
    },

    /* ── End Intro ── */
    _end(overlay) {
        if (this._ended) return;
        this._ended = true;

        clearTimeout(this._timer);

        // Trigger exit animation
        overlay.classList.add('finished');

        // Mark as shown for this session
        this._markShown();

        // Cleanup after animation ends
        const cleanup = () => {
            this._unlockScroll();
            document.body.classList.remove('intro-active');
            overlay.remove();
        };

        overlay.addEventListener('animationend', cleanup, { once: true });

        // Fallback cleanup if animationend doesn't fire
        setTimeout(cleanup, 1200);
    },

    /* ── Scroll Lock ── */
    _lockScroll() {
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
    },

    _unlockScroll() {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
    },

    /* ── Session Tracking ── */
    _wasShown() {
        try {
            return sessionStorage.getItem(this.SESSION_KEY) === '1';
        } catch {
            return false;
        }
    },

    _markShown() {
        try {
            sessionStorage.setItem(this.SESSION_KEY, '1');
        } catch {
            // Private browsing or quota exceeded — silently ignore
        }
    }
};

/* ── Initialize when DOM is ready ── */
document.addEventListener('DOMContentLoaded', () => {
    Intro.init();
});
