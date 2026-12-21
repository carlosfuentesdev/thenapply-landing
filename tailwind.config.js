/** Configuración de `npm run build:css` (Tailwind 3). */
export default {
  content: ['./*.html', './{web-to-markdown,about,acerca-de,legal,aviso-legal}/*.html', './js/*.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9',
          dark: '#08090C', card: '#12141A', border: '#1E222D',
        },
        cyanAccent: '#00f2fe',
        blueAccent: '#4F7DFC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
};
