/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      // mTrade DESIGN TOKENS - Extracted from Figma
      colors: {
        // Base colors
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        
        // Sidebar colors
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
        
        // mTrade mT-Blue Brand Colors - Blue palette
        'mt-blue': {
          DEFAULT: 'hsl(var(--mt-blue))',
          foreground: 'hsl(var(--mt-blue-foreground))',
          50: 'hsl(var(--mt-blue-50))',    // #EBF8FF
          100: 'hsl(var(--mt-blue-100))',  // #BEE3F8
          200: 'hsl(var(--mt-blue-200))',  // #90CDF4
          300: 'hsl(var(--mt-blue-300))',  // #63B3ED
          400: 'hsl(var(--mt-blue-400))',  // #4299E1
          500: 'hsl(var(--mt-blue-500))',  // #3182CE
          600: 'hsl(var(--mt-blue-600))',  // #106FB6 - Main brand color
          700: 'hsl(var(--mt-blue-700))',  // #0C5A96
          800: 'hsl(var(--mt-blue-800))',  // #084576
          900: 'hsl(var(--mt-blue-900))',  // #053056
        },
        
        // Legacy primary mapping for compatibility
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
          50: 'hsl(var(--primary-50))',
          100: 'hsl(var(--primary-100))',
          200: 'hsl(var(--primary-200))',
          300: 'hsl(var(--primary-300))',
          400: 'hsl(var(--primary-400))',
          500: 'hsl(var(--primary-500))',
          600: 'hsl(var(--primary-600))',
          700: 'hsl(var(--primary-700))',
          800: 'hsl(var(--primary-800))',
          900: 'hsl(var(--primary-900))',
        },
        
        // mTrade mT-Green Brand Colors - Separate from semantic success
        'mt-green': {
          DEFAULT: 'hsl(var(--mt-green))',
          foreground: 'hsl(var(--mt-green-foreground))',
          50: 'hsl(var(--mt-green-50))',    // #F0FDF4
          100: 'hsl(var(--mt-green-100))',  // #DCFCE7
          200: 'hsl(var(--mt-green-200))',  // #BBF7D0
          300: 'hsl(var(--mt-green-300))',  // #86EFAC
          400: 'hsl(var(--mt-green-400))',  // #4ADE80
          500: 'hsl(var(--mt-green-500))',  // #22C55E
          600: 'hsl(var(--mt-green-600))',  // #00A82D - Main brand green
          700: 'hsl(var(--mt-green-700))',  // #008A25
          800: 'hsl(var(--mt-green-800))',  // #006C1D
          900: 'hsl(var(--mt-green-900))',  // #004E15
        },
        
        // Secondary colors
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        
        // Accent colors - Bright blue
        accent: {
          DEFAULT: 'hsl(var(--accent))',         // #00BFFF
          foreground: 'hsl(var(--accent-foreground))',
        },
        
        // Semantic colors - Distinct from brand colors
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',    // #EF4444
          foreground: 'hsl(var(--destructive-foreground))',
        },
        success: {
          DEFAULT: 'hsl(var(--success))',        // Semantic success (different from mT-Green)
          foreground: 'hsl(var(--success-foreground))',
        },
        warning: {
          DEFAULT: 'hsl(var(--warning))',        // #F59E0B
          foreground: 'hsl(var(--warning-foreground))',
        },
        
        // UI colors
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      
      // Typography - Google Fonts Poppins and Roboto from Figma
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Roboto', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      
      // Spacing - 8px base system
      spacing: {
        '0.5': '0.125rem', // 2px
        '1': '0.25rem',    // 4px
        '1.5': '0.375rem', // 6px
        '2': '0.5rem',     // 8px
        '2.5': '0.625rem', // 10px
        '3': '0.75rem',    // 12px
        '3.5': '0.875rem', // 14px
        '4': '1rem',       // 16px
        '5': '1.25rem',    // 20px
        '6': '1.5rem',     // 24px
        '7': '1.75rem',    // 28px
        '8': '2rem',       // 32px
        '9': '2.25rem',    // 36px
        '10': '2.5rem',    // 40px
        '11': '2.75rem',   // 44px
        '12': '3rem',      // 48px
        '14': '3.5rem',    // 56px
        '16': '4rem',      // 64px
        '20': '5rem',      // 80px
        '24': '6rem',      // 96px
        '28': '7rem',      // 112px
        '32': '8rem',      // 128px
      },
      
      // Border radius - Modern, clean radii
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',   // 2px
        'DEFAULT': '0.375rem', // 6px
        'md': '0.5rem',     // 8px
        'lg': '0.75rem',    // 12px
        'xl': '1rem',       // 16px
        '2xl': '1.5rem',    // 24px
        '3xl': '2rem',      // 32px
        'full': '9999px',
      },
      
      // Shadows - Professional depth
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'DEFAULT': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
        // Brand-specific shadows
        'brand': '0 4px 20px -2px hsl(var(--mt-blue) / 0.1)',
        'brand-lg': '0 10px 40px -4px hsl(var(--mt-blue) / 0.15)',
      },
      
      // Animation and transitions - Updated with slower spinner speeds
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-in': 'slide-in 0.3s ease-out',
        'pulse-brand': 'pulse-brand 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        // Slower spinner animations for better UX
        'spin': 'spin 1.5s linear infinite',
        'spin-slow': 'spin 2s linear infinite',
        'spin-fast': 'spin 1s linear infinite',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-in': {
          from: { transform: 'translateY(-10px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'pulse-brand': {
          '0%, 100%': { 
            opacity: '1',
            transform: 'scale(1)',
          },
          '50%': { 
            opacity: '0.8',
            transform: 'scale(1.05)',
          },
        },
        // Standard spin animation (now slower at 1.5s)
        'spin': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};