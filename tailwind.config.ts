import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // 🎨 Paleta de Colores "Fuego y Tierra"
      colors: {
        // Fuego (Energía, Pasión, Acción)
        fire: {
          orange: '#E85D04',
          red: '#DC2F02',
          yellow: '#F48C06',
          glow: '#FFBA08',
        },
        // Tierra (Raíces, Tradición, Naturaleza)
        earth: {
          brown: '#5C3D2E',
          clay: '#8B5A2B',
          sand: '#D4A574',
          stone: '#6B6B6B',
        },
        // Piedra Caliza Yucateca (Identidad Local)
        limestone: {
          light: '#F5F0E8',
          medium: '#E8E0D5',
          dark: '#C4B5A0',
        },
        // Carbón y Madera (El Material del Asado)
        charcoal: {
          light: '#404040',
          dark: '#1A1A1A',
        },
        wood: {
          warm: '#A67B5B',
        },
        // Colores de la Casa Matriz (Uso Mínimo)
        sns: {
          blue: '#0057B3',
          light: '#E8F0FE',
        },
        // Colores Funcionales
        success: '#2B7A4B',
        warning: '#E8A838',
        error: '#C62828',
        info: '#4A7C9E',
        disabled: '#BDBDBD',
      },
      
      // 🔤 Tipografía
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      
      // 📏 Espaciado (sistema de 4px)
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '7': '32px',
        '8': '40px',
        '9': '48px',
        '10': '64px',
        '11': '80px',
        '12': '96px',
        '13': '128px',
      },
      
      // 🎭 Bordes
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
        'full': '9999px',
      },
      
      // 🌫️ Sombras
      boxShadow: {
        'sm': '0 2px 8px rgba(92, 61, 46, 0.06)',
        'md': '0 4px 16px rgba(92, 61, 46, 0.08)',
        'lg': '0 8px 32px rgba(92, 61, 46, 0.12)',
        'xl': '0 16px 48px rgba(92, 61, 46, 0.16)',
        'glow': '0 0 30px rgba(232, 93, 4, 0.2)',
        'glow-strong': '0 0 50px rgba(232, 93, 4, 0.3)',
        'charcoal': '0 8px 32px rgba(26, 26, 26, 0.2)',
      },
      
      // 🎬 Animaciones
      animation: {
        'flame-rise': 'flameRise 0.6s ease-out forwards',
        'ember-glow': 'emberGlow 2s ease-in-out infinite',
        'smoke-rise': 'smokeRise 0.4s ease-in forwards',
        'smoke-fade': 'smokeFade 0.4s ease-out forwards',
        'stone-reveal': 'stoneReveal 0.5s ease-out forwards',
      },
      
      // 🎞️ Keyframes
      keyframes: {
        flameRise: {
          '0%': { 
            opacity: '0', 
            transform: 'translateY(20px) scale(0.95)', 
            filter: 'blur(2px)' 
          },
          '60%': { 
            transform: 'translateY(-5px) scale(1.02)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'translateY(0) scale(1)', 
            filter: 'blur(0)' 
          },
        },
        emberGlow: {
          '0%, 100%': { 
            opacity: '1', 
            transform: 'scale(1)', 
            boxShadow: '0 0 20px rgba(232, 93, 4, 0.2)' 
          },
          '50%': { 
            opacity: '0.8', 
            transform: 'scale(1.03)', 
            boxShadow: '0 0 40px rgba(232, 93, 4, 0.4)' 
          },
        },
        smokeRise: {
          '0%': { 
            opacity: '1', 
            transform: 'scale(1) translateY(0)', 
            filter: 'blur(0)' 
          },
          '100%': { 
            opacity: '0', 
            transform: 'scale(1.05) translateY(-20px)', 
            filter: 'blur(8px)' 
          },
        },
        smokeFade: {
          '0%': { 
            opacity: '0', 
            transform: 'translateY(10px)', 
            filter: 'blur(4px)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'translateY(0)', 
            filter: 'blur(0)' 
          },
        },
        stoneReveal: {
          '0%': { 
            opacity: '0', 
            transform: 'scale(0.95)', 
            clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'scale(1)', 
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' 
          },
        },
      },
      
      // 📐 Breakpoints (mobile-first)
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      
      // 🎯 Easing Functions
      transitionTimingFunction: {
        'fire': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'coal': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'smoke': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'wood': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
    },
  },
  plugins: [],
};

export default config;