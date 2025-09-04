module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,html,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        global: {
          1: "var(--global-bg-1)",
          2: "var(--global-bg-2)", 
          3: "var(--global-bg-3)",
          4: "var(--global-bg-4)",
          5: "var(--global-bg-5)"
        },
        text: {
          global: {
            1: "var(--global-text-1)",
            2: "var(--global-text-2)",
            3: "var(--global-text-3)"
          }
        },
        header: {
          1: "var(--header-bg-1)"
        },
        button: {
          1: "var(--button-bg-1)"
        },
        figma: {
          primary: "#212121",
          secondary: "#050b20",
          muted: "#888888",
          white: "#ffffff",
          blue: "#274bff",
          gray: {
            50: "#f9fafb",
            100: "#f3f4f6", 
            200: "#e5e7eb",
            300: "#d1d5db",
            500: "#6b7280",
            700: "#374151",
            900: "#111827"
          },
          light: {
            blue: "#e3efff"
          }
        }
      },
      fontFamily: {
        'gilroy': ['Gilroy', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'inter': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'inter-tight': ['Inter Tight', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif']
      },
      fontSize: {
        'figma-xs': ['9px', { lineHeight: '11px' }],
        'figma-sm': ['11px', { lineHeight: '14px' }],
        'figma-base': ['13px', { lineHeight: '16px' }],
        'figma-lg': ['15px', { lineHeight: '19px' }],
        'figma-xl': ['20px', { lineHeight: '25px' }],
        'figma-2xl': ['22px', { lineHeight: '26px' }],
        'figma-3xl': ['45px', { lineHeight: '53px' }],
        'figma-4xl': ['80px', { lineHeight: '75px' }]
      },
      spacing: {
        'figma-xs': '5px',
        'figma-sm': '10px', 
        'figma-md': '15px',
        'figma-lg': '20px',
        'figma-xl': '30px',
        'figma-2xl': '50px',
        'figma-3xl': '100px'
      },
      borderRadius: {
        'figma-xs': '6px',
        'figma-sm': '12px',
        'figma-md': '14px',
        'figma-lg': '21px',
        'figma-xl': '24px',
        'figma-2xl': '30px',
        'figma-3xl': '40px',
        'figma-4xl': '50px'
      },
      boxShadow: {
        'figma-header': '0px 4px 35px rgba(136, 136, 136, 1)',
        'figma-card': '2px 2px 20px rgba(0, 0, 0, 0.188)',
        'figma-text': '0px 0px 7px rgba(0, 0, 0, 0.498)'
      },
      backgroundImage: {
        'figma-hero': 'linear-gradient(185deg, rgba(216, 222, 220, 0.498) 0%, rgba(0, 137, 255, 0.498) 100%)',
        'figma-dropdown': 'linear-gradient(90deg, #050b20 0%, rgba(5, 11, 32, 0) 100%)'
      },
      maxWidth: {
        'figma-container': '1500px'
      }
    }
  },
  plugins: []
};