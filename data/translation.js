/**
 * Translation System
 * Manages multilingual content for the astrology website
 */

const Translations = {
    currentLanguage: 'en',
    
    // All translations
    data: {
        en: {
            // Header
            header_title: "✨ Celestial Insights ✨",
            header_subtitle: "Discover Your Cosmic Blueprint & Book Your Reading",
            
            // Chart Generation
            chart_title: "🌟 Generate Your Birth Chart",
            chart_name: "Full Name:",
            chart_birthdate: "Birth Date:",
            chart_birthtime: "Birth Time:",
            chart_birthtime_hint: "If unknown, use 12:00 PM",
            chart_birthplace: "Birth Place (City, Country):",
            chart_birthplace_placeholder: "e.g., New York, USA",
            chart_button: "Generate Birth Chart",
            
            // Chart Results
            chart_result_title: "Your Birth Chart",
            chart_sun_sign: "☀️ Sun Sign",
            chart_moon_sign: "🌙 Moon Sign",
            chart_rising_sign: "⬆️ Rising Sign",
            chart_birth_details: "Birth Details:",
            chart_elements: "Elements",
            chart_qualities: "Qualities",
            chart_insights: "Key Insights",
            chart_core_identity: "Core Identity:",
            chart_emotional_nature: "Emotional Nature:",
            chart_life_approach: "Life Approach:",
            chart_book_reading: "💫 This is a simplified chart. Book a detailed reading to explore your planetary positions, houses, and aspects in depth!",
            
            // Appointment Booking
            appt_title: "📅 Book Your Reading",
            appt_name: "Your Name:",
            appt_email: "Email:",
            appt_phone: "Phone Number:",
            appt_reading_type: "Type of Reading:",
            appt_select_reading: "Select a reading type...",
            appt_date: "Preferred Date:",
            appt_time_slots: "Available Time Slots:",
            appt_questions: "Questions or Focus Areas:",
            appt_questions_placeholder: "What would you like to explore in your reading?",
            appt_button: "Book Appointment",
            
            // Reading Types
            reading_birth_chart: "Birth Chart Analysis ($75)",
            reading_compatibility: "Compatibility Reading ($90)",
            reading_yearly: "Yearly Forecast ($120)",
            reading_career: "Career & Purpose ($85)",
            reading_relationship: "Relationship Reading ($95)",
            
            // Appointment Confirmation
            appt_confirmed: "🎉 Booking Confirmed!",
            appt_confirmation_code: "Confirmation Code:",
            appt_client_name: "👤 Name:",
            appt_client_email: "📧 Email:",
            appt_client_phone: "📱 Phone:",
            appt_reading: "🔮 Reading:",
            appt_price: "💰 Price:",
            appt_duration: "⏱️ Duration:",
            appt_date_label: "📅 Date:",
            appt_time_label: "🕐 Time:",
            appt_your_questions: "❓ Your Questions:",
            appt_next_steps: "📋 Next Steps:",
            appt_step1: "Complete your payment to confirm the appointment",
            appt_step2: "You'll receive a confirmation email with session details",
            appt_step3: "Video call link will be sent 24 hours before your session",
            appt_step4: "Please prepare any specific questions you'd like to discuss",
            appt_payment_window: "⏰ Payment window closes in 15 minutes",
            
            // Appointments List
            appt_upcoming: "Upcoming Appointments",
            appt_no_appointments: "📅 No upcoming appointments",
            appt_book_first: "Book your first reading above!",
            appt_payment_pending: "⚠️ Payment pending",
            appt_payment_status: "💳 Payment:",
            appt_minutes: "min",
            
            // Buttons
            btn_cancel: "Cancel",
            btn_pay_now: "Pay Now",
            btn_refund: "Refund",
            
            // Payment Modal
            payment_title: "💳 Complete Your Payment",
            payment_subtotal: "Subtotal:",
            payment_tax: "Tax:",
            payment_total: "Total:",
            payment_client: "Client:",
            payment_duration_label: "Duration:",
            
            // Payment Tabs
            payment_credit_card: "Credit Card",
            payment_paypal: "PayPal",
            payment_crypto: "Crypto",
            
            // Credit Card Form
            payment_card_number: "Card Number",
            payment_expiry: "MM/YY",
            payment_cvv: "CVV",
            payment_cardholder: "Cardholder Name",
            payment_billing_email: "Billing Email",
            payment_complete: "Complete Payment",
            
            // PayPal
            payment_paypal_text: "You'll be redirected to PayPal to complete your payment securely.",
            payment_paypal_button: "Pay with PayPal",
            payment_paypal_hint: "💡 You can pay with PayPal balance, bank account, or credit card",
            
            // Crypto
            payment_crypto_text: "Pay with cryptocurrency for a 5% discount!",
            payment_crypto_bitcoin: "Bitcoin",
            payment_crypto_ethereum: "Ethereum",
            payment_crypto_usdc: "USDC",
            payment_crypto_button: "Pay with Crypto",
            
            // Payment Security
            payment_security: "🔒 Your payment is secured with 256-bit SSL encryption",
            
            // Payment Success
            payment_success_title: "Payment Successful!",
            payment_transaction_id: "Transaction ID:",
            payment_amount: "Amount:",
            payment_method: "Method:",
            payment_success_message: "Your appointment is now confirmed and paid. You'll receive a confirmation email with your receipt and session details.",
            payment_continue: "Continue",
            
            // Notifications
            notif_chart_generated: "Birth chart generated successfully!",
            notif_chart_error: "Error generating chart. Please try again.",
            notif_appt_booked: "Appointment booked successfully!",
            notif_select_time: "Please select a time slot for your appointment.",
            notif_payment_success: "Payment completed successfully!",
            notif_appt_cancelled: "Appointment cancelled successfully.",
            notif_refund_processed: "Refund processed successfully.",
            
            // Validation Messages
            validation_required: "Please fill in all required fields correctly.",
            validation_email: "Please enter a valid email address.",
            validation_phone: "Please enter a valid phone number.",
            validation_card: "Please enter a valid card number.",
            validation_expiry: "Please enter a valid expiry date.",
            validation_cvv: "Please enter a valid CVV.",
            
            // Time slots
            time_9am: "9:00 AM",
            time_1030am: "10:30 AM",
            time_12pm: "12:00 PM",
            time_130pm: "1:30 PM",
            time_3pm: "3:00 PM",
            time_430pm: "4:30 PM",
            
            // Status
            status_confirmed: "Confirmed",
            status_paid: "✓ Paid",
            status_pending: "⏳ Payment Pending",
            status_booking: "Booking"
        },
        
        es: {
            // Header
            header_title: "✨ Percepciones Celestiales ✨",
            header_subtitle: "Descubre Tu Mapa Cósmico y Reserva Tu Lectura",
            
            // Chart Generation
            chart_title: "🌟 Genera Tu Carta Natal",
            chart_name: "Nombre Completo:",
            chart_birthdate: "Fecha de Nacimiento:",
            chart_birthtime: "Hora de Nacimiento:",
            chart_birthtime_hint: "Si no la conoces, usa 12:00 PM",
            chart_birthplace: "Lugar de Nacimiento (Ciudad, País):",
            chart_birthplace_placeholder: "ej., Ciudad de México, México",
            chart_button: "Generar Carta Natal",
            
            // Chart Results
            chart_result_title: "Tu Carta Natal",
            chart_sun_sign: "☀️ Signo Solar",
            chart_moon_sign: "🌙 Signo Lunar",
            chart_rising_sign: "⬆️ Signo Ascendente",
            chart_birth_details: "Detalles de Nacimiento:",
            chart_elements: "Elementos",
            chart_qualities: "Cualidades",
            chart_insights: "Perspectivas Clave",
            chart_core_identity: "Identidad Central:",
            chart_emotional_nature: "Naturaleza Emocional:",
            chart_life_approach: "Enfoque de Vida:",
            chart_book_reading: "💫 Esta es una carta simplificada. ¡Reserva una lectura detallada para explorar tus posiciones planetarias, casas y aspectos en profundidad!",
            
            // Appointment Booking
            appt_title: "📅 Reserva Tu Lectura",
            appt_name: "Tu Nombre:",
            appt_email: "Correo Electrónico:",
            appt_phone: "Número de Teléfono:",
            appt_reading_type: "Tipo de Lectura:",
            appt_select_reading: "Selecciona un tipo de lectura...",
            appt_date: "Fecha Preferida:",
            appt_time_slots: "Horarios Disponibles:",
            appt_questions: "Preguntas o Áreas de Enfoque:",
            appt_questions_placeholder: "¿Qué te gustaría explorar en tu lectura?",
            appt_button: "Reservar Cita",
            
            // Reading Types
            reading_birth_chart: "Análisis de Carta Natal ($75)",
            reading_compatibility: "Lectura de Compatibilidad ($90)",
            reading_yearly: "Pronóstico Anual ($120)",
            reading_career: "Carrera y Propósito ($85)",
            reading_relationship: "Lectura de Relaciones ($95)",
            
            // Appointment Confirmation
            appt_confirmed: "🎉 ¡Reserva Confirmada!",
            appt_confirmation_code: "Código de Confirmación:",
            appt_client_name: "👤 Nombre:",
            appt_client_email: "📧 Email:",
            appt_client_phone: "📱 Teléfono:",
            appt_reading: "🔮 Lectura:",
            appt_price: "💰 Precio:",
            appt_duration: "⏱️ Duración:",
            appt_date_label: "📅 Fecha:",
            appt_time_label: "🕐 Hora:",
            appt_your_questions: "❓ Tus Preguntas:",
            appt_next_steps: "📋 Próximos Pasos:",
            appt_step1: "Completa tu pago para confirmar la cita",
            appt_step2: "Recibirás un email de confirmación con los detalles de la sesión",
            appt_step3: "El enlace de videollamada se enviará 24 horas antes de tu sesión",
            appt_step4: "Por favor prepara las preguntas específicas que quieras discutir",
            appt_payment_window: "⏰ La ventana de pago cierra en 15 minutos",
            
            // Appointments List
            appt_upcoming: "Citas Próximas",
            appt_no_appointments: "📅 No hay citas próximas",
            appt_book_first: "¡Reserva tu primera lectura arriba!",
            appt_payment_pending: "⚠️ Pago pendiente",
            appt_payment_status: "💳 Pago:",
            appt_minutes: "min",
            
            // Buttons
            btn_cancel: "Cancelar",
            btn_pay_now: "Pagar Ahora",
            btn_refund: "Reembolso",
            
            // Payment Modal
            payment_title: "💳 Completa Tu Pago",
            payment_subtotal: "Subtotal:",
            payment_tax: "Impuesto:",
            payment_total: "Total:",
            payment_client: "Cliente:",
            payment_duration_label: "Duración:",
            
            // Payment Tabs
            payment_credit_card: "Tarjeta de Crédito",
            payment_paypal: "PayPal",
            payment_crypto: "Cripto",
            
            // Credit Card Form
            payment_card_number: "Número de Tarjeta",
            payment_expiry: "MM/AA",
            payment_cvv: "CVV",
            payment_cardholder: "Nombre del Titular",
            payment_billing_email: "Email de Facturación",
            payment_complete: "Completar Pago",
            
            // PayPal
            payment_paypal_text: "Serás redirigido a PayPal para completar tu pago de forma segura.",
            payment_paypal_button: "Pagar con PayPal",
            payment_paypal_hint: "💡 Puedes pagar con saldo de PayPal, cuenta bancaria o tarjeta de crédito",
            
            // Crypto
            payment_crypto_text: "¡Paga con criptomoneda y obtén un 5% de descuento!",
            payment_crypto_bitcoin: "Bitcoin",
            payment_crypto_ethereum: "Ethereum",
            payment_crypto_usdc: "USDC",
            payment_crypto_button: "Pagar con Cripto",
            
            // Payment Security
            payment_security: "🔒 Tu pago está protegido con encriptación SSL de 256 bits",
            
            // Payment Success
            payment_success_title: "¡Pago Exitoso!",
            payment_transaction_id: "ID de Transacción:",
            payment_amount: "Monto:",
            payment_method: "Método:",
            payment_success_message: "Tu cita está ahora confirmada y pagada. Recibirás un email de confirmación con tu recibo y detalles de la sesión.",
            payment_continue: "Continuar",
            
            // Notifications
            notif_chart_generated: "¡Carta natal generada exitosamente!",
            notif_chart_error: "Error al generar la carta. Por favor intenta de nuevo.",
            notif_appt_booked: "¡Cita reservada exitosamente!",
            notif_select_time: "Por favor selecciona un horario para tu cita.",
            notif_payment_success: "¡Pago completado exitosamente!",
            notif_appt_cancelled: "Cita cancelada exitosamente.",
            notif_refund_processed: "Reembolso procesado exitosamente.",
            
            // Validation Messages
            validation_required: "Por favor completa todos los campos requeridos correctamente.",
            validation_email: "Por favor ingresa un email válido.",
            validation_phone: "Por favor ingresa un número de teléfono válido.",
            validation_card: "Por favor ingresa un número de tarjeta válido.",
            validation_expiry: "Por favor ingresa una fecha de vencimiento válida.",
            validation_cvv: "Por favor ingresa un CVV válido.",
            
            // Time slots
            time_9am: "9:00 AM",
            time_1030am: "10:30 AM",
            time_12pm: "12:00 PM",
            time_130pm: "1:30 PM",
            time_3pm: "3:00 PM",
            time_430pm: "4:30 PM",
            
            // Status
            status_confirmed: "Confirmada",
            status_paid: "✓ Pagado",
            status_pending: "⏳ Pago Pendiente",
            status_booking: "Reservando"
        }
    },
    
    // Get translation
    t(key) {
        return this.data[this.currentLanguage][key] || key;
    },
    
    // Change language
    setLanguage(lang) {
        if (this.data[lang]) {
            this.currentLanguage = lang;
            localStorage.setItem('preferred_language', lang);
            this.updatePage();
        }
    },
    
    // Update all text on page
    updatePage() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key);
            
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                if (el.placeholder) {
                    el.placeholder = translation;
                }
            } else {
                el.textContent = translation;
            }
        });
        
        // Update active language button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.lang === this.currentLanguage) {
                btn.classList.add('active');
            }
        });
    },
    
    // Initialize
    init() {
        // Load saved language preference
        const savedLang = localStorage.getItem('preferred_language');
        if (savedLang && this.data[savedLang]) {
            this.currentLanguage = savedLang;
        }
        
        this.updatePage();
        console.log(`🌍 Language set to: ${this.currentLanguage}`);
    }
};