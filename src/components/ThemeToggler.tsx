import type { ReactNode } from "react";
import { useTheme } from "../contexts/useTheme";

interface ThemeCardProps {
    title: string;
    children: ReactNode;
}

export function ThemeToggleButton() {
    const { theme, toggleTheme } = useTheme();

    const handleClick = () => {
        toggleTheme();
    };

    return (
        <button
            onClick={handleClick}
            className="bg-slate-50 dark:bg-slate-900 rounded-full px-3 py-1 text-sm font-medium text-slate-900 dark:text-slate-100 transition hover:-translate-y-0.5 hover:bg-indigo-400 hover:text-white focus-visible:outline  focus-visible:outline-offset-2 focus-visible:outline-indigo-400 flex items-center gap-2"
        >
            {theme === "light" ? (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 animate-spin-slow"
                >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2" />
                    <path d="M12 20v2" />
                    <path d="m4.93 4.93 1.41 1.41" />
                    <path d="m17.66 17.66 1.41 1.41" />
                    <path d="M2 12h2" />
                    <path d="M20 12h2" />
                    <path d="m6.34 17.66-1.41 1.41" />
                    <path d="m19.07 4.93-1.41 1.41" />
                </svg>
            ) : (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 animate-pulse"
                >
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
            )}
            <span>{theme}</span>
        </button>
    );
}

export function ThemeCard({ title, children }: ThemeCardProps) {
    return (
        <div className="bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-700 p-4 text-slate-900 dark:text-slate-100">
            <h3 className="text-xl font-semibold mb-4">{title}</h3>
            <div>{children}</div>
        </div>
    );
}
function ThemeToggler() {
    return (
        <section className="space-y-8 rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-6 shadow-lg shadow-black/20">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    Theme Toggler
                </h2>
                <ThemeToggleButton />
            </div>
            <div className="space-y-4">
                <ThemeCard title="Theme Context Example">
                    <p className="text-slate-700 dark:text-slate-300 mb-4">
                        This component demonstrates how to use React Context API
                        with TypeScript and Tailwind dark mode variants.
                    </p>
                    <div className="space-y-2">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Click the theme button above to toggle between light
                            and dark modes.
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            The theme state is managed through Context and all
                            components automatically update.
                        </p>
                    </div>
                </ThemeCard>
            </div>
        </section>
    );
}

export default ThemeToggler;
