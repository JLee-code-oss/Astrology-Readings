/**
 * Chart Generator Module
 * Handles birth chart creation and zodiac calculations
 */

const ChartGenerator = {
    // Initialize the chart generator
    init() {
        console.log('🌟 Initializing Chart Generator...');
        this.setupEventListeners();
    },

    // Set up event listeners for chart generation
    setupEventListeners() {
        const chartForm = document.getElementById('chartForm');
        if (chartForm) {
            chartForm.addEventListener('submit', this.handleChartGeneration.bind(this));
        }
    },

    // Handle chart form submission
    handleChartGeneration(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const chartData = {
            name: formData.get('name'),
            birthDate: formData.get('birthDate'),
            birthTime: formData.get('birthTime'),
            birthPlace: formData.get('birthPlace')
        };

        console.log('Generating chart for:', chartData);
        
        try {
            const chart = this.generateChart(chartData);
            this.displayChart(chart);
            
            // Store in app state
            App.state.currentChart = chart;
            
            // Show success message
            App.showSuccess('Birth chart generated successfully!');
        } catch (error) {
            console.error('Chart generation error:', error);
            App.showError('Error generating chart. Please try again.');
        }
    },

    // Generate birth chart data
    generateChart(data) {
        const birthDate = new Date(data.birthDate);
        const sunSign = this.calculateSunSign(birthDate);
        const moonSign = this.calculateMoonSign(birthDate, data.birthTime);
        const risingSign = this.calculateRisingSign(birthDate, data.birthTime, data.birthPlace);
        
        return {
            personalInfo: data,
            sunSign,
            moonSign,
            risingSign,
            elements: this.calculateElements([sunSign, moonSign, risingSign]),
            qualities: this.calculateQualities([sunSign, moonSign, risingSign]),
            planetaryPositions: this.calculatePlanetaryPositions(birthDate),
            houses: this.calculateHouses(birthDate, data.birthTime),
            aspects: this.calculateAspects(birthDate),
            generatedAt: new Date()
        };
    },

    // Calculate sun sign (main zodiac sign)
    calculateSunSign(birthDate) {
        const month = birthDate.getMonth() + 1;
        const day = birthDate.getDate();

        for (let zodiac of ZODIAC_SIGNS) {
            const [startMonth, startDay] = zodiac.start;
            const [endMonth, endDay] = zodiac.end;

            if (this.isDateInRange(month, day, startMonth, startDay, endMonth, endDay)) {
                return zodiac;
            }
        }
        
        return ZODIAC_SIGNS[0]; // Default to Aries
    },

    // Calculate moon sign (simplified - in reality this requires ephemeris data)
    calculateMoonSign(birthDate, birthTime) {
        // Simplified calculation - in a real app, you'd use astronomical data
        const dayOfYear = this.getDayOfYear(birthDate);
        const [hours] = birthTime.split(':').map(Number);
        
        // Mock calculation based on day of year and birth time
        const moonIndex = Math.floor(((dayOfYear + hours) * 0.3) % 12);
        return ZODIAC_SIGNS[moonIndex];
    },

    // Calculate rising sign/ascendant (simplified)
    calculateRisingSign(birthDate, birthTime, birthPlace) {
        // Simplified calculation - real calculation requires latitude/longitude and sidereal time
        const [hours, minutes] = birthTime.split(':').map(Number);
        const timeInMinutes = hours * 60 + minutes;
        
        // Mock calculation based on time of day
        const risingIndex = Math.floor((timeInMinutes / 120) % 12);
        return ZODIAC_SIGNS[risingIndex];
    },

    // Calculate elemental distribution
    calculateElements(signs) {
        const elements = { Fire: 0, Earth: 0, Air: 0, Water: 0 };
        
        signs.forEach(sign => {
            if (sign && sign.element) {
                elements[sign.element]++;
            }
        });
        
        return elements;
    },

    // Calculate quality distribution
    calculateQualities(signs) {
        const qualities = { Cardinal: 0, Fixed: 0, Mutable: 0 };
        
        signs.forEach(sign => {
            if (sign && sign.quality) {
                qualities[sign.quality]++;
            }
        });
        
        return qualities;
    },

    // Calculate planetary positions (simplified)
    calculatePlanetaryPositions(birthDate) {
        const planets = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
        const positions = {};
        
        planets.forEach((planet, index) => {
            // Mock calculation - real apps use ephemeris data
            const dayOfYear = this.getDayOfYear(birthDate);
            const planetIndex = Math.floor((dayOfYear + index * 73) % 12);
            positions[planet] = ZODIAC_SIGNS[planetIndex];
        });
        
        return positions;
    },

    // Calculate house positions (simplified)
    calculateHouses(birthDate, birthTime) {
        const houses = {};
        const [hours] = birthTime.split(':').map(Number);
        
        for (let i = 1; i <= 12; i++) {
            const houseIndex = Math.floor((hours + i * 2) % 12);
            houses[i] = ZODIAC_SIGNS[houseIndex];
        }
        
        return houses;
    },

    // Calculate aspects (simplified)
    calculateAspects(birthDate) {
        // Simplified aspect calculation
        return {
            conjunctions: ['Sun-Mercury', 'Venus-Mars'],
            squares: ['Moon-Saturn'],
            trines: ['Sun-Jupiter', 'Moon-Venus'],
            oppositions: ['Mars-Neptune']
        };
    },

    // Display the generated chart
    displayChart(chart) {
        const resultContainer = document.getElementById('chartResult');
        const detailsContainer = document.getElementById('chartDetails');
        
        if (!resultContainer || !detailsContainer) return;

        const chartHTML = `
            <div class="chart-details">
                <h4>${chart.personalInfo.name}'s Birth Chart</h4>
                
                <div class="big-three" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 20px 0;">
                    <div class="sign-info">
                        <h5>☀️ Sun Sign</h5>
                        <p><strong>${chart.sunSign.sign} ${chart.sunSign.symbol}</strong></p>
                        <small>${chart.sunSign.element} • ${chart.sunSign.quality}</small>
                    </div>
                    <div class="sign-info">
                        <h5>🌙 Moon Sign</h5>
                        <p><strong>${chart.moonSign.sign} ${chart.moonSign.symbol}</strong></p>
                        <small>${chart.moonSign.element} • ${chart.moonSign.quality}</small>
                    </div>
                    <div class="sign-info">
                        <h5>⬆️ Rising Sign</h5>
                        <p><strong>${chart.risingSign.sign} ${chart.risingSign.symbol}</strong></p>
                        <small>${chart.risingSign.element} • ${chart.risingSign.quality}</small>
                    </div>
                </div>

                <hr style="margin: 20px 0; border: none; height: 1px; background: rgba(255,255,255,0.3);">

                <div class="chart-summary">
                    <p><strong>Birth Details:</strong></p>
                    <p>📅 ${App.formatDate(chart.personalInfo.birthDate)}</p>
                    <p>⏰ ${App.formatTime(chart.personalInfo.birthTime)}</p>
                    <p>📍 ${chart.personalInfo.birthPlace}</p>
                </div>

                <hr style="margin: 20px 0; border: none; height: 1px; background: rgba(255,255,255,0.3);">

                <div class="elements-qualities" style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div>
                        <h5>Elements</h5>
                        ${Object.entries(chart.elements).map(([element, count]) => 
                            `<p>${element}: ${count}</p>`
                        ).join('')}
                    </div>
                    <div>
                        <h5>Qualities</h5>
                        ${Object.entries(chart.qualities).map(([quality, count]) => 
                            `<p>${quality}: ${count}</p>`
                        ).join('')}
                    </div>
                </div>

                <hr style="margin: 20px 0; border: none; height: 1px; background: rgba(255,255,255,0.3);">

                <div class="interpretation">
                    <h5>Key Insights</h5>
                    <p><strong>Core Identity:</strong> ${chart.sunSign.description}</p>
                    <p><strong>Emotional Nature:</strong> ${chart.moonSign.description}</p>
                    <p><strong>Life Approach:</strong> ${chart.risingSign.description}</p>
                </div>

                <div style="margin-top: 20px; padding: 15px; background: rgba(255,255,255,0.1); border-radius: 8px;">
                    <p><em>💫 This is a simplified chart. Book a detailed reading to explore your planetary positions, houses, and aspects in depth!</em></p>
                </div>
            </div>
        `;

        detailsContainer.innerHTML = chartHTML;
        resultContainer.style.display = 'block';
        
        // Smooth scroll to result
        resultContainer.scrollIntoView({ behavior: 'smooth' });
    },

    // Utility functions
    isDateInRange(month, day, startMonth, startDay, endMonth, endDay) {
        if (startMonth <= endMonth) {
            return (month === startMonth && day >= startDay) || 
                   (month === endMonth && day <= endDay) ||
                   (month > startMonth && month < endMonth);
        } else {
            // Handle year wrap (like Capricorn: Dec 22 - Jan 19)
            return (month === startMonth && day >= startDay) || 
                   (month === endMonth && day <= endDay) ||
                   (month > startMonth) || 
                   (month < endMonth);
        }
    },

    getDayOfYear(date) {
        const start = new Date(date.getFullYear(), 0, 0);
        const diff = date - start;
        return Math.floor(diff / (1000 * 60 * 60 * 24));
    },

    // Export chart data (for potential PDF generation or saving)
    exportChart(format = 'json') {
        if (!App.state.currentChart) {
            App.showError('No chart to export. Generate a chart first.');
            return null;
        }

        switch (format) {
            case 'json':
                return JSON.stringify(App.state.currentChart, null, 2);
            case 'text':
                return this.formatChartAsText(App.state.currentChart);
            default:
                return App.state.currentChart;
        }
    },

    // Format chart as readable text
    formatChartAsText(chart) {
        return `
BIRTH CHART FOR ${chart.personalInfo.name.toUpperCase()}
Generated: ${chart.generatedAt.toLocaleString()}

BIRTH INFORMATION:
Date: ${App.formatDate(chart.personalInfo.birthDate)}
Time: ${App.formatTime(chart.personalInfo.birthTime)}
Place: ${chart.personalInfo.birthPlace}

THE BIG THREE:
Sun Sign: ${chart.sunSign.sign} ${chart.sunSign.symbol} (${chart.sunSign.element} ${chart.sunSign.quality})
Moon Sign: ${chart.moonSign.sign} ${chart.moonSign.symbol} (${chart.moonSign.element} ${chart.moonSign.quality})
Rising Sign: ${chart.risingSign.sign} ${chart.risingSign.symbol} (${chart.risingSign.element} ${chart.risingSign.quality})

ELEMENTAL DISTRIBUTION:
${Object.entries(chart.elements).map(([element, count]) => `${element}: ${count}`).join('\n')}

QUALITY DISTRIBUTION:
${Object.entries(chart.qualities).map(([quality, count]) => `${quality}: ${count}`).join('\n')}
        `.trim();
    }
};