/**
 * Choose School Module
 * Converts between grid (desktop) and carousel (mobile) views
 */

const ChooseSchool = (() => {
    'use strict';

    let state = {
        currentIndex: 0,
        itemsPerPage: 1,
        totalItems: 0,
        isTransitioning: false
    };

    const selectors = {
        gridDesktop: '#schools-grid-desktop',
        carouselMobile: '#schools-carousel-mobile',
        track: '#schools-carousel-track',
        cards: '.school-card',
        prevBtn: '.schools-carousel .carousel__btn--prev',
        nextBtn: '.schools-carousel .carousel__btn--next',
        pagination: '.schools-carousel .carousel__pagination'
    };

    /**
     * Initialize choose school section
     */
    const init = () => {
        const gridDesktop = document.querySelector(selectors.gridDesktop);
        if (!gridDesktop) return;

        state.totalItems = gridDesktop.querySelectorAll(selectors.cards).length;

        // Setup mobile carousel
        setupMobileCarousel();
        setupEventListeners();
        handleResize();

        // Handle window resize
        window.addEventListener('resize', Utils.debounce(handleResize, 250));
    };

    /**
     * Setup mobile carousel
     */
    const setupMobileCarousel = () => {
        const gridDesktop = document.querySelector(selectors.gridDesktop);
        const track = document.querySelector(selectors.track);

        if (!gridDesktop || !track) return;

        // Clone cards to mobile carousel
        const cards = gridDesktop.querySelectorAll(selectors.cards);
        track.innerHTML = '';

        cards.forEach(card => {
            const clone = card.cloneNode(true);
            const wrapper = document.createElement('div');
            wrapper.className = 'carousel__item';
            wrapper.appendChild(clone);
            track.appendChild(wrapper);
        });

        createPaginationDots();
    };

    /**
     * Setup event listeners
     */
    const setupEventListeners = () => {
        const carouselMobile = document.querySelector(selectors.carouselMobile);
        const prevBtn = carouselMobile?.querySelector(selectors.prevBtn);
        const nextBtn = carouselMobile?.querySelector(selectors.nextBtn);

        if (prevBtn) {
            prevBtn.addEventListener('click', () => goToPrevious());
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => goToNext());
        }

        // Keyboard navigation
        document.addEventListener('keydown', (event) => {
            if (!carouselMobile?.contains(document.activeElement)) return;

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
        const dots = carouselMobile?.querySelectorAll('.carousel__dot');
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
     * Create pagination dots
     */
    const createPaginationDots = () => {
        const pagination = document.querySelector(selectors.pagination);
        if (!pagination) return;

        pagination.innerHTML = '';
        const pageCount = Math.ceil(state.totalItems / state.itemsPerPage);

        for (let i = 0; i < pageCount; i++) {
            const dot = document.createElement('button');
            dot.className = 'carousel__dot';
            dot.setAttribute('aria-label', `Go to school ${i + 1}`);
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
        }, false);
    };

    /**
     * Go to specific slide
     * @param {number} index - The slide index
     */
    const goToSlide = (index) => {
        if (state.isTransitioning) return;

        const maxIndex = Math.ceil(state.totalItems / state.itemsPerPage) - 1;
        if (index < 0 || index > maxIndex) return;

        state.isTransitioning = true;
        state.currentIndex = index;
        updateCarouselState();

        setTimeout(() => {
            state.isTransitioning = false;
        }, 300);
    };

    /**
     * Go to next slide
     */
    const goToNext = () => {
        const maxIndex = Math.ceil(state.totalItems / state.itemsPerPage) - 1;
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
        const dots = document.querySelectorAll('.carousel__dot');
        const prevBtn = document.querySelector(selectors.prevBtn);
        const nextBtn = document.querySelector(selectors.nextBtn);
        const maxIndex = Math.ceil(state.totalItems / state.itemsPerPage) - 1;

        if (!track) return;

        // Update track position
        if (!Utils.prefersReducedMotion()) {
            const offset = -state.currentIndex * 100;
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
        const viewport = Utils.getViewportDimensions();
        const isMobile = viewport.width < 768;

        const gridDesktop = document.querySelector(selectors.gridDesktop);
        const carouselMobile = document.querySelector(selectors.carouselMobile);

        if (isMobile) {
            gridDesktop?.style.display === 'none';
            carouselMobile?.style.display = 'block';
            state.itemsPerPage = 1;
        } else {
            gridDesktop?.style.display = 'grid';
            carouselMobile?.style.display = 'none';
        }

        // Reset carousel state
        state.currentIndex = 0;
        updateCarouselState();
    };

    return {
        init
    };
})();
