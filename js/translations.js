const translations = {
    en: {
        header_title: "✨Jezabels Celestial Readings✨",
        header_subtitle: "Personalized astrology charts & professional readings.",
        generate_chart: "🌟 Generate Your Birth Chart",
        full_name: "Full Name:",
        full_name_placeholder: "e.g., John Doe",
        generate_chart_btn: "Generate Birth Chart",
        book_reading: "📅 Book Your Reading",
        your_name: "Your Name:",
        select_reading_type: "Select a reading type...",
        birth_chart: "Birth Chart Analysis ($)",
        compatibility: "Compatibility Reading ($)",
        yearly: "Yearly Forecast ($)",
        career: "Career & Purpose ($)",
        relationship: "Relationship Reading ($)",
        book_appointment_btn: "Book Appointment",
        complete_payment: "💳 Complete Your Payment",
        credit_card: "Credit Card",
        paypal: "PayPal",
        crypto: "Crypto",
        complete_payment_btn: "Complete Payment",
        payment_security: "🔒 Your payment is secured with 256-bit SSL encryption",
        // ...add all other keys...
    },
    es: {
        header_title: "✨Lecturas Celestiales de Jezabel✨",
        header_subtitle: "Cartas astrales personalizadas y lecturas profesionales.",
        generate_chart: "🌟 Genera tu carta natal",
        full_name: "Nombre completo:",
        full_name_placeholder: "ej., Juan Pérez",
        generate_chart_btn: "Generar carta natal",
        book_reading: "📅 Reserva tu lectura",
        your_name: "Tu nombre:",
        select_reading_type: "Selecciona un tipo de lectura...",
        birth_chart: "Análisis de carta natal ($)",
        compatibility: "Lectura de compatibilidad ($)",
        yearly: "Pronóstico anual ($)",
        career: "Carrera y propósito ($)",
        relationship: "Lectura de relaciones ($)",
        book_appointment_btn: "Reservar cita",
        complete_payment: "💳 Completa tu pago",
        credit_card: "Tarjeta de crédito",
        paypal: "PayPal",
        crypto: "Cripto",
        complete_payment_btn: "Completar pago",
        payment_security: "🔒 Tu pago está protegido con cifrado SSL de 256 bits",
        // ...add all other keys...
    }
};

const Translations = {
    lang: 'en',
    setLanguage(lang) {
        this.lang = lang;
        this.apply();
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    },
    t(key) {
        return translations[this.lang][key] || key;
    },
    apply() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = this.t(el.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            el.placeholder = this.t(el.getAttribute('data-i18n-placeholder'));
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Translations.apply();
});