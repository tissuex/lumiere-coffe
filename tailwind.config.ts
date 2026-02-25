import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                cream: "#FAF6F1",
                beige: {
                    light: "#F0E6D8",
                    DEFAULT: "#E8D5C4",
                    dark: "#D4B896",
                },
                brown: {
                    light: "#C8956C",
                    DEFAULT: "#8B5E3C",
                    dark: "#4A2C17",
                    deeper: "#2D1A0E",
                },
                gold: {
                    light: "#E8C96A",
                    DEFAULT: "#C9A84C",
                    dark: "#A07830",
                },
                charcoal: "#2C2C2C",
                warm: "#F5EFE6",
            },
            fontFamily: {
                playfair: ["var(--font-playfair)", "serif"],
                inter: ["var(--font-inter)", "sans-serif"],
            },
            animation: {
                "fade-in": "fadeIn 0.8s ease-in-out forwards",
                "slide-up": "slideUp 0.8s ease-out forwards",
                "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                float: "float 3s ease-in-out infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { opacity: "0", transform: "translateY(30px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-8px)" },
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-warm":
                    "linear-gradient(135deg, #FAF6F1 0%, #E8D5C4 50%, #C8956C 100%)",
            },
        },
    },
    plugins: [],
};

export default config;
