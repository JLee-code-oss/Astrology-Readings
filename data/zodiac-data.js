// Zodiac Signs Data
const ZODIAC_SIGNS = [
    {
        sign: 'Aries',
        symbol: '♈',
        start: [3, 21],
        end: [4, 19],
        element: 'Fire',
        quality: 'Cardinal',
        ruler: 'Mars',
        description: 'Bold, ambitious, and competitive. Natural leaders who love new challenges.',
        keywords: ['Leadership', 'Courage', 'Initiative', 'Independence'],
        colors: ['Red', 'Orange'],
        compatibility: ['Leo', 'Sagittarius', 'Gemini', 'Aquarius']
    },
    {
        sign: 'Taurus',
        symbol: '♉',
        start: [4, 20],
        end: [5, 20],
        element: 'Earth',
        quality: 'Fixed',
        ruler: 'Venus',
        description: 'Reliable, patient, and practical. Values stability and material comforts.',
        keywords: ['Stability', 'Patience', 'Sensuality', 'Determination'],
        colors: ['Green', 'Pink'],
        compatibility: ['Virgo', 'Capricorn', 'Cancer', 'Pisces']
    },
    {
        sign: 'Gemini',
        symbol: '♊',
        start: [5, 21],
        end: [6, 20],
        element: 'Air',
        quality: 'Mutable',
        ruler: 'Mercury',
        description: 'Curious, adaptable, and communicative. Loves learning and social interaction.',
        keywords: ['Communication', 'Versatility', 'Intelligence', 'Curiosity'],
        colors: ['Yellow', 'Silver'],
        compatibility: ['Libra', 'Aquarius', 'Aries', 'Leo']
    },
    {
        sign: 'Cancer',
        symbol: '♋',
        start: [6, 21],
        end: [7, 22],
        element: 'Water',
        quality: 'Cardinal',
        ruler: 'Moon',
        description: 'Emotional, intuitive, and nurturing. Deeply connected to home and family.',
        keywords: ['Emotion', 'Intuition', 'Protection', 'Nurturing'],
        colors: ['White', 'Silver', 'Blue'],
        compatibility: ['Scorpio', 'Pisces', 'Taurus', 'Virgo']
    },
    {
        sign: 'Leo',
        symbol: '♌',
        start: [7, 23],
        end: [8, 22],
        element: 'Fire',
        quality: 'Fixed',
        ruler: 'Sun',
        description: 'Confident, generous, and dramatic. Natural performers who love being center stage.',
        keywords: ['Confidence', 'Creativity', 'Generosity', 'Leadership'],
        colors: ['Gold', 'Orange', 'Yellow'],
        compatibility: ['Aries', 'Sagittarius', 'Gemini', 'Libra']
    },
    {
        sign: 'Virgo',
        symbol: '♍',
        start: [8, 23],
        end: [9, 22],
        element: 'Earth',
        quality: 'Mutable',
        ruler: 'Mercury',
        description: 'Analytical, helpful, and perfectionist. Pays attention to details and loves to serve.',
        keywords: ['Analysis', 'Service', 'Perfection', 'Health'],
        colors: ['Navy Blue', 'Brown', 'Green'],
        compatibility: ['Taurus', 'Capricorn', 'Cancer', 'Scorpio']
    },
    {
        sign: 'Libra',
        symbol: '♎',
        start: [9, 23],
        end: [10, 22],
        element: 'Air',
        quality: 'Cardinal',
        ruler: 'Venus',
        description: 'Diplomatic, fair-minded, and social. Seeks balance and harmony in all things.',
        keywords: ['Balance', 'Justice', 'Partnership', 'Beauty'],
        colors: ['Pink', 'Blue', 'Green'],
        compatibility: ['Gemini', 'Aquarius', 'Leo', 'Sagittarius']
    },
    {
        sign: 'Scorpio',
        symbol: '♏',
        start: [10, 23],
        end: [11, 21],
        element: 'Water',
        quality: 'Fixed',
        ruler: 'Pluto',
        description: 'Intense, passionate, and mysterious. Seeks deep transformation and truth.',
        keywords: ['Intensity', 'Transformation', 'Mystery', 'Power'],
        colors: ['Deep Red', 'Black', 'Maroon'],
        compatibility: ['Cancer', 'Pisces', 'Virgo', 'Capricorn']
    },
    {
        sign: 'Sagittarius',
        symbol: '♐',
        start: [11, 22],
        end: [12, 21],
        element: 'Fire',
        quality: 'Mutable',
        ruler: 'Jupiter',
        description: 'Adventurous, philosophical, and optimistic. Loves travel and expanding horizons.',
        keywords: ['Adventure', 'Philosophy', 'Freedom', 'Truth'],
        colors: ['Purple', 'Turquoise'],
        compatibility: ['Aries', 'Leo', 'Libra', 'Aquarius']
    },
    {
        sign: 'Capricorn',
        symbol: '♑',
        start: [12, 22],
        end: [1, 19],
        element: 'Earth',
        quality: 'Cardinal',
        ruler: 'Saturn',
        description: 'Ambitious, disciplined, and responsible. Focused on achievement and tradition.',
        keywords: ['Ambition', 'Discipline', 'Responsibility', 'Tradition'],
        colors: ['Brown', 'Black', 'Dark Green'],
        compatibility: ['Taurus', 'Virgo', 'Scorpio', 'Pisces']
    },
    {
        sign: 'Aquarius',
        symbol: '♒',
        start: [1, 20],
        end: [2, 18],
        element: 'Air',
        quality: 'Fixed',
        ruler: 'Uranus',
        description: 'Innovative, independent, and humanitarian. Values freedom and originality.',
        keywords: ['Innovation', 'Independence', 'Humanitarianism', 'Originality'],
        colors: ['Blue', 'Silver'],
        compatibility: ['Gemini', 'Libra', 'Aries', 'Sagittarius']
        },
    {
        sign: 'Pisces',
        symbol: '♓',
        start: [2, 19],
        end: [3, 20],
        element: 'Water',
        quality: 'Mutable',
        ruler: 'Neptune',
        description: 'Compassionate, artistic, and intuitive. Deeply empathetic and spiritually minded.',
        keywords: ['Compassion', 'Intuition', 'Creativity', 'Spirituality'],
        colors: ['Sea Green', 'Lavender'],
        compatibility: ['Cancer', 'Scorpio', 'Taurus', 'Capricorn']
    }
];

