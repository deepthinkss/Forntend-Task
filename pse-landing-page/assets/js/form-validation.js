/**
 * Form Validation Module
 * Handles form validation with accessibility support
 */

const FormValidator = (() => {
    'use strict';

    const config = {
        errorClass: 'error',
        errorMessageClass: 'form__error',
        inputClass: 'form__input',
        selectClass: 'form__select'
    };

    /**
     * Validate required field
     * @param {string} value - The field value
     * @returns {boolean} - True if valid
     */
    const validateRequired = (value) => {
        return value.trim().length > 0;
    };

    /**
     * Validate email field
     * @param {string} email - The email value
     * @returns {boolean} - True if valid
     */
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    /**
     * Validate phone number
     * @param {string} phone - The phone value
     * @returns {boolean} - True if valid
     */
    const validatePhone = (phone) => {
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    };

    /**
     * Validate field based on type
     * @param {HTMLElement} field - The form field
     * @returns {Object} - Validation result
     */
    const validateField = (field) => {
        const value = field.value.trim();
        const type = field.type;
        const name = field.name;
        let isValid = true;
        let errorMessage = '';

        // Required validation
        if (field.hasAttribute('required') && !validateRequired(value)) {
            isValid = false;
            errorMessage = `${name.replace('-', ' ')} is required`;
        }

        // Email validation
        if (isValid && type === 'email' && value) {
            if (!validateEmail(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Phone validation
        if (isValid && type === 'tel' && value) {
            if (!validatePhone(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }

        // Pattern validation
        if (isValid && field.hasAttribute('pattern') && value) {
            const pattern = new RegExp(field.getAttribute('pattern'));
            if (!pattern.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid value';
            }
        }

        // Min length validation
        if (isValid && field.hasAttribute('minlength') && value) {
            const minLength = parseInt(field.getAttribute('minlength'));
            if (value.length < minLength) {
                isValid = false;
                errorMessage = `Minimum ${minLength} characters required`;
            }
        }

        // Max length validation
        if (isValid && field.hasAttribute('maxlength') && value) {
            const maxLength = parseInt(field.getAttribute('maxlength'));
            if (value.length > maxLength) {
                isValid = false;
                errorMessage = `Maximum ${maxLength} characters allowed`;
            }
        }

        return { isValid, errorMessage };
    };

    /**
     * Display field error
     * @param {HTMLElement} field - The form field
     * @param {string} message - The error message
     */
    const showFieldError = (field, message) => {
        const group = field.closest('.form__group');
        if (!group) return;

        Utils.addClass(group, config.errorClass);
        
        const errorElement = group.querySelector(`.${config.errorMessageClass}`);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
            errorElement.setAttribute('role', 'alert');
            errorElement.setAttribute('aria-live', 'polite');
        }

        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', errorElement?.id || '');
    };

    /**
     * Clear field error
     * @param {HTMLElement} field - The form field
     */
    const clearFieldError = (field) => {
        const group = field.closest('.form__group');
        if (!group) return;

        Utils.removeClass(group, config.errorClass);
        
        const errorElement = group.querySelector(`.${config.errorMessageClass}`);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }

        field.setAttribute('aria-invalid', 'false');
        field.removeAttribute('aria-describedby');
    };

    /**
     * Validate entire form
     * @param {FormElement} form - The form element
     * @returns {boolean} - True if form is valid
     */
    const validateForm = (form) => {
        const fields = form.querySelectorAll('input, select, textarea');
        let isFormValid = true;

        fields.forEach(field => {
            const { isValid, errorMessage } = validateField(field);

            if (isValid) {
                clearFieldError(field);
            } else {
                showFieldError(field, errorMessage);
                isFormValid = false;
            }
        });

        return isFormValid;
    };

    /**
     * Initialize form validation
     * @param {FormElement} form - The form element
     * @param {Function} onSubmit - Submit callback function
     */
    const initializeForm = (form, onSubmit) => {
        if (!form) return;

        const fields = form.querySelectorAll('input, select, textarea');

        // Real-time validation on blur
        fields.forEach(field => {
            field.addEventListener('blur', () => {
                const { isValid, errorMessage } = validateField(field);
                if (isValid) {
                    clearFieldError(field);
                } else {
                    showFieldError(field, errorMessage);
                }
            });

            // Clear error on input
            field.addEventListener('input', () => {
                clearFieldError(field);
            });
        });

        // Form submission
        form.addEventListener('submit', (event) => {
            event.preventDefault();

            if (validateForm(form)) {
                if (typeof onSubmit === 'function') {
                    onSubmit(Utils.serializeForm(form));
                }
            } else {
                // Focus first invalid field
                const firstInvalidField = form.querySelector('[aria-invalid="true"]');
                if (firstInvalidField) {
                    firstInvalidField.focus();
                }
            }
        });
    };

    return {
        validateField,
        validateForm,
        showFieldError,
        clearFieldError,
        initializeForm,
        validateRequired,
        validateEmail,
        validatePhone
    };
})();
