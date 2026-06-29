/**
 * Hero Slider Module
 * Dual-axis slider with keyboard and touch support
 */

const HeroSlider = (() => {
    'use strict';

    let state = {
        currentIndex: 0,
        totalItems: 0,
        autoplayInterval: null,
        isAutoplayEnabled: true,
        autoplayDelay: 5000,
        isTransitioning: false
    };

    const selectors = {
        slider: '.hero__slider',
        track: '#hero-slider-track',
        items: '.slider__item',
        prevBtn: '.slider__btn--prev',
        nextBtn: '.slider__btn--next',
        pagination: '.slider__pagination'
    };

    /**
     * Initialize slider
     */
    const init = () => {
        const slider = document.querySelector(selectors.slider);
        if (!slider) return;

        state.totalItems = document.querySelectorAll(selectors.items).length;
        if (state.totalItems === 0) return;

        initializeEventListeners();
        createPaginationDots();
        updateSliderState();
        startAutoplay();
    };

    /**
     * Initialize event listeners
     */
    const initializeEventListeners = () => {
        const slider = document.querySelector(selectors.slider);
        const prevBtn = slider?.querySelector(selectors.prevBtn);
        const nextBtn = slider?.querySelector(selectors.nextBtn);

        if (prevBtn) {
            prevBtn.addEventListener('click', () => goToPrevious());
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => goToNext());
        }

        // Pause autoplay on hover
        slider?.addEventListener('mouseenter', () => stopAutoplay());
        slider?.addEventListener('mouseleave', () => startAutoplay());

        // Pause autoplay on keyboard focus
        slider?.addEventListener('focus', () => stopAutoplay(), true);
        slider?.addEventListener('blur', () => startAutoplay(), true);

        // Keyboard navigation
        document.addEventListener('keydown', (event) => {
            if (!slider?.contains(document.activeElement)) return;

            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goToPrevious();
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                goToNext();
            }
        });

        // Touch support
        if (Utils.isTouchDevice()) {
            initializeTouchSupport();
        }

        // Pagination dots
        const paginationDots = document.querySelectorAll('.pagination__dot');
        paginationDots.forEach((dot, index) => {
            dot.addEventListener('click', () => goToSlide(index));
            dot.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    goToSlide(index);
                }
            });
        });
    };

    /**
     * Initialize touch support
     */
    const initializeTouchSupport = () => {
        const track = document.querySelector(selectors.track);
        if (!track) return;

        let startX = 0;
        let currentX = 0;
        let isDragging = false;

        track.addEventListener('touchstart', (event) => {
            startX = event.touches[0].clientX;
            isDragging = true;
            stopAutoplay();
        }, false);

        track.addEventListener('touchmove', (event) => {
            if (!isDragging) return;
            currentX = event.touches[0].clientX;
        }, false);

        track.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;

            const deltaX = startX - currentX;
            const threshold = 50;

            if (Math.abs(deltaX) > threshold) {
                if (deltaX > 0) {
                    goToNext();
                } else {
                    goToPrevious();
                }
            }

            startAutoplay();
        }, false);
    };

    /**
     * Create pagination dots
     */
    const createPaginationDots = () => {
        const pagination = document.querySelector(selectors.pagination);
        if (!pagination) return;

        pagination.innerHTML = '';

        for (let i = 0; i < state.totalItems; i++) {
            const dot = document.createElement('button');
            dot.className = 'pagination__dot';
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.setAttribute('type', 'button');
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
            
            if (i === 0) {
                dot.classList.add('active');
            }

            pagination.appendChild(dot);
        }
    };

    /**
     * Go to specific slide
     * @param {number} index - The slide index
     */
    const goToSlide = (index) => {
        if (state.isTransitioning) return;
        if (index < 0 || index >= state.totalItems) return;

        state.isTransitioning = true;
        state.currentIndex = index;
        updateSliderState();

        setTimeout(() => {
            state.isTransitioning = false;
        }, 500);

        stopAutoplay();
        startAutoplay();
    };

    /**
     * Go to next slide
     */
    const goToNext = () => {
        const nextIndex = (state.currentIndex + 1) % state.totalItems;
        goToSlide(nextIndex);
    };

    /**
     * Go to previous slide
     */
    const goToPrevious = () => {
        const prevIndex = (state.currentIndex - 1 + state.totalItems) % state.totalItems;
        goToSlide(prevIndex);
    };

    /**
     * Update slider state and UI
     */
    const updateSliderState = () => {
        const items = document.querySelectorAll(selectors.items);
        const dots = document.querySelectorAll('.pagination__dot');
        const prevBtn = document.querySelector(selectors.prevBtn);
        const nextBtn = document.querySelector(selectors.nextBtn);
        const track = document.querySelector(selectors.track);

        // Update items
        items.forEach((item, index) => {
            if (index === state.currentIndex) {
                item.classList.add('active');
                item.setAttribute('aria-hidden', 'false');
            } else {
                item.classList.remove('active');
                item.setAttribute('aria-hidden', 'true');
            }
        });

        // Update pagination dots
        dots.forEach((dot, index) => {
            if (index === state.currentIndex) {
                dot.classList.add('active');
                dot.setAttribute('aria-selected', 'true');
            } else {
                dot.classList.remove('active');
                dot.setAttribute('aria-selected', 'false');
            }
        });

        // Update buttons
        if (prevBtn) {
            prevBtn.disabled = state.totalItems <= 1;
        }
        if (nextBtn) {
            nextBtn.disabled = state.totalItems <= 1;
        }

        // Update track position if needed
        if (track && !Utils.prefersReducedMotion()) {
            const offset = -state.currentIndex * 100;
            track.style.transform = `translateX(${offset}%)`;
        }
    };

    /**
     * Start autoplay
     */
    const startAutoplay = () => {
        if (!state.isAutoplayEnabled) return;

        stopAutoplay();

        state.autoplayInterval = setInterval(() => {
            goToNext();
        }, state.autoplayDelay);
    };

    /**
     * Stop autoplay
     */
    const stopAutoplay = () => {
        if (state.autoplayInterval) {
            clearInterval(state.autoplayInterval);
            state.autoplayInterval = null;
        }
    };

    /**
     * Destroy slider
     */
    const destroy = () => {
        stopAutoplay();
    };

    return {
        init,
        destroy,
        goToSlide,
        goToNext,
        goToPrevious
    };
})();
