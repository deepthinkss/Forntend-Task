/**
 * Main Initialization File
 * Initializes all modules and components
 */

(() => {
    'use strict';

    /**
     * Initialize when DOM is ready
     */
    const init = () => {
        // Initialize accessibility first
        Accessibility.init();
        Accessibility.respectReducedMotion();

        // Initialize components
        HeroSlider.init();
        Marquee.init();
        ChooseSchool.init();
        HighlightsCarousel.init();

        // Initialize form
        const enquiryForm = document.getElementById('enquiry-form');
        if (enquiryForm) {
            FormValidator.initializeForm(enquiryForm, handleFormSubmit);
        }

        // Add smooth scroll behavior
        setupSmoothScroll();

        // Handle any errors
        handleErrors();

        // Log initialization complete
        console.log('PSE Landing Page initialized successfully');
    };

    /**
     * Handle form submission
     * @param {Object} formData - The form data
     */
    const handleFormSubmit = (formData) => {
        console.log('Form submitted:', formData);

        // Send data to server
        fetch('/api/enquiry', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
            .then(response => response.json())
            .then(data => {
                // Show success message
                Accessibility.announce('Thank you! Your enquiry has been submitted successfully.', 'assertive');
                console.log('Enquiry submitted:', data);

                // Optional: Reset form
                document.getElementById('enquiry-form').reset();
            })
            .catch(error => {
                console.error('Error submitting form:', error);
                Accessibility.announce('Error submitting form. Please try again.', 'assertive');
            });
    };

    /**
     * Setup smooth scroll for internal links
     */
    const setupSmoothScroll = () => {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (event) => {
                const href = link.getAttribute('href');
                if (href === '#') {
                    event.preventDefault();
                    return;
                }

                const target = document.querySelector(href);
                if (target) {
                    event.preventDefault();
                    Utils.scrollToElement(target, 80);
                    target.focus();
                }
            });
        });
    };

    /**
     * Handle global errors
     */
    const handleErrors = () => {
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
        });

        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
        });
    };

    /**
     * Detect browser capabilities and log warnings
     */
    const checkBrowserCapabilities = () => {
        const capabilities = {
            flexbox: CSS.supports('display', 'flex'),
            grid: CSS.supports('display', 'grid'),
            customProperties: CSS.supports('--test', '0'),
            intersectionObserver: 'IntersectionObserver' in window,
            mutationObserver: 'MutationObserver' in window,
            touchSupport: Utils.isTouchDevice(),
            reducedMotion: Utils.prefersReducedMotion()
        };

        console.log('Browser capabilities:', capabilities);

        // Warn if critical features are missing
        if (!capabilities.flexbox || !capabilities.grid) {
            console.warn('This browser does not support modern CSS features');
        }
    };

    /**
     * Start initialization when DOM is ready
     */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Check browser capabilities
    checkBrowserCapabilities();
})();