// Planet data for advanced chart calculations
const PLANETS = {
    Sun: { symbol: '☉', element: 'Fire', represents: 'Core Self, Ego, Vitality' },
    Moon: { symbol: '☽', element: 'Water', represents: 'Emotions, Instincts, Subconscious' },
    Mercury: { symbol: '☿', element: 'Air', represents: 'Communication, Thinking, Learning' },
    Venus: { symbol: '♀', element: 'Earth', represents: 'Love, Beauty, Values' },
    Mars: { symbol: '♂', element: 'Fire', represents: 'Action, Desire, Energy' },
    Jupiter: { symbol: '♃', element: 'Fire', represents: 'Expansion, Wisdom, Luck' },
    Saturn: { symbol: '♄', element: 'Earth', represents: 'Structure, Discipline, Limitations' },
    Uranus: { symbol: '♅', element: 'Air', represents: 'Innovation, Rebellion, Change' },
    Neptune: { symbol: '♆', element: 'Water', represents: 'Dreams, Illusions, Spirituality' },
    Pluto: { symbol: '♇', element: 'Water', represents: 'Transformation, Power, Rebirth' }
};

// House meanings for interpretation
const HOUSES = {
    1: { name: 'First House', represents: 'Self, Appearance, First Impressions' },
    2: { name: 'Second House', represents: 'Money, Possessions, Values' },
    3: { name: 'Third House', represents: 'Communication, Siblings, Short Trips' },
    4: { name: 'Fourth House', represents: 'Home, Family, Roots' },
    5: { name: 'Fifth House', represents: 'Creativity, Romance, Children' },
    6: { name: 'Sixth House', represents: 'Work, Health, Daily Routine' },
    7: { name: 'Seventh House', represents: 'Partnership, Marriage, Open Enemies' },
    8: { name: 'Eighth House', represents: 'Transformation, Death, Shared Resources' },
    9: { name: 'Ninth House', represents: 'Philosophy, Higher Learning, Travel' },
    10: { name: 'Tenth House', represents: 'Career, Reputation, Public Image' },
    11: { name: 'Eleventh House', represents: 'Friends, Groups, Hopes and Dreams' },
    12: { name: 'Twelfth House', represents: 'Spirituality, Subconscious, Hidden Things' }
};

// Aspect meanings
const ASPECTS = {
    conjunction: { degrees: 0, orb: 8, meaning: 'Unity, Blending of Energies' },
    sextile: { degrees: 60, orb: 6, meaning: 'Harmony, Opportunity' },
    square: { degrees: 90, orb: 8, meaning: 'Tension, Challenge, Growth' },
    trine: { degrees: 120, orb: 8, meaning: 'Flow, Natural Talent' },
    opposition: { degrees: 180, orb: 8, meaning: 'Balance, Awareness, Integration' }
};

// Element descriptions
const ELEMENTS = {
    Fire: {
        signs: ['Aries', 'Leo', 'Sagittarius'],
        traits: ['Energetic', 'Passionate', 'Spontaneous', 'Confident'],
        description: 'Fire signs are dynamic, enthusiastic, and natural leaders.'
    },
    Earth: {
        signs: ['Taurus', 'Virgo', 'Capricorn'],
        traits: ['Practical', 'Reliable', 'Hardworking', 'Grounded'],
        description: 'Earth signs are practical, reliable, and focused on material security.'
    },
    Air: {
        signs: ['Gemini', 'Libra', 'Aquarius'],
        traits: ['Intellectual', 'Social', 'Communicative', 'Idealistic'],
        description: 'Air signs are mental, social, and focused on ideas and communication.'
    },
    Water: {
        signs: ['Cancer', 'Scorpio', 'Pisces'],
        traits: ['Emotional', 'Intuitive', 'Empathetic', 'Psychic'],
        description: 'Water signs are emotional, intuitive, and deeply feeling.'
    }
};

// Quality descriptions
const QUALITIES = {
    Cardinal: {
        signs: ['Aries', 'Cancer', 'Libra', 'Capricorn'],
        traits: ['Initiating', 'Leadership', 'Starting', 'Action-oriented'],
        description: 'Cardinal signs are the initiators who start things and take action.'
    },
    Fixed: {
        signs: ['Taurus', 'Leo', 'Scorpio', 'Aquarius'],
        traits: ['Stable', 'Determined', 'Persistent', 'Focused'],
        description: 'Fixed signs are stable, determined, and focused on maintaining what exists.'
    },
    Mutable: {
        signs: ['Gemini', 'Virgo', 'Sagittarius', 'Pisces'],
        traits: ['Adaptable', 'Flexible', 'Changeable', 'Versatile'],
        description: 'Mutable signs are adaptable, flexible, and good at managing change.'
    }
};
        