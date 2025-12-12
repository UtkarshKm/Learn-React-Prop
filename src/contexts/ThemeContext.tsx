import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { ThemeContext, type Theme } from "./themeContextValue";

interface ThemeProviderProps {
    children: ReactNode;
}

// Helper function to get theme from localStorage or system preference
function getInitialTheme(): Theme {
    // Check localStorage first
    if (typeof window !== "undefined") {
        const storedTheme = localStorage.getItem("theme") as Theme | null;
        if (storedTheme === "light" || storedTheme === "dark") {
            return storedTheme;
        }

        // Fall back to system preference
        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            return "dark";
        }
    }

    return "light";
}

// Apply theme class to document immediately (prevents FOUC)
function applyTheme(theme: Theme) {
    if (typeof document !== "undefined") {
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }
}

// Initialize theme before React renders
const initialTheme = getInitialTheme();
if (typeof window !== "undefined") {
    applyTheme(initialTheme);
}

// Theme provider component
export function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setTheme] = useState<Theme>(initialTheme);

    // Sync theme with localStorage and DOM
    useEffect(() => {
        localStorage.setItem("theme", theme);
        applyTheme(theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
    };

    const value = {
        theme,
        toggleTheme,
        isDark: theme === "dark",
    };
    return (
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    );
}
