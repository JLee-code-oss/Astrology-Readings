/**
 * Payment System Module
 * Handles payment processing, validation, and integration
 */

const translations = {
    en: {
        initializing: 'Initializing Payment System...',
        client: 'Client',
        date: 'Date',
        at: 'at',
        duration: 'Duration',
        minutes: 'minutes',
        subtotal: 'Subtotal',
        tax: 'Tax',
        total: 'Total',
        save: 'Save',
        processing: 'Processing...',
        please_fill: 'Please fill in all required fields correctly.',
        payment_failed: 'Payment failed. Please try again.',
        redirecting_paypal: 'Redirecting to PayPal...',
        paypal_failed: 'PayPal payment failed. Please try again.',
        select_crypto: 'Please select a cryptocurrency.',
        generating_address: 'Generating {crypto} payment address...',
        crypto_failed: 'Crypto payment failed. Please try again.',
        payment_successful: 'Payment Successful!',
        transaction_id: 'Transaction ID',
        amount: 'Amount',
        method: 'Method',
        appointment_confirmed: "Your appointment is now confirmed and paid. You'll receive a confirmation email with your receipt and session details.",
        continue: 'Continue',
        payment_completed: 'Payment completed successfully!',
        valid_card: 'Please enter a valid card number.',
        valid_expiry: 'Please enter a valid expiry date.',
        valid_cvv: 'Please enter a valid CVV.',
        valid_name: 'Please enter the cardholder name.',
        valid_email: 'Please enter a valid email address.',
        invalid_card: 'Invalid card number.',
        no_data: 'No payment data to export.',
        payment_id: 'Payment ID',
        client_name: 'Client Name',
        email: 'Email',
        method_csv: 'Method',
        status: 'Status',
        date_csv: 'Date',
        reading_type: 'Reading Type',
        payment_not_found: 'Payment not found.',
        cannot_refund: 'Cannot refund incomplete payment.',
        refund_success: 'Refund processed successfully.',
        refund_failed: 'Refund failed. Please try again.'
    },
    es: {
        initializing: 'Inicializando el Sistema de Pago...',
        client: 'Cliente',
        date: 'Fecha',
        at: 'a las',
        duration: 'Duración',
        minutes: 'minutos',
        subtotal: 'Subtotal',
        tax: 'Impuesto',
        total: 'Total',
        save: 'Ahorra',
        processing: 'Procesando...',
        please_fill: 'Por favor, completa todos los campos requeridos correctamente.',
        payment_failed: 'El pago ha fallado. Por favor, inténtalo de nuevo.',
        redirecting_paypal: 'Redirigiendo a PayPal...',
        paypal_failed: 'El pago con PayPal ha fallado. Por favor, inténtalo de nuevo.',
        select_crypto: 'Por favor, selecciona una criptomoneda.',
        generating_address: 'Generando dirección de pago para {crypto}...',
        crypto_failed: 'El pago con criptomonedas ha fallado. Por favor, inténtalo de nuevo.',
        payment_successful: '¡Pago exitoso!',
        transaction_id: 'ID de transacción',
        amount: 'Cantidad',
        method: 'Método',
        appointment_confirmed: 'Su cita está confirmada y pagada. Recibirá un correo electrónico de confirmación con su recibo y detalles de la sesión.',
        continue: 'Continuar',
        payment_completed: '¡Pago completado con éxito!',
        valid_card: 'Por favor, ingresa un número de tarjeta válido.',
        valid_expiry: 'Por favor, ingresa una fecha de expiración válida.',
        valid_cvv: 'Por favor, ingresa un CVV válido.',
        valid_name: 'Por favor, ingresa el nombre del titular.',
        valid_email: 'Por favor, ingresa un correo electrónico válido.',
        invalid_card: 'Número de tarjeta inválido.',
        no_data: 'No hay datos de pago para exportar.',
        payment_id: 'ID de Pago',
        client_name: 'Nombre del Cliente',
        email: 'Correo Electrónico',
        method_csv: 'Método',
        status: 'Estado',
        date_csv: 'Fecha',
        reading_type: 'Tipo de Lectura',
        payment_not_found: 'Pago no encontrado.',
        cannot_refund: 'No se puede reembolsar un pago incompleto.',
        refund_success: 'Reembolso procesado con éxito.',
        refund_failed: 'El reembolso ha fallado. Por favor, inténtalo de nuevo.'
    }
};

