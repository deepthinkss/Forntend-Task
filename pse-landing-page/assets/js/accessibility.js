/**
 * Accessibility Module
 * Handles accessibility features and WCAG 2.2 AA compliance
 */

const Accessibility = (() => {
    'use strict';

    /**
     * Initialize accessibility features
     */
    const init = () => {
        enhanceFocusManagement();
        improveSemantics();
        addSkipLinks();
        handleKeyboardNavigation();
        announceUpdates();
    };

    /**
     * Enhance focus management
     */
    const enhanceFocusManagement = () => {
        const focusableElements = document.querySelectorAll(
            'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        focusableElements.forEach(element => {
            // Ensure all interactive elements have proper focus styling
            element.addEventListener('focus', () => {
                element.setAttribute('data-focused', 'true');
            });

            element.addEventListener('blur', () => {
                element.removeAttribute('data-focused');
            });
        });

        // Skip links
        document.addEventListener('keydown', (event) => {
            if (event.key === 's' && (event.ctrlKey || event.metaKey)) {
                event.preventDefault();
                const skipLink = document.querySelector('.skip-link');
                if (skipLink) {
                    skipLink.focus();
                }
            }
        });
    };

    /**
     * Improve semantic markup
     */
    const improveSemantics = () => {
        // Ensure all sections have proper ARIA labels
        const sections = document.querySelectorAll('section');
        sections.forEach((section, index) => {
            if (!section.getAttribute('aria-label') && !section.getAttribute('aria-labelledby')) {
                const heading = section.querySelector('h1, h2, h3, h4, h5, h6');
                if (heading) {
                    if (!heading.id) {
                        heading.id = `section-heading-${index}`;
                    }
                    section.setAttribute('aria-labelledby', heading.id);
                }
            }
        });

        // Ensure landmark elements have proper roles
        const header = document.querySelector('header');
        if (header) {
            header.setAttribute('role', 'banner');
        }

        const footer = document.querySelector('footer');
        if (footer) {
            footer.setAttribute('role', 'contentinfo');
        }

        const main = document.querySelector('main');
        if (main) {
            main.setAttribute('role', 'main');
        }
    };

    /**
     * Add skip links for better navigation
     */
    const addSkipLinks = () => {
        const skipLink = document.querySelector('.skip-link');
        if (skipLink) {
            skipLink.addEventListener('click', (event) => {
                event.preventDefault();
                const mainContent = document.querySelector('#main-content');
                if (mainContent) {
                    mainContent.focus();
                    mainContent.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
    };

    /**
     * Handle keyboard navigation
     */
    const handleKeyboardNavigation = () => {
        // Escape key closes menus/modals if any
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                // Close any open dropdowns or modals
                const openElements = document.querySelectorAll('[aria-expanded="true"]');
                openElements.forEach(element => {
                    element.setAttribute('aria-expanded', 'false');
                });
            }
        });

        // Tab key management
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Tab') {
                // Trap focus within modals if present
                // This can be expanded based on modal implementation
            }
        });
    };

    /**
     * Announce live updates for screen readers
     */
    const announceUpdates = () => {
        // Create live region for announcements
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('role', 'status');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.id = 'aria-live-region';
        document.body.appendChild(liveRegion);
    };

    /**
     * Announce message to screen readers
     * @param {string} message - The message to announce
     * @param {string} priority - 'polite' or 'assertive'
     */
    const announce = (message, priority = 'polite') => {
        const liveRegion = document.querySelector('#aria-live-region');
        if (liveRegion) {
            liveRegion.setAttribute('aria-live', priority);
            liveRegion.textContent = message;
        }
    };

    /**
     * Ensure color contrast meets WCAG standards
     */
    const validateColorContrast = () => {
        // This is a helper function that can be used during development
        // to validate color contrast ratios
        const elements = document.querySelectorAll('[role], [aria-label], button, a, input, textarea, select');
        // Implementation would go here to check contrast ratios
        // This is typically done with automated tools
    };

    /**
     * Respect prefers-reduced-motion
     */
    const respectReducedMotion = () => {
        if (Utils.prefersReducedMotion()) {
            // Apply no-animation class to body
            document.body.style.setProperty('--transition-fast', '0ms');
            document.body.style.setProperty('--transition-normal', '0ms');
            document.body.style.setProperty('--transition-slow', '0ms');
        }

        // Listen for changes to prefers-reduced-motion
        const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
        mql.addEventListener('change', () => {
            if (mql.matches) {
                document.body.style.setProperty('--transition-fast', '0ms');
                document.body.style.setProperty('--transition-normal', '0ms');
                document.body.style.setProperty('--transition-slow', '0ms');
            } else {
                document.body.style.removeProperty('--transition-fast');
                document.body.style.removeProperty('--transition-normal');
                document.body.style.removeProperty('--transition-slow');
            }
        });
    };

    return {
        init,
        announce,
        validateColorContrast,
        respectReducedMotion
    };
})();
