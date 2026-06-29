/**
 * Utility Functions
 * Common helper functions for the landing page
 */

const Utils = (() => {
    'use strict';

    /**
     * Debounce function to limit how often a function is called
     * @param {Function} func - The function to debounce
     * @param {number} wait - The debounce delay in milliseconds
     * @returns {Function} - The debounced function
     */
    const debounce = (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    /**
     * Throttle function to limit function calls over time
     * @param {Function} func - The function to throttle
     * @param {number} limit - The throttle delay in milliseconds
     * @returns {Function} - The throttled function
     */
    const throttle = (func, limit) => {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    /**
     * Check if element is in viewport
     * @param {Element} element - The element to check
     * @returns {boolean} - True if element is in viewport
     */
    const isInViewport = (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    };

    /**
     * Add event listener with cleanup
     * @param {Element} element - The target element
     * @param {string} eventType - The event type
     * @param {Function} handler - The event handler
     * @returns {Function} - Function to remove the listener
     */
    const addEventListenerWithCleanup = (element, eventType, handler) => {
        element.addEventListener(eventType, handler);
        return () => {
            element.removeEventListener(eventType, handler);
        };
    };

    /**
     * Detect if user prefers reduced motion
     * @returns {boolean} - True if user prefers reduced motion
     */
    const prefersReducedMotion = () => {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    };

    /**
     * Detect touch device capability
     * @returns {boolean} - True if device supports touch
     */
    const isTouchDevice = () => {
        return (
            (typeof window !== 'undefined' &&
                ('ontouchstart' in window ||
                    (window.DocumentTouch &&
                        typeof document !== 'undefined' &&
                        document instanceof window.DocumentTouch))) ||
            (typeof navigator !== 'undefined' &&
                (navigator.maxTouchPoints > 0 ||
                    navigator.msMaxTouchPoints > 0))
        );
    };

    /**
     * Get closest parent element matching selector
     * @param {Element} element - The starting element
     * @param {string} selector - The CSS selector
     * @returns {Element|null} - The matching parent or null
     */
    const closest = (element, selector) => {
        return element.closest(selector) || null;
    };

    /**
     * Smooth scroll to element
     * @param {Element} element - The target element
     * @param {number} offset - Offset from top in pixels
     */
    const scrollToElement = (element, offset = 0) => {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    };

    /**
     * Serialize form data to object
     * @param {FormElement} form - The form element
     * @returns {Object} - Form data as object
     */
    const serializeForm = (form) => {
        const formData = new FormData(form);
        const data = {};
        for (const [key, value] of formData) {
            data[key] = value;
        }
        return data;
    };

    /**
     * Validate email address
     * @param {string} email - The email to validate
     * @returns {boolean} - True if email is valid
     */
    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    /**
     * Validate phone number (basic validation)
     * @param {string} phone - The phone number to validate
     * @returns {boolean} - True if phone is valid
     */
    const isValidPhone = (phone) => {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        return phoneRegex.length >= 10 && phoneRegex.test(phone);
    };

    /**
     * Format currency
     * @param {number} amount - The amount to format
     * @param {string} currency - The currency code (default 'INR')
     * @returns {string} - Formatted currency string
     */
    const formatCurrency = (amount, currency = 'INR') => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: currency
        }).format(amount);
    };

    /**
     * Get random number between min and max
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @returns {number} - Random number
     */
    const getRandomNumber = (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    };

    /**
     * Deep clone an object
     * @param {Object} obj - Object to clone
     * @returns {Object} - Cloned object
     */
    const deepClone = (obj) => {
        if (obj === null || typeof obj !== 'object') return obj;
        if (obj instanceof Date) return new Date(obj.getTime());
        if (obj instanceof Array) return obj.map(item => deepClone(item));
        if (obj instanceof Object) {
            const cloned = {};
            for (const key in obj) {
                if (obj.hasOwnProperty(key)) {
                    cloned[key] = deepClone(obj[key]);
                }
            }
            return cloned;
        }
    };

    /**
     * Wait for element to exist in DOM
     * @param {string} selector - The CSS selector
     * @param {number} timeout - Timeout in milliseconds (default 10000)
     * @returns {Promise<Element>} - Promise that resolves with element
     */
    const waitForElement = (selector, timeout = 10000) => {
        return new Promise((resolve, reject) => {
            const element = document.querySelector(selector);
            if (element) {
                resolve(element);
                return;
            }

            const observer = new MutationObserver(() => {
                const element = document.querySelector(selector);
                if (element) {
                    observer.disconnect();
                    resolve(element);
                }
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true
            });

            setTimeout(() => {
                observer.disconnect();
                reject(new Error(`Element not found: ${selector}`));
            }, timeout);
        });
    };

    /**
     * Get viewport dimensions
     * @returns {Object} - Object with width and height
     */
    const getViewportDimensions = () => {
        return {
            width: window.innerWidth || document.documentElement.clientWidth,
            height: window.innerHeight || document.documentElement.clientHeight
        };
    };

    /**
     * Check if element has class
     * @param {Element} element - The element to check
     * @param {string} className - The class name
     * @returns {boolean} - True if element has class
     */
    const hasClass = (element, className) => {
        return element.classList.contains(className);
    };

    /**
     * Add class to element
     * @param {Element} element - The element
     * @param {string} className - The class name
     */
    const addClass = (element, className) => {
        element.classList.add(className);
    };

    /**
     * Remove class from element
     * @param {Element} element - The element
     * @param {string} className - The class name
     */
    const removeClass = (element, className) => {
        element.classList.remove(className);
    };

    /**
     * Toggle class on element
     * @param {Element} element - The element
     * @param {string} className - The class name
     * @returns {boolean} - True if class was added
     */
    const toggleClass = (element, className) => {
        return element.classList.toggle(className);
    };

    return {
        debounce,
        throttle,
        isInViewport,
        addEventListenerWithCleanup,
        prefersReducedMotion,
        isTouchDevice,
        closest,
        scrollToElement,
        serializeForm,
        isValidEmail,
        isValidPhone,
        formatCurrency,
        getRandomNumber,
        deepClone,
        waitForElement,
        getViewportDimensions,
        hasClass,
        addClass,
        removeClass,
        toggleClass
    };
})();
