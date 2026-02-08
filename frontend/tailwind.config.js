/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(0, 0%, 89.8%)",
        input: "hsl(0, 0%, 89.8%)",
        ring: "hsl(330, 81%, 60%)",
        background: "hsl(0, 0%, 100%)",
        foreground: "hsl(330, 15%, 25%)",
        primary: {
          DEFAULT: "hsl(330, 81%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(330, 100%, 98%)",
          foreground: "hsl(330, 15%, 25%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 84.2%, 60.2%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        muted: {
          DEFAULT: "hsl(330, 30%, 96%)",
          foreground: "hsl(330, 10%, 45%)",
        },
        accent: {
          DEFAULT: "hsl(330, 100%, 95%)",
          foreground: "hsl(330, 15%, 25%)",
        },
        popover: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(330, 15%, 25%)",
        },
        card: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(330, 15%, 25%)",
        },
      },
      borderRadius: {
        lg: "0.5rem",
        md: "calc(0.5rem - 2px)",
        sm: "calc(0.5rem - 4px)",
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