const PaymentSystem = {
    lang: 'en', // Default language

    t(key, params = {}) {
        let str = translations[this.lang][key] || key;
        Object.keys(params).forEach(k => {
            str = str.replace(`{${k}}`, params[k]);
        });
        return str;
    },

    // Payment configuration
    config: {
        stripePK: 'pk_test_your_stripe_public_key', // Replace with your Stripe public key
        paypalClientId: 'your_paypal_client_id',   // Replace with your PayPal client ID
        cryptoDiscountPercent: 5,
        currency: 'USD',
        taxRate: 0.08 // 8% tax rate - adjust for your location
    },

    // Current payment data
    currentPayment: null,

    // Initialize payment system
    init() {
        console.log('💳 ' + this.t('initializing'));
        this.setupEventListeners();
        this.setupPaymentTabs();
        this.setupFormValidation();
    },

    // Setup event listeners
    setupEventListeners() {
        // Payment modal close
        const modal = document.getElementById('paymentModal');
        const closeBtn = document.querySelector('.payment-close');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', this.closePaymentModal.bind(this));
        }

        // Close modal when clicking outside
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closePaymentModal();
                }
            });
        }

        // Payment form submissions
        const creditCardForm = document.getElementById('creditCardForm');
        if (creditCardForm) {
            creditCardForm.addEventListener('submit', this.handleCreditCardPayment.bind(this));
        }

        // PayPal button
        const paypalBtn = document.getElementById('paypalBtn');
        if (paypalBtn) {
            paypalBtn.addEventListener('click', this.handlePayPalPayment.bind(this));
        }

        // Crypto button
        const cryptoBtn = document.getElementById('cryptoBtn');
        if (cryptoBtn) {
            cryptoBtn.addEventListener('click', this.handleCryptoPayment.bind(this));
        }

        // Crypto option selection
        const cryptoOptions = document.querySelectorAll('.crypto-option');
        cryptoOptions.forEach(option => {
            option.addEventListener('click', this.selectCryptoOption.bind(this));
        });

        // ESC key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closePaymentModal();
            }
        });
    },

    // Setup payment tabs
    setupPaymentTabs() {
        const tabs = document.querySelectorAll('.payment-tab');
        const forms = document.querySelectorAll('.payment-form');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetTab = tab.dataset.tab;
                
                // Remove active class from all tabs and forms
                tabs.forEach(t => t.classList.remove('active'));
                forms.forEach(f => f.classList.remove('active'));
                
                // Add active class to clicked tab and corresponding form
                tab.classList.add('active');
                document.getElementById(`${targetTab}Payment`).classList.add('active');
            });
        });
    },

    // Setup form validation
    setupFormValidation() {
        // Card number formatting
        const cardNumber = document.getElementById('cardNumber');
        if (cardNumber) {
            cardNumber.addEventListener('input', this.formatCardNumber.bind(this));
            cardNumber.addEventListener('blur', this.validateCardNumber.bind(this));
        }

        // Expiry date formatting
        const expiryDate = document.getElementById('expiryDate');
        if (expiryDate) {
            expiryDate.addEventListener('input', this.formatExpiryDate.bind(this));
        }

        // CVV validation
        const cvv = document.getElementById('cvv');
        if (cvv) {
            cvv.addEventListener('input', this.formatCVV.bind(this));
        }
    },

    // Open payment modal for appointment
    openPaymentModal(appointment) {
        this.currentPayment = {
            appointment: appointment,
            amount: appointment.readingDetails.price,
            tax: Math.round(appointment.readingDetails.price * this.config.taxRate * 100) / 100,
            total: Math.round((appointment.readingDetails.price * (1 + this.config.taxRate)) * 100) / 100
        };

        this.displayPaymentSummary();
        this.updatePaymentAmounts();
        
        const modal = document.getElementById('paymentModal');
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    },

    // Close payment modal
    closePaymentModal() {
        const modal = document.getElementById('paymentModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        this.currentPayment = null;
        this.resetForms();
    },

    // Display payment summary
    displayPaymentSummary() {
        if (!this.currentPayment) return;

        const summaryContainer = document.getElementById('paymentSummary');
        if (!summaryContainer) return;

        const { appointment, amount, tax, total } = this.currentPayment;

        summaryContainer.innerHTML = `
            <h3>${appointment.readingDetails.name}</h3>
            <div style="margin: 15px 0;">
                <p><strong>${this.t('client')}:</strong> ${appointment.clientName}</p>
                <p><strong>${this.t('date')}:</strong> ${App.formatDate(appointment.date)} ${this.t('at')} ${App.formatTime(appointment.time)}</p>
                <p><strong>${this.t('duration')}:</strong> ${appointment.readingDetails.duration} ${this.t('minutes')}</p>
            </div>
            <div style="border-top: 1px solid rgba(255,255,255,0.3); padding-top: 15px; margin-top: 15px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span>${this.t('subtotal')}:</span>
                    <span>$${amount.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span>${this.t('tax')}:</span>
                    <span>$${tax.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 1.2rem; font-weight: bold; border-top: 1px solid rgba(255,255,255,0.3); padding-top: 8px; margin-top: 8px;">
                    <span>${this.t('total')}:</span>
                    <span class="price">$${total.toFixed(2)}</span>
                </div>
            </div>
        `;
    },

    // Update payment amounts in buttons
    updatePaymentAmounts() {
        if (!this.currentPayment) return;

        const { total } = this.currentPayment;
        const cryptoDiscount = Math.round((total * (this.config.cryptoDiscountPercent / 100)) * 100) / 100;
        const cryptoTotal = Math.round((total - cryptoDiscount) * 100) / 100;

        const cardAmount = document.getElementById('cardPaymentAmount');
        const paypalAmount = document.getElementById('paypalAmount');
        const cryptoAmount = document.getElementById('cryptoAmount');

        if (cardAmount) cardAmount.textContent = `$${total.toFixed(2)}`;
        if (paypalAmount) paypalAmount.textContent = `$${total.toFixed(2)}`;
        if (cryptoAmount) cryptoAmount.textContent = `$${cryptoTotal.toFixed(2)} (${this.t('save')} $${cryptoDiscount.toFixed(2)})`;
    },

    // Handle credit card payment
    async handleCreditCardPayment(event) {
        event.preventDefault();
        const submitBtn = event.target.querySelector('.payment-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.classList.add('loading');
        submitBtn.innerHTML = this.t('processing');
        submitBtn.disabled = true;

        try {
            if (!this.validateCreditCardForm()) {
                throw new Error(this.t('please_fill'));
            }
            const cardData = {
                number: document.getElementById('cardNumber').value.replace(/\s/g, ''),
                expiry: document.getElementById('expiryDate').value,
                cvv: document.getElementById('cvv').value,
                name: document.getElementById('cardName').value,
                email: document.getElementById('billingEmail').value
            };
            await this.processPayment('credit_card', cardData);
            this.showPaymentSuccess();
        } catch (error) {
            console.error('Payment error:', error);
            App.showError(error.message || this.t('payment_failed'));
            submitBtn.classList.remove('loading');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    },

    // Handle PayPal payment
    async handlePayPalPayment() {
        try {
            console.log('Redirecting to PayPal...');
            App.showSuccess(this.t('redirecting_paypal'));
            setTimeout(() => {
                this.processPayment('paypal', { email: this.currentPayment.appointment.email });
                this.showPaymentSuccess();
            }, 2000);
        } catch (error) {
            console.error('PayPal payment error:', error);
            App.showError(this.t('paypal_failed'));
        }
    },

    // Handle crypto payment
    async handleCryptoPayment() {
        const selectedCrypto = document.querySelector('.crypto-option.selected');
        if (!selectedCrypto) {
            App.showError(this.t('select_crypto'));
            return;
        }
        try {
            const cryptoType = selectedCrypto.dataset.crypto;
            console.log(`Processing ${cryptoType} payment...`);
            App.showSuccess(this.t('generating_address', { crypto: cryptoType.toUpperCase() }));
            setTimeout(() => {
                this.processPayment('crypto', { type: cryptoType });
                this.showPaymentSuccess();
            }, 3000);
        } catch (error) {
            console.error('Crypto payment error:', error);
            App.showError(this.t('crypto_failed'));
        }
    },

    // Select crypto option
    selectCryptoOption(event) {
        document.querySelectorAll('.crypto-option').forEach(option => {
            option.classList.remove('selected');
        });
        event.currentTarget.classList.add('selected');
    },

    // Process payment (simulate backend call)
    async processPayment(method, paymentData) {
        return new Promise((resolve, reject) => {
            // Simulate API call delay
            setTimeout(() => {
                // Simulate successful payment
                const paymentResult = {
                    id: 'pay_' + Math.random().toString(36).substr(2, 9),
                    method: method,
                    amount: this.currentPayment.total,
                    currency: this.config.currency,
                    status: 'completed',
                    timestamp: new Date().toISOString(),
                    appointment: this.currentPayment.appointment
                };

                // Update appointment with payment info
                this.currentPayment.appointment.payment = paymentResult;
                this.currentPayment.appointment.status = 'paid';

                // Save to appointments
                const appointmentIndex = App.state.appointments.findIndex(
                    apt => apt.id === this.currentPayment.appointment.id
                );
                if (appointmentIndex !== -1) {
                    App.state.appointments[appointmentIndex] = this.currentPayment.appointment;
                    AppointmentBooking.saveAppointments();
                }

                resolve(paymentResult);
            }, 2000);
        });
    },

    // Show payment success
    showPaymentSuccess() {
        // Update modal content
        const modalContent = document.querySelector('.payment-modal-content');
        if (!modalContent) return; // Added null check
        modalContent.innerHTML = `
            <div style="text-align: center; padding: 40px 20px;">
                <div style="font-size: 4rem; color: #48bb78; margin-bottom: 20px;">✅</div>
                <h2 style="color: #48bb78; margin-bottom: 20px;">${this.t('payment_successful')}</h2>
                <div style="background: #f0fff4; border: 1px solid #48bb78; border-radius: 10px; padding: 20px; margin: 20px 0;">
                    <p><strong>${this.t('transaction_id')}:</strong> ${this.currentPayment.appointment.payment.id}</p>
                    <p><strong>${this.t('amount')}:</strong> $${this.currentPayment.total.toFixed(2)}</p>
                    <p><strong>${this.t('method')}:</strong> ${this.currentPayment.appointment.payment.method.replace('_', ' ').toUpperCase()}</p>
                </div>
                <p style="margin: 20px 0;">${this.t('appointment_confirmed')}</p>
                <button onclick="PaymentSystem.closePaymentModal()" style="background: #48bb78; color: white; border: none; padding: 15px 30px; border-radius: 25px; font-size: 16px; cursor: pointer; margin-top: 20px;">
                    ${this.t('continue')}
                </button>
            </div>
        `;
        AppointmentBooking.updateAppointmentsList();
        App.showSuccess(this.t('payment_completed'));
    },

    // Form validation methods
    validateCreditCardForm() {
        const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
        const expiryDate = document.getElementById('expiryDate').value;
        const cvv = document.getElementById('cvv').value;
        const cardName = document.getElementById('cardName').value.trim();
        const billingEmail = document.getElementById('billingEmail').value.trim();

        // Validate card number (basic Luhn algorithm)
        if (!this.isValidCardNumber(cardNumber)) {
            App.showError(this.t('valid_card'));
            return false;
        }

        // Validate expiry date
        if (!this.isValidExpiryDate(expiryDate)) {
            App.showError(this.t('valid_expiry'));
            return false;
        }

        // Validate CVV
        if (!cvv || cvv.length < 3 || cvv.length > 4) {
            App.showError(this.t('valid_cvv'));
            return false;
        }

        // Validate cardholder name
        if (!cardName || cardName.length < 2) {
            App.showError(this.t('valid_name'));
            return false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!billingEmail || !emailRegex.test(billingEmail)) {
            App.showError(this.t('valid_email'));
            return false;
        }

        return true;
    },

    // Luhn algorithm for card validation
    isValidCardNumber(cardNumber) {
        if (!/^\d{13,19}$/.test(cardNumber)) return false;

        let sum = 0;
        let isEven = false;

        for (let i = cardNumber.length - 1; i >= 0; i--) {
            let digit = parseInt(cardNumber.charAt(i));

            if (isEven) {
                digit *= 2;
                if (digit > 9) {
                    digit -= 9;
                }
            }

            sum += digit;
            isEven = !isEven;
        }

        return (sum % 10) === 0;
    },

    // Validate expiry date
    isValidExpiryDate(expiry) {
        if (!/^\d{2}\/\d{2}$/.test(expiry)) return false;

        const [month, year] = expiry.split('/').map(Number);
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear() % 100;
        const currentMonth = currentDate.getMonth() + 1;

        if (month < 1 || month > 12) return false;
        if (year < currentYear || (year === currentYear && month < currentMonth)) return false;

        return true;
    },

    // Format card number with spaces
    formatCardNumber(event) {
        let value = event.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        
        if (formattedValue.length > 19) {
            formattedValue = formattedValue.substring(0, 19);
        }
        
        event.target.value = formattedValue;

        // Detect card type
        this.detectCardType(value);
    },

    // Detect card type and update icons
    detectCardType(cardNumber) {
        const cardIcons = document.querySelectorAll('.card-icon');
        cardIcons.forEach(icon => icon.style.opacity = '0.3');

        if (cardNumber.startsWith('4')) {
            // Visa
            cardIcons[0].style.opacity = '1';
        } else if (cardNumber.startsWith('5') || cardNumber.startsWith('2')) {
            // Mastercard
            cardIcons[1].style.opacity = '1';
        } else if (cardNumber.startsWith('3')) {
            // American Express
            cardIcons[2].style.opacity = '1';
        }
    },

    // Format expiry date
    formatExpiryDate(event) {
        let value = event.target.value.replace(/\D/g, '');
        
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        
        event.target.value = value;
    },

    // Format CVV
    formatCVV(event) {
        let value = event.target.value.replace(/\D/g, '');
        if (value.length > 4) {
            value = value.substring(0, 4);
        }
        event.target.value = value;
    },

    // Validate card number on blur
    validateCardNumber(event) {
        const cardNumber = event.target.value.replace(/\s/g, '');
        if (cardNumber && !this.isValidCardNumber(cardNumber)) {
            event.target.style.borderColor = '#e53e3e';
            App.showError(this.t('invalid_card'));
        } else {
            event.target.style.borderColor = '#e2e8f0';
        }
    },

    // Reset all forms
    resetForms() {
        const forms = document.querySelectorAll('.payment-form form');
        forms.forEach(form => {
            if (form.reset) form.reset();
        });

        // Reset crypto selection
        document.querySelectorAll('.crypto-option').forEach(option => {
            option.classList.remove('selected');
        });

        // Reset card icons
        document.querySelectorAll('.card-icon').forEach(icon => {
            icon.style.opacity = '0.5';
        });
    },

    // Get payment statistics
    getPaymentStats() {
        const paidAppointments = App.state.appointments.filter(apt => apt.payment && apt.payment.status === 'completed');
        
        const stats = {
            totalRevenue: paidAppointments.reduce((sum, apt) => sum + apt.payment.amount, 0),
            totalTransactions: paidAppointments.length,
            averageTransaction: 0,
            paymentMethods: {
                credit_card: 0,
                paypal: 0,
                crypto: 0
            }
        };

        if (stats.totalTransactions > 0) {
            stats.averageTransaction = stats.totalRevenue / stats.totalTransactions;
        }

        paidAppointments.forEach(apt => {
            if (stats.paymentMethods[apt.payment.method] !== undefined) {
                stats.paymentMethods[apt.payment.method]++;
            }
        });

        return stats;
    },

    // Export payment data
    exportPayments(format = 'csv') {
        const paidAppointments = App.state.appointments.filter(apt => apt.payment);
        
        if (paidAppointments.length === 0) {
            App.showError(this.t('no_data'));
            return null;
        }

        switch (format) {
            case 'csv':
                return this.formatPaymentsAsCSV(paidAppointments);
            case 'json':
                return JSON.stringify(paidAppointments.map(apt => apt.payment), null, 2);
            default:
                return paidAppointments.map(apt => apt.payment);
        }
    },

    // Format payments as CSV
    formatPaymentsAsCSV(appointments) {
        const headers = [
            this.t('payment_id'), this.t('client_name'), this.t('email'),
            this.t('amount'), this.t('method_csv'), this.t('status'),
            this.t('date_csv'), this.t('reading_type')
        ];
        const rows = appointments.map(apt => [
            apt.payment.id,
            apt.clientName,
            apt.email,
            apt.payment.amount,
            apt.payment.method,
            apt.payment.status,
            new Date(apt.payment.timestamp).toLocaleString(),
            apt.readingDetails.name
        ]);
        
        return [headers, ...rows].map(row => 
            row.map(field => `"${field}"`).join(',')
        ).join('\n');
    },

    // Refund payment (placeholder for backend integration)
    async refundPayment(appointmentId) {
        try {
            const appointment = App.state.appointments.find(apt => apt.id === appointmentId);
            
            if (!appointment || !appointment.payment) {
                throw new Error(this.t('payment_not_found'));
            }

            if (appointment.payment.status !== 'completed') {
                throw new Error(this.t('cannot_refund'));
            }

            // Simulate refund processing
            console.log(`Processing refund for payment ${appointment.payment.id}...`);
            
            // In a real implementation, you'd call your payment processor's refund API
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Update payment status
            appointment.payment.status = 'refunded';
            appointment.payment.refunded_at = new Date().toISOString();
            appointment.status = 'cancelled';

            // Save changes
            AppointmentBooking.saveAppointments();
            AppointmentBooking.updateAppointmentsList();

            App.showSuccess(this.t('refund_success'));
            
            return appointment.payment;

        } catch (error) {
            console.error('Refund error:', error);
            App.showError(error.message || this.t('refund_failed'));
            throw error;
        }
    }
};

/**
 * Example payment modal structure
 * <div id="paymentModal" style="display:none;">
 *   <div class="payment-modal-content">
 *     <!-- Payment tabs and forms go here -->
 *   </div>
 * </div>
 */

document.addEventListener('DOMContentLoaded', () => {
    PaymentSystem.init();
});