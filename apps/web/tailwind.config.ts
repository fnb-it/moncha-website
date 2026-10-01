import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        moncha: {
          tea: "#8EAD4E",          // Xanh lá trà — màu chủ đạo
          matcha: "#254A21",       // Xanh matcha — sắc xanh đậm, sang trọng
          cream: "#F7F0B5",        // Kem ấm — tông nền nhẹ nhàng
          bg: "#F7FAF0",           // Nền dịu nhẹ tự nhiên (organic light)
          jasmine: "#C1D66E",      // Trà hoa lài, trà xanh lài
          pea: "#492E80",          // Trà đậu biếc
          chrysanthemum: "#F8D785",// Trà hoa cúc
          rose: "#F6AAAF",         // Trà mẫu đơn, trà hoa hồng
        },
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
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        story: ['Nunito', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif', 'Cinzel', 'Georgia'],
      },
      letterSpacing: {
        "ultra-wide": "0.35em",
        "super-wide": "0.5em",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;

