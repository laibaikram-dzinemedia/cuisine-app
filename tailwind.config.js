/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./pages/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: "var(--font-serif)",
      },
      backgroundImage: {
        banner: "url('/images/banner.png')",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        none: "0",
        8: "8px",
        10: "10px",
        12: "12px",
        16: "16px",
        20: "20px",
        25: "25px",
        30: "30px",
        32: "32px",
        40: "40px",
        50: "50px",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
        },
      },
      margin: {
        1.25: "0.3125rem", // 5px
        2.5: "0.625rem", // 10px
        3.5: "0.875rem", // 14px
        3.75: "0.938rem", //  15px
        4.5: "1.125rem", // 18px
        5.5: "1.375rem", // 22px
        7.5: "1.875rem", // 30px
        8.5: "2.125rem", // 34px
        12.5: "3.125rem", // 50px
        15: "3.75rem", // 60px
        17: "4.375rem", // 70px
        20: "5rem", // 80px
      },
      padding: {
        2.5: "0.625rem", // 10px
        3.5: "0.875rem", // 14px
        3.75: "0.938rem", //  15px
        4.5: "1.125rem", // 18px
        5.5: "1.375rem", // 22px
        6.5: "1.625rem", // 26px
        7.5: "1.875rem", // 30px
        8.5: "2.125rem", // 34px
        9.5: "2.375rem", // 38px
        12.5: "3.125rem", // 50px
        13.7: "3.4375rem", //55px
        15: "3.75rem", // 60px
        17: "4.375rem", // 70px
        18: "4.625rem", // 74px
        20: "5rem", // 80px
        21: "5.25rem", // 84px
        24.5: "6.25rem", // 100px
        25: "6.5rem", // 104px
        28: "7.25rem", // 116px
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
