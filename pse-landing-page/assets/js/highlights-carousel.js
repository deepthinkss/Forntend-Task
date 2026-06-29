/**
 * Highlights Carousel Module
 * Multi-item carousel with auto-play support
 */

const HighlightsCarousel = (() => {
    'use strict';

    let state = {
        currentIndex: 0,
        itemsPerView: 3,
        totalItems: 0,
        autoplayInterval: null,
        isAutoplayEnabled: true,
        autoplayDelay: 6000,
        isTransitioning: false
    };

    const selectors = {
        carousel: '.highlights-carousel',
        track: '#highlights-carousel-track',
        items: '.highlight-card',
        prevBtn: '.highlights-carousel .carousel__btn--prev',
        nextBtn: '.highlights-carousel .carousel__btn--next',
        pagination: '.highlights-carousel .carousel__pagination'
    };

    /**
     * Initialize carousel
     */
    const init = () => {
        const carousel = document.querySelector(selectors.carousel);
        if (!carousel) return;

        state.totalItems = document.querySelectorAll(selectors.items).length;
        if (state.totalItems === 0) return;

        calculateItemsPerView();
        initializeEventListeners();
        createPaginationDots();
        updateCarouselState();
        startAutoplay();

        // Handle window resize
        window.addEventListener('resize', Utils.debounce(handleResize, 250));
    };

    /**
     * Calculate items per view based on viewport
     */
    const calculateItemsPerView = () => {
        const viewport = Utils.getViewportDimensions();

        if (viewport.width < 768) {
            state.itemsPerView = 1;
        } else if (viewport.width < 1024) {
            state.itemsPerView = 2;
        } else {
            state.itemsPerView = 3;
        }
    };

    /**
     * Initialize event listeners
     */
    const initializeEventListeners = () => {
        const carousel = document.querySelector(selectors.carousel);
        const prevBtn = carousel?.querySelector(selectors.prevBtn);
        const nextBtn = carousel?.querySelector(selectors.nextBtn);

        if (prevBtn) {
            prevBtn.addEventListener('click', () => goToNext());
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => goToPrevious());
        }

        // Pause on hover
        carousel?.addEventListener('mouseenter', () => stopAutoplay());
        carousel?.addEventListener('mouseleave', () => startAutoplay());

        // Pause on focus
        carousel?.addEventListener('focus', () => stopAutoplay(), true);
        carousel?.addEventListener('blur', () => startAutoplay(), true);

        // Keyboard navigation
        document.addEventListener('keydown', (event) => {
            if (!carousel?.contains(document.activeElement)) return;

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
        const dots = carousel?.querySelectorAll('.carousel__dot');
        dots?.forEach((dot, index) => {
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
        const maxIndex = Math.max(0, state.totalItems - state.itemsPerView);
        const pageCount = Math.ceil(maxIndex / 1) + 1;

        for (let i = 0; i < pageCount; i++) {
            const dot = document.createElement('button');
            dot.className = 'carousel__dot';
            dot.setAttribute('aria-label', `Go to highlight group ${i + 1}`);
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

        const maxIndex = Math.max(0, state.totalItems - state.itemsPerView);
        if (index < 0 || index > maxIndex) return;

        state.isTransitioning = true;
        state.currentIndex = index;
        updateCarouselState();

        setTimeout(() => {
            state.isTransitioning = false;
        }, 300);

        stopAutoplay();
        startAutoplay();
    };

    /**
     * Go to next slide
     */
    const goToNext = () => {
        const maxIndex = Math.max(0, state.totalItems - state.itemsPerView);
        const nextIndex = Math.min(state.currentIndex + 1, maxIndex);
        goToSlide(nextIndex);
    };

    /**
     * Go to previous slide
     */
    const goToPrevious = () => {
        const prevIndex = Math.max(state.currentIndex - 1, 0);
        goToSlide(prevIndex);
    };

    /**
     * Update carousel state
     */
    const updateCarouselState = () => {
        const track = document.querySelector(selectors.track);
        const dots = document.querySelectorAll('.highlights-carousel .carousel__dot');
        const prevBtn = document.querySelector(selectors.prevBtn);
        const nextBtn = document.querySelector(selectors.nextBtn);
        const maxIndex = Math.max(0, state.totalItems - state.itemsPerView);

        if (!track) return;

        // Update track position
        if (!Utils.prefersReducedMotion()) {
            const offset = -state.currentIndex * (100 / state.itemsPerView);
            track.style.transform = `translateX(${offset}%)`;
        }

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

        // Update button states
        if (prevBtn) {
            prevBtn.disabled = state.currentIndex === 0;
        }
        if (nextBtn) {
            nextBtn.disabled = state.currentIndex === maxIndex;
        }
    };

    /**
     * Handle window resize
     */
    const handleResize = () => {
        calculateItemsPerView();
        createPaginationDots();
        state.currentIndex = 0;
        updateCarouselState();
    };

    /**
     * Start autoplay
     */
    const startAutoplay = () => {
        if (!state.isAutoplayEnabled || Utils.prefersReducedMotion()) return;

        stopAutoplay();

        state.autoplayInterval = setInterval(() => {
            const maxIndex = Math.max(0, state.totalItems - state.itemsPerView);
            if (state.currentIndex >= maxIndex) {
                goToSlide(0);
            } else {
                goToNext();
            }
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

    return {
        init
    };
})();
