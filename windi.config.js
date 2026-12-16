const colors = require('windicss/colors')
const typography = require('windicss/plugin/typography')
module.exports = {
  theme: {
    container: {
      center: true,
      padding: "2rem",
    },
    extend: {
        width: {
            '9/20': '45%'
          },
      colors: {
        primary: {
          light: "#AE7DDD",
          DEFAULT: "#7F54B2",
          dark: '#754fa3',
        },
      },
      animation: {
        'spin-fast': 'spin 600ms linear infinite',
      }
    },
  },
  shortcuts: {
    'footer-link': 'text-[0.85rem] leading-[1.35] text-[#aab3bd] no-underline hover:text-yellow-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#facc15] focus-visible:outline-offset-[3px]',
  },
  plugins: [ 
    typography
  ]
};
