export default {
  content:['./index.html','./src/**/*.{js,jsx}'],
  theme:{
    extend:{
      colors:{
        forest:'#123B2A',
        leaf:'#1F6B45',
        lime:'#B8E986',
        paper:'#F7F8F2',
        ink:'#17231D',
        muted:'#718078',
        mist:'#EAF1EB',
      },
      fontFamily:{
        sans:['Manrope','system-ui','sans-serif'],
      },
      boxShadow:{
        soft:'0 18px 50px rgba(18,59,42,.10)',
        lift:'0 24px 70px rgba(18,59,42,.16)',
      },
      animation:{
        'fade-up':'fadeUp .45s ease-out both',
        'soft-pulse':'softPulse 2s ease-in-out infinite',
      },
      keyframes:{
        fadeUp:{
          '0%':{opacity:'0',transform:'translateY(12px)'},
          '100%':{opacity:'1',transform:'translateY(0)'},
        },
        softPulse:{
          '0%,100%':{opacity:'1'},
          '50%':{opacity:'0.55'},
        },
      },
    },
  },
}
