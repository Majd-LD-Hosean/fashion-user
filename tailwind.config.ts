import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";
export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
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
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        danger: "#BF0808",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        /** Default sans stack matches locale layout (EN/TR); use with `font-sans` e.g. minimalist hero. */
        sans: ["Montserrat-Regular", ...fontFamily.sans],
        "Hacen-Casablanca": ["Hacen-Casablanca", ...fontFamily.sans],
        "Montserrat-Regular": ["Montserrat-Regular", ...fontFamily.sans],
        "Hacen-Casablanca-light": [
          "Hacen-Casablanca-light",
          ...fontFamily.sans,
        ],
        "Alessa-Beilaire-Deluxe": [
          "Alessa-Beilaire-Deluxe",
          ...fontFamily.sans,
        ],
        Myriadpro: ["Myriadpro", ...fontFamily.sans],
        "Poppins-Light": ["Poppins-Light", ...fontFamily.sans],
        "Poppins-LightItalic": ["Poppins-LightItalic", ...fontFamily.sans],
        "Poppins-Medium": ["Poppins-Medium", ...fontFamily.sans],
        "Poppins-Regular": ["Poppins-Regular", ...fontFamily.sans],
        "Poppins-SemiBold": ["Poppins-SemiBold", ...fontFamily.sans],
        "Ronda-Light": ["Ronda-Light", ...fontFamily.sans],
        "Ronda-Medium": ["Ronda-Medium", ...fontFamily.sans],
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
