/**
 * Configuration File for Dailivio Website
 * Customize brand colors, content, and contact information here
 */

const config = {
    // Brand Information
    brand: {
        name: 'dailivio',
        tagline: 'Premium Frozen Grated Coconut',
        description: 'Naturally Fresh. Purely Coconut.',
        subDescription: 'Premium frozen grated coconut made from sustainably sourced coconuts. No preservatives • No additives • Just natural freshness.'
    },

    // Contact Information
    contact: {
        email: 'hello@dailivio.com',
        phone: '+91 9876 543 210',
        address: '123 Coconut Lane, Tropical City, TC 56789, India',
        socialMedia: {
            facebook: 'https://facebook.com/dailivio',
            instagram: 'https://instagram.com/dailivio',
            twitter: 'https://twitter.com/dailivio',
            linkedin: 'https://linkedin.com/company/dailivio'
        }
    },

    // Color Palette
    colors: {
        primary: '#2D5A3D',      // Deep Green
        secondary: '#8B6F47',    // Golden Brown
        accent: '#D4A574',       // Warm Tan
        light: '#F5F1E8',        // Cream
        white: '#FFFFFF',
        dark: '#2C2C2C',
        text: '#3C3C3C',
        border: '#E8E4D8',
        success: '#4CAF50'
    },

    // Typography
    typography: {
        fontSerif: "'Playfair Display', serif",
        fontSans: "'Lato', sans-serif"
    },

    // Products
    products: [
        {
            id: 1,
            name: 'Dailivio Grated Coconut – 500g',
            description: 'Premium frozen grated coconut, perfect for curries, chutneys, and desserts.',
            sizes: ['200g', '500g', '1kg'],
            defaultSize: '500g',
            features: [
                '100% natural coconut',
                'Ideal for curries, chutneys & desserts',
                'Consistent texture & taste',
                'Convenient frozen format'
            ]
        }
    ],

    // Features / Benefits
    features: [
        {
            title: 'No Preservatives',
            description: 'Pure coconut goodness. Preservative-free from farm to your table.'
        },
        {
            title: 'No Artificial Flavour',
            description: '100% natural taste. Clean ingredients you can pronounce.'
        },
        {
            title: 'Hygienic Processing',
            description: 'Food-grade standards. Rigorous quality control at every step.'
        }
    ],

    // B2B Target Customers
    b2bTargets: [
        'Hotels',
        'Restaurants',
        'Cloud kitchens',
        'Caterers'
    ],

    // B2B Benefits
    b2bBenefits: [
        'Consistent quality',
        'Bulk packing options',
        'Reliable supply',
        'Competitive pricing'
    ],

    // How to Use Steps
    howToUseSteps: [
        {
            number: 1,
            title: 'Thaw',
            description: 'Thaw the required quantity at room temperature or refrigerator.',
            icon: '🧊'
        },
        {
            number: 2,
            title: 'Use',
            description: 'Use directly in cooking. Ideal for curries, desserts, and chutneys.',
            icon: '👨‍🍳'
        },
        {
            number: 3,
            title: 'Reseal & Store',
            description: 'Reseal and refrigerate the remaining portion for next use.',
            icon: '❄️'
        }
    ],

    // Analytics Configuration
    analytics: {
        googleAnalyticsId: 'UA-XXXXXXXXX-X',  // Replace with your Google Analytics ID
        enableTracking: false  // Set to true when ready
    },

    // Form Configuration
    form: {
        submitEndpoint: '',  // Configure this when backend is ready
        successMessage: 'Thank you for your message! We\'ll get back to you soon.',
        errorMessage: 'There was an error submitting your form. Please try again.'
    },

    // SEO Configuration
    seo: {
        title: 'Dailivio - Premium Frozen Grated Coconut',
        description: 'Dailivio - Premium Frozen Grated Coconut. Naturally Fresh. Purely Coconut. No preservatives, no additives, just natural freshness.',
        keywords: 'coconut, frozen, grated, premium, natural, food, kitchen',
        og: {
            title: 'Dailivio - Premium Frozen Grated Coconut',
            description: 'Naturally Fresh. Purely Coconut.',
            image: '/assets/images/og-image.jpg',
            url: 'https://dailivio.com'
        }
    }
};

// Export for use in other scripts (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = config;
}
