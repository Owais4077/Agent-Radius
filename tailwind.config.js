/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: {
            DEFAULT: '#0F2038',
            50: '#F3F6FA',
            100: '#E4ECF4',
            200: '#C8D8E9',
            300: '#9FBAD7',
            400: '#6A94C0',
            500: '#4372A3',
            600: '#2A5382',
            700: '#1E3A5F',
            800: '#152945',
            900: '#0F2038',
            950: '#0B1728',
          },
          green: {
            DEFAULT: '#156B5D',
            50: '#F0F8F6',
            100: '#D7EFEA',
            200: '#B2E0D7',
            300: '#83CAC0',
            400: '#4DAEA4',
            500: '#2A9188',
            600: '#156B5D',
            700: '#105247',
            800: '#0C3D35',
            900: '#082B25',
            950: '#041815',
          },
          amber: {
            DEFAULT: '#C98A2C',
            50: '#FDF9F2',
            100: '#FAEFD9',
            200: '#F4DCB0',
            300: '#ECC37E',
            400: '#DDA03D',
            500: '#C98A2C',
            600: '#A46B1C',
            700: '#7F5016',
            800: '#5F3B13',
            900: '#42280F',
            950: '#281708',
          },
          neutral: {
            DEFAULT: '#F8FAFC',
            light: '#FFFFFF',
            dark: '#0F172A',
          }
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        editorial: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
      }
    },
  },
  plugins: [],
};
