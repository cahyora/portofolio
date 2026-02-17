import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: "#10B981", // Soft Green (Emerald-500)
                "background-light": "#f8fafc", // Slate-50 - very neutral
                "background-dark": "#020617", // Slate-950 - deep neutral
                "card-light": "#ffffff",
                "card-dark": "#0f172a", // Slate-900
                "border-light": "#e2e8f0",
                "border-dark": "#1e293b",
            },
            fontFamily: {
                display: [
                    "-apple-system",
                    "BlinkMacSystemFont",
                    "Segoe UI",
                    "Noto Sans",
                    "Helvetica",
                    "Arial",
                    "sans-serif",
                    "Apple Color Emoji",
                    "Segoe UI Emoji",
                ],
            },
        },
    },
    plugins: [],
};
export default config;
