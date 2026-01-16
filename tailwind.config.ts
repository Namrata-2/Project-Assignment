import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: 'class',
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#a855f7", // Purple 500
                    foreground: "#ffffff",
                },
                secondary: {
                    DEFAULT: "#27272a", // Zinc 800
                    foreground: "#fafafa", // Zinc 50
                },
                muted: {
                    DEFAULT: "#27272a",
                    foreground: "#a1a1aa", // Zinc 400
                },
                border: "#3f3f46", // Zinc 700
                card: {
                    DEFAULT: "rgba(24, 24, 27, 0.6)", // Glass-like dark
                    foreground: "#fafafa",
                }
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'main-gradient': 'linear-gradient(to bottom right, #0f0c29, #302b63, #24243e)',
            }
        },
    },
    plugins: [],
};
export default config;
