/**
 * Marquee Module
 * Infinite continuous scrolling marquee with alternating directions
 */

const Marquee = (() => {
    'use strict';

    /**
     * Initialize marquee
     */
    const init = () => {
        const marqueeRows = document.querySelectorAll('.marquee__row');
        marqueeRows.forEach(row => {
            initializeRow(row);
        });
    };

    /**
     * Initialize individual marquee row
     * @param {HTMLElement} row - The marquee row element
     */
    const initializeRow = (row) => {
        const track = row.querySelector('.marquee__track');
        if (!track) return;

        const items = track.querySelectorAll('.marquee__item');
        if (items.length === 0) return;

        // Create seamless loop by cloning items
        items.forEach(item => {
            const clone = item.cloneNode(true);
            track.appendChild(clone);
        });

        // Add pause on hover
        row.addEventListener('mouseenter', () => {
            pauseAnimation(track);
        });

        row.addEventListener('mouseleave', () => {
            resumeAnimation(track);
        });

        // Add pause on keyboard focus
        const focusableElements = row.querySelectorAll('button, a, [tabindex]');
        focusableElements.forEach(element => {
            element.addEventListener('focus', () => {
                pauseAnimation(track);
            });

            element.addEventListener('blur', () => {
                resumeAnimation(track);
            });
        });

        // Ensure animation runs if prefers-reduced-motion is not set
        if (!Utils.prefersReducedMotion()) {
            resumeAnimation(track);
        }
    };

    /**
     * Pause animation
     * @param {HTMLElement} track - The track element
     */
    const pauseAnimation = (track) => {
        track.style.animationPlayState = 'paused';
    };

    /**
     * Resume animation
     * @param {HTMLElement} track - The track element
     */
    const resumeAnimation = (track) => {
        track.style.animationPlayState = 'running';
    };

    return {
        init
    };
})();
