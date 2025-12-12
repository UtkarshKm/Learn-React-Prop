import "./App.css";
import BasicProps from "./components/BasicProps";
import ChildrenProps from "./components/ChildrenProps";
import ComplexProp from "./components/ComplexProp";
import RefProps from "./components/RefProps";
import ThemeToggler from "./components/ThemeToggler";
import { ThemeProvider } from "./contexts/ThemeContext";

function Navigation() {
    const sections = [
        { id: "basic", labe: "Basic Props", icon: "👨‍💻" },
        { id: "ref", labe: "Ref Props", icon: "🔨" },
        { id: "children", labe: "Children Props", icon: "👶" },
        { id: "complex", labe: "Complex Props", icon: "⚙️" },
        { id: "theme", labe: "Theme Props", icon: "🌗" },
    ];

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const navHeight = 64; // Approximate nav height for offset
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - navHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    };

    return (
        <>
            <nav className="sticky top-0 z-50 bg-linear-to-r from-slate-100 via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 shadow-md backdrop-blur supports-backdrop-filter:bg-slate-50/80 dark:supports-backdrop-filter:bg-slate-900/80 border-b border-slate-300 dark:border-slate-800">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                    <span className="text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-slate-200">
                        Props Playground
                    </span>
                    <div className="flex gap-2">
                        {sections.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => scrollToSection(section.id)}
                                className="flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 px-3 py-1 text-sm font-medium text-slate-900 dark:text-slate-100 transition hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-500/10 hover:text-white focus-visible:outline  focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                            >
                                <span className="text-lg">{section.icon}</span>
                                {section.labe}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>
        </>
    );
}

function AppContent() {
    return (
        <>
            <div className="min-h-screen bg-linear-to-b from-slate-50 via-slate-100 to-slate-200 dark:from-slate-900 dark:via-slate-950 dark:to-black text-slate-900 dark:text-slate-50">
                <Navigation />
                <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 py-16">
                    <header className="space-y-4 text-center">
                        <p className="inline-flex items-center rounded-full border border-slate-300 dark:border-slate-700 bg-slate-200/50 dark:bg-slate-800/50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-slate-800 dark:text-slate-200">
                            Learn by examples
                        </p>
                        <h1 className="text-4xl font-bold leading-tight sm:text-5xl text-slate-900 dark:text-slate-50">
                            React props explained
                        </h1>
                        <p className="mx-auto max-w-2xl text-base text-slate-700 dark:text-slate-300">
                            Explore common prop patterns with simple, focused
                            examples you can reuse.
                        </p>
                    </header>
                    <div>
                        <div id="basic" className="scroll-mt-200">
                            <BasicProps />
                        </div>
                        <div id="ref" className="scroll-mt-200">
                            <RefProps />
                        </div>
                        <div id="children" className="scroll-mt-200">
                            <ChildrenProps />
                        </div>
                        <div id="complex" className="scroll-mt-200">
                            <ComplexProp />
                        </div>
                        <div id="theme" className="scroll-mt-200">
                            <ThemeToggler />
                        </div>
                    </div>
                </div>
                <footer className="flex flex-col items-center gap-2 border-t border-slate-300/60 dark:border-slate-800/60 px-4 py-6 text-sm text-slate-700 dark:text-slate-300">
                    <p>
                        Made with ❤️ by{" "}
                        <a
                            href="https://x.com/UtkKumawat"
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-600 dark:text-indigo-300 hover:text-indigo-800 dark:hover:text-white"
                        >
                            Utkarsh Kumawat
                        </a>
                    </p>
                    <div className="flex items-center gap-4">
                        <a
                            href="https://github.com/UtkarshKm"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub profile"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-400/80 dark:border-slate-800/80 transition hover:border-indigo-400 hover:bg-indigo-500/10 hover:text-white"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="h-5 w-5"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M12 .5C5.649.5.5 5.648.5 12a11.5 11.5 0 0 0 7.868 10.942c.575.105.784-.246.784-.549 0-.271-.01-.988-.016-1.941-3.2.695-3.878-1.543-3.878-1.543-.523-1.329-1.277-1.683-1.277-1.683-1.044-.714.079-.7.079-.7 1.154.081 1.762 1.184 1.762 1.184 1.027 1.76 2.695 1.251 3.35.957.104-.743.402-1.252.73-1.54-2.554-.291-5.237-1.277-5.237-5.683 0-1.255.449-2.28 1.184-3.083-.118-.29-.513-1.46.112-3.046 0 0 .966-.31 3.166 1.178a11.03 11.03 0 0 1 2.883-.388c.977.005 1.963.132 2.883.388 2.2-1.488 3.164-1.178 3.164-1.178.627 1.586.232 2.756.114 3.046.737.803 1.184 1.828 1.184 3.083 0 4.418-2.688 5.388-5.252 5.673.413.355.78 1.056.78 2.13 0 1.54-.014 2.78-.014 3.157 0 .306.208.66.79.548A11.503 11.503 0 0 0 23.5 12C23.5 5.648 18.352.5 12 .5Z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <span className="sr-only">GitHub</span>
                        </a>
                    </div>
                </footer>
            </div>
        </>
    );
}
function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
}
export default App;
