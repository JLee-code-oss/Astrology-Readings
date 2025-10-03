/**
 * Appointment Booking Module
 * Handles appointment scheduling, time slot management, and booking confirmations
 */

const AppointmentBooking = {
    // Reading types with pricing and duration
    readingTypes: {
        'birth-chart': { 
            name: 'Birth Chart Analysis', 
            price: 75, 
            duration: 60,
            description: 'Deep dive into your natal chart and core personality traits'
        },
        'compatibility': { 
            name: 'Compatibility Reading', 
            price: 90, 
            duration: 75,
            description: 'Relationship compatibility analysis for couples'
        },
        'yearly': { 
            name: 'Yearly Forecast', 
            price: 120, 
            duration: 90,
            description: 'Complete astrological forecast for the year ahead'
        },
        'career': { 
            name: 'Career & Purpose', 
            price: 85, 
            duration: 60,
            description: 'Career guidance and life purpose exploration'
        },
        'relationship': { 
            name: 'Relationship Reading', 
            price: 95, 
            duration: 75,
            description: 'In-depth relationship and love life analysis'
        }
    },

    // Available time slots
    timeSlots: [
        { time: '09:00', label: '9:00 AM', available: true },
        { time: '10:30', label: '10:30 AM', available: true },
        { time: '12:00', label: '12:00 PM', available: true },
        { time: '13:30', label: '1:30 PM', available: true },
        { time: '15:00', label: '3:00 PM', available: true },
        { time: '16:30', label: '4:30 PM', available: true }
    ],

    // Initialize the appointment booking system
    init() {
        console.log('📅 Initializing Appointment Booking...');
        this.setupEventListeners();
        this.updateAppointmentsList();
        this.loadAppointments();
    },

    // Set up event listeners
    setupEventListeners() {
        // Appointment form submission
        const appointmentForm = document.getElementById('appointmentForm');
        if (appointmentForm) {
            appointmentForm.addEventListener('submit', this.handleAppointmentBooking.bind(this));
        }

        // Time slot selection
        const timeSlots = document.querySelectorAll('.time-slot');
        timeSlots.forEach(slot => {
            slot.addEventListener('click', this.handleTimeSlotSelection.bind(this));
            // Make time slots keyboard accessible
            slot.setAttribute('tabindex', '0');
            slot.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleTimeSlotSelection(e);
                }
            });
        });

        // Date change handler
        const appointmentDate = document.getElementById('appointmentDate');
        if (appointmentDate) {
            appointmentDate.addEventListener('change', this.handleDateChange.bind(this));
        }

        // Reading type change handler
        const readingType = document.getElementById('readingType');
        if (readingType) {
            readingType.addEventListener('change', this.handleReadingTypeChange.bind(this));
        }
    },

    // Handle time slot selection
    handleTimeSlotSelection(event) {
        const clickedSlot = event.currentTarget;
        
        // Remove previous selection
        document.querySelectorAll('.time-slot').forEach(slot => {
            slot.classList.remove('selected');
        });
        
        // Add selection to clicked slot
        clickedSlot.classList.add('selected');
        App.state.selectedTimeSlot = clickedSlot.dataset.time;
        
        console.log('Selected time slot:', App.state.selectedTimeSlot);
    },

    // Handle date change (check availability)
    handleDateChange(event) {
        const selectedDate = event.target.value;
        this.updateTimeSlotAvailability(selectedDate);
    },

    // Handle reading type change
    handleReadingTypeChange(event) {
        const readingType = event.target.value;
        if (readingType && this.readingTypes[readingType]) {
            const reading = this.readingTypes[readingType];
            console.log(`Selected reading: ${reading.name} - $${reading.price} (${reading.duration} min)`);
        }
    },

    // Update time slot availability based on date
    updateTimeSlotAvailability(date) {
        // Check existing appointments for this date
        const dateAppointments = App.state.appointments.filter(apt => apt.date === date);
        const bookedTimes = dateAppointments.map(apt => apt.time);
        
        // Update time slot availability
        document.querySelectorAll('.time-slot').forEach(slot => {
            const slotTime = slot.dataset.time;
            const isBooked = bookedTimes.includes(slotTime);
            
            slot.classList.toggle('booked', isBooked);
            slot.style.opacity = isBooked ? '0.5' : '1';
            slot.style.cursor = isBooked ? 'not-allowed' : 'pointer';
            
            if (isBooked) {
                slot.title = 'This time slot is already booked';
                slot.removeEventListener('click', this.handleTimeSlotSelection);
            } else {
                slot.title = `Available: ${slot.textContent}`;
                slot.addEventListener('click', this.handleTimeSlotSelection.bind(this));
            }
        });
    },

    // Handle appointment form submission
    handleAppointmentBooking(event) {
        event.preventDefault();
        
        // Validate time slot selection
        if (!App.state.selectedTimeSlot) {
            App.showError('Please select a time slot for your appointment.');
            return;
        }
        
        const formData = new FormData(event.target);
        const readingType = formData.get('readingType');
        
        // Create appointment object
        const appointment = {
            id: this.generateAppointmentId(),
            clientName: formData.get('clientName'),
            email: formData.get('email'),
            phone: formData.get('phone') || 'Not provided',
            readingType: readingType,
            readingDetails: this.readingTypes[readingType],
            date: formData.get('appointmentDate'),
            time: App.state.selectedTimeSlot,
            questions: formData.get('questions') || 'No specific questions',
            status: 'confirmed',
            createdAt: new Date(),
            confirmationCode: this.generateConfirmationCode()
        };

        try {
            // Add to appointments array
            App.state.appointments.push(appointment);
            
            // Save to localStorage
            this.saveAppointments();
            
            // Display confirmation
            this.displayAppointmentConfirmation(appointment);
            
            // Update appointments list
            this.updateAppointmentsList();
            
            // Reset form and selection
            event.target.reset();
            App.state.selectedTimeSlot = null;
            document.querySelectorAll('.time-slot').forEach(slot => {
                slot.classList.remove('selected');
            });
            
            // Update availability for the selected date
            this.updateTimeSlotAvailability(appointment.date);
            
            // Show success message
            App.showSuccess('Appointment booked successfully!');
            
            console.log('Appointment created:', appointment);
            
        } catch (error) {
            console.error('Booking error:', error);
            App.showError('Error booking appointment. Please try again.');
        }
    },

    // Display appointment confirmation
    displayAppointmentConfirmation(appointment) {
        const resultContainer = document.getElementById('appointmentResult');
        const detailsContainer = document.getElementById('appointmentDetails');
        
        if (!resultContainer || !detailsContainer) return;

        const confirmationHTML = `
            <div class="confirmation-details">
                <div style="text-align: center; margin-bottom: 20px;">
                    <h4>🎉 Booking Confirmed!</h4>
                    <p><strong>Confirmation Code: ${appointment.confirmationCode}</strong></p>
                </div>
               
                <div class="appointment-summary">
                    <p><strong>👤 Name:</strong> ${appointment.clientName}</p>
                    <p><strong>📧 Email:</strong> ${appointment.email}</p>
                    <p><strong>📱 Phone:</strong> ${appointment.phone}</p>
                    <p><strong>🔮 Reading:</strong> ${appointment.readingDetails.name}</p>
                    <p><strong>💰 Price:</strong> ${appointment.readingDetails.price}</p>
                    <p><strong>⏱️ Duration:</strong> ${appointment.readingDetails.duration} minutes</p>
                    <p><strong>📅 Date:</strong> ${App.formatDate(appointment.date)}</p>
                    <p><strong>🕐 Time:</strong> ${App.formatTime(appointment.time)}</p>
                </div>

                ${appointment.questions !== 'No specific questions' ? `
                    <div style="margin-top: 15px;">
                        <p><strong>❓ Your Questions:</strong></p>
                        <p style="font-style: italic; background: rgba(255,255,255,0.1); padding: 10px; border-radius: 5px;">${appointment.questions}</p>
                    </div>
                ` : ''}

                <div style="margin-top: 20px; padding: 15px; background: rgba(255,255,255,0.1); border-radius: 8px;">
                    <h5>📋 Next Steps:</h5>
                    <ul style="margin: 10px 0; padding-left: 20px;">
                        <li>You'll receive a confirmation email within 5 minutes</li>
                        <li>Payment instructions will be included in the email</li>
                        <li>Video call link will be sent 24 hours before your session</li>
                        <li>Please prepare any specific questions you'd like to discuss</li>
                    </ul>
                </div>

                <div style="margin-top: 15px; text-align: center;">
                    <p><small>Need to reschedule? Contact us at least 24 hours in advance.</small></p>
                </div>
            </div>
        `;

        detailsContainer.innerHTML = confirmationHTML;
        resultContainer.style.display = 'block';
        
        // Smooth scroll to result
        resultContainer.scrollIntoView({ behavior: 'smooth' });
    },

    // Update appointments list display
    updateAppointmentsList() {
        const listContainer = document.getElementById('appointmentsList');
        if (!listContainer) return;
        
        // Filter upcoming appointments (today and future)
        const today = new Date().toISOString().split('T')[0];
        const upcomingAppointments = App.state.appointments
            .filter(apt => apt.date >= today)
            .sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time));
        
        if (upcomingAppointments.length === 0) {
            listContainer.innerHTML = `
                <div style="text-align: center; color: #666; padding: 20px;">
                    <p>📅 No upcoming appointments</p>
                    <p><small>Book your first reading above!</small></p>
                </div>
            `;
            return;
        }

        const appointmentsHTML = upcomingAppointments.map(apt => `
            <div class="appointment-item" data-id="${apt.id}">
                <div style="display: flex; justify-content: between; align-items: start;">
                    <div style="flex: 1;">
                        <strong>${apt.clientName}</strong>
                        <span style="color: #667eea; font-weight: 500;"> • ${apt.readingDetails.name}</span>
                        <br>
                        <small>
                            📅 ${App.formatDate(apt.date)} at ${App.formatTime(apt.time)}
                            <br>
                            💰 ${apt.readingDetails.price} • ⏱️ ${apt.readingDetails.duration} min
                            <br>
                            📧 ${apt.email}
                        </small>
                    </div>
                    <div style="margin-left: 10px;">
                        <button onclick="AppointmentBooking.cancelAppointment('${apt.id}')" 
                                style="background: #e53e3e; color: white; border: none; padding: 5px 10px; border-radius: 5px; font-size: 12px; cursor: pointer;">
                            Cancel
                        </button>
                    </div>
                </div>
                ${apt.status === 'confirmed' ? '<div style="margin-top: 5px;"><span style="background: #48bb78; color: white; padding: 2px 8px; border-radius: 12px; font-size: 11px;">Confirmed</span></div>' : ''}
            </div>
        `).join('');

        listContainer.innerHTML = appointmentsHTML;
    },

    // Cancel appointment
    cancelAppointment(appointmentId) {
        if (!confirm('Are you sure you want to cancel this appointment?')) {
            return;
        }
        
        try {
            // Remove from appointments array
            App.state.appointments = App.state.appointments.filter(apt => apt.id !== appointmentId);
            
            // Save to localStorage
            this.saveAppointments();
            
            // Update display
            this.updateAppointmentsList();
            
            // Update time slot availability if needed
            const appointmentDate = document.getElementById('appointmentDate')?.value;
            if (appointmentDate) {
                this.updateTimeSlotAvailability(appointmentDate);
            }
            
            App.showSuccess('Appointment cancelled successfully.');
            
        } catch (error) {
            console.error('Cancellation error:', error);
            App.showError('Error cancelling appointment. Please try again.');
        }
    },

    // Generate unique appointment ID
    generateAppointmentId() {
        return 'APT-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    },

    // Generate confirmation code
    generateConfirmationCode() {
        return 'CC' + Math.random().toString(36).substr(2, 8).toUpperCase();
    },

    // Save appointments to localStorage
    saveAppointments() {
        try {
            localStorage.setItem('astrology_appointments', JSON.stringify(App.state.appointments));
        } catch (error) {
            console.warn('Could not save appointments to localStorage:', error);
        }
    },

    // Load appointments from localStorage
    loadAppointments() {
        try {
            const saved = localStorage.getItem('astrology_appointments');
            if (saved) {
                App.state.appointments = JSON.parse(saved);
                console.log('Loaded appointments:', App.state.appointments.length);
            }
        } catch (error) {
            console.warn('Could not load appointments from localStorage:', error);
            App.state.appointments = [];
        }
    },

    // Get appointment statistics
    getStatistics() {
        const stats = {
            total: App.state.appointments.length,
            upcoming: App.state.appointments.filter(apt => apt.date >= new Date().toISOString().split('T')[0]).length,
            byType: {},
            totalRevenue: 0
        };
        
        App.state.appointments.forEach(apt => {
            // Count by reading type
            const typeName = apt.readingDetails.name;
            stats.byType[typeName] = (stats.byType[typeName] || 0) + 1;
            
            // Calculate revenue
            stats.totalRevenue += apt.readingDetails.price;
        });
        
        return stats;
    },

    // Export appointments data
    exportAppointments(format = 'json') {
        if (App.state.appointments.length === 0) {
            App.showError('No appointments to export.');
            return null;
        }

        switch (format) {
            case 'json':
                return JSON.stringify(App.state.appointments, null, 2);
            case 'csv':
                return this.formatAppointmentsAsCSV();
            case 'text':
                return this.formatAppointmentsAsText();
            default:
                return App.state.appointments;
        }
    },

    // Format appointments as CSV
    formatAppointmentsAsCSV() {
        const headers = ['ID', 'Name', 'Email', 'Phone', 'Reading Type', 'Date', 'Time', 'Price', 'Status', 'Created At'];
        const rows = App.state.appointments.map(apt => [
            apt.id,
            apt.clientName,
            apt.email,
            apt.phone,
            apt.readingDetails.name,
            apt.date,
            apt.time,
            apt.readingDetails.price,
            apt.status,
            apt.createdAt
        ]);
        
        return [headers, ...rows].map(row => 
            row.map(field => `"${field}"`).join(',')
        ).join('\n');
    },

    // Format appointments as readable text
    formatAppointmentsAsText() {
        const stats = this.getStatistics();
        let output = `APPOINTMENT SUMMARY\nGenerated: ${new Date().toLocaleString()}\n\n`;
        
        output += `STATISTICS:\n`;
        output += `Total Appointments: ${stats.total}\n`;
        output += `Upcoming: ${stats.upcoming}\n`;
        output += `Total Revenue: ${stats.totalRevenue}\n\n`;
        
        output += `APPOINTMENTS BY TYPE:\n`;
        Object.entries(stats.byType).forEach(([type, count]) => {
            output += `${type}: ${count}\n`;
        });
        
        output += `\nDETAILED APPOINTMENTS:\n`;
        output += '='.repeat(50) + '\n';
        
        App.state.appointments.forEach(apt => {
            output += `
ID: ${apt.id}
Name: ${apt.clientName}
Email: ${apt.email}
Phone: ${apt.phone}
Reading: ${apt.readingDetails.name}
Date: ${App.formatDate(apt.date)}
Time: ${App.formatTime(apt.time)}
Price: ${apt.readingDetails.price}
Status: ${apt.status}
Confirmation: ${apt.confirmationCode}
Created: ${new Date(apt.createdAt).toLocaleString()}
Questions: ${apt.questions}
${'='.repeat(50)}
            `;
        });
        
        return output;
    },

    // Send reminder emails (placeholder for backend integration)
    sendReminders() {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowString = tomorrow.toISOString().split('T')[0];
        
        const tomorrowAppointments = App.state.appointments.filter(apt => 
            apt.date === tomorrowString && apt.status === 'confirmed'
        );
        
        if (tomorrowAppointments.length > 0) {
            console.log(`Would send ${tomorrowAppointments.length} reminder emails for tomorrow's appointments`);
            // In a real app, this would call your email service API
        }
        
        return tomorrowAppointments;
    }
};
