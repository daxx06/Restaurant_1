import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--bg-primary)",
                foreground: "var(--text-primary)",
                "bg-secondary": "var(--bg-secondary)",
                "bg-card": "var(--bg-card)",
                "accent-gold": "var(--accent-amber)",
                "accent-pepper": "var(--accent-fire)",
                "accent-cream": "var(--accent-cream)",
                "text-muted": "var(--text-muted)",
                border: "var(--border)",
            },
            fontFamily: {
                garamond: ["var(--font-cormorant-garamond)"],
                playfair: ["var(--font-playfair-display)"],
                sans: ["var(--font-dm-sans)"],
                bebas: ["var(--font-bebas-neue)"],
            },
            animation: {
                "marquee": "marquee 25s linear infinite",
                "float": "float 20s ease-in-out infinite",
            },
            keyframes: {
                marquee: {
                    "0%": { transform: "translateX(0%)" },
                    "100%": { transform: "translateX(-100%)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0) scale(1)", opacity: "0" },
                    "20%": { opacity: "0.8" },
                    "80%": { opacity: "0.8" },
                    "50%": { transform: "translateY(-100px) scale(2)" },
                }
            }
        },
    },
    plugins: [],
};
export default config;
