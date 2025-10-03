/**
 * Main Application Controller
 * This file initializes the app and coordinates between modules
 */

// Application state
const App = {
    // Global application data
    state: {
        currentChart: null,
        appointments: [],
        selectedTimeSlot: null
    },

    // Initialize the application
    init() {
        console.log('🌟 Celestial Insights App Starting...');
        
        // Initialize modules
        ChartGenerator.init();
        AppointmentBooking.init();
        
        // Set up global event listeners
        this.setupGlobalEvents();
        
        // Set date constraints
        this.setupDateConstraints();
        
        console.log('✨ App initialized successfully!');
    },

    // Set up global event listeners
    setupGlobalEvents() {
        // Handle window resize for responsive behavior
        window.addEventListener('resize', this.handleResize.bind(this));
        
        // Handle form validation
        this.setupFormValidation();
        
        // Handle keyboard navigation
        this.setupKeyboardNavigation();
    },

    // Set up date input constraints
    setupDateConstraints() {
        const today = new Date().toISOString().split('T')[0];
        const appointmentDateInput = document.getElementById('appointmentDate');
        const birthDateInput = document.getElementById('birthDate');
        
        if (appointmentDateInput) {
            appointmentDateInput.min = today;
        }
        
        if (birthDateInput) {
            birthDateInput.max = today;
        }
    },

    // Handle window resize
    handleResize() {
        // Adjust zodiac wheel size on mobile
        const wheel = document.querySelector('.zodiac-wheel');
        if (wheel && window.innerWidth < 480) {
            wheel.style.width = '200px';
            wheel.style.height = '200px';
        } else if (wheel) {
            wheel.style.width = '300px';
            wheel.style.height = '300px';
        }
    },

    // Set up form validation
    setupFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                if (!this.validateForm(form)) {
                    e.preventDefault();
                    this.showError('Please fill in all required fields correctly.');
                }
            });
            
            // Real-time validation
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });
            });
        });
    },

    // Validate individual form
    validateForm(form) {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                this.showFieldError(field, 'This field is required');
                isValid = false;
            } else {
                this.clearFieldError(field);
            }
        });
        
        return isValid;
    },

    // Validate individual field
    validateField(field) {
        if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (field.value && !emailRegex.test(field.value)) {
                this.showFieldError(field, 'Please enter a valid email address');
                return false;
            }
        }
        
        if (field.type === 'tel') {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (field.value && !phoneRegex.test(field.value.replace(/[\s\-\(\)]/g, ''))) {
                this.showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
        }
        
        this.clearFieldError(field);
        return true;
    },

    // Show field-specific error
    showFieldError(field, message) {
        this.clearFieldError(field);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.color = '#e53e3e';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '4px';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#e53e3e';
    },

    // Clear field error
    clearFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        field.style.borderColor = '#e2e8f0';
    },

    // Set up keyboard navigation
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // ESC key closes modals/results
            if (e.key === 'Escape') {
                const results = document.querySelectorAll('.chart-result, .appointment-result');
                results.forEach(result => {
                    if (result.style.display === 'block') {
                        result.style.display = 'none';
                    }
                });
            }
            
            // Tab navigation for time slots
            if (e.key === 'Tab' || e.key === 'Enter') {
                const focusedElement = document.activeElement;
                if (focusedElement.classList.contains('time-slot')) {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        focusedElement.click();
                    }
                }
            }
        });
    },

    // Utility functions
    showError(message) {
        // Create and show error notification
        const notification = document.createElement('div');
        notification.className = 'error-notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #fed7d7;
            color: #c53030;
            padding: 15px 20px;
            border-radius: 8px;
            border: 1px solid #feb2b2;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 5000);
    },

    showSuccess(message) {
        // Create and show success notification
        const notification = document.createElement('div');
        notification.className = 'success-notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #c6f6d5;
            color: #2f855a;
            padding: 15px 20px;
            border-radius: 8px;
            border: 1px solid #9ae6b4;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 5000);
    },

    // Format date for display
    formatDate(dateString) {
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    },

    // Format time for display
    formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        return `${displayHour}:${minutes} ${ampm}`;
    }
};

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .field-error {
        animation: fadeIn 0.3s ease;
    }
`;
document.head.appendChild(style);

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});