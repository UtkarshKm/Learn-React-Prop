import { createContext } from "react";

// TypeScript types
export type Theme = "light" | "dark";

export interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    isDark: boolean;
}

// Create the theme context
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

