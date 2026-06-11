export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#ffffff',
        panel: '#f8fafc',
        border: '#e2e8f0',
        accent: '#4f46e5',
        accentSoft: '#c7d2fe',
        text: '#0f172a',
        muted: '#64748b'
      },
      boxShadow: {
        glow: '0 24px 64px rgba(79, 70, 229, 0.12)'
      }
    }
  },
  plugins: []
};
