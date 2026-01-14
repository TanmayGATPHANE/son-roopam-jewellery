/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                serif: ['"Cormorant Garamond"', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                premium: {
                    purple: '#5B3A8F',      // Deep royal purple from brand
                    'purple-light': '#8B5FBF', // Lighter purple variant
                    'purple-dark': '#3D2660',  // Darker purple for depth
                    magenta: '#E91E63',     // Pink/magenta accent from logo border
                    gold: '#D4AF37',        // Metallic Gold
                    'gold-light': '#F4DF4E', // Lighter Gold/Champagne
                    white: '#FFFFFF',
                    cream: '#FAF9F6',       // Soft white for backgrounds
                    dark: '#2E0F35',        // Deepest purple (replacing black) - "Royal Night"
                    gray: '#888888',
                },
                primary: '#5B3A8F',
                secondary: '#D4AF37',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'scale-in': 'scaleIn 0.3s ease-out',
                'stagger': 'stagger 0.5s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                scaleIn: {
                    '0%': { transform: 'scale(0.9)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
                stagger: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                }
            }
        },
    },
    plugins: [],
}
