/*********************
 * Tailwind Config
 *********************/
const colors = require('tailwindcss/colors');

module.exports = {
  darkMode: 'class',
  content: ['index.html', 'src/**/*.{ts,tsx,html}'],
  theme: {
    extend: {
      colors: {
        primary: colors.emerald,
        danger: colors.rose,
        neutral: colors.zinc,
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: [
    function addGlass({ addUtilities, theme }) {
      const newUtils = {
        '.glass': {
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.18)',
          backdropFilter: 'blur(8px) saturate(140%)'
        },
        '.glass-light': {
          background: 'rgba(255,255,255,0.55)',
          border: '1px solid rgba(255,255,255,0.7)',
          backdropFilter: 'blur(10px) saturate(180%)'
        }
      };
      addUtilities(newUtils);
    }
  ]
};
