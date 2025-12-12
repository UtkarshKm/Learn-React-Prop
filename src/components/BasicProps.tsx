import { useState } from "react";

type ButtonProps = {
    text: string;
    color?: "primary" | "secondary" | "success" | "danger";
    onClick?: () => void;
    size?: "small" | "large";
    disabled?: boolean;
};

function Button({ text, color, onClick, size, disabled }: ButtonProps) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`
                ${
                    size === "small"
                        ? "text-sm px-3 py-1.5"
                        : size === "large"
                        ? "text-lg px-6 py-3"
                        : "px-4 py-2"
                }
                ${
                    color === "primary"
                        ? "bg-blue-500 hover:bg-blue-600 text-white"
                        : color === "secondary"
                        ? "bg-slate-600 hover:bg-slate-700 text-white"
                        : color === "success"
                        ? "bg-green-500 hover:bg-green-600 text-white"
                        : color === "danger"
                        ? "bg-red-500 hover:bg-red-600 text-white"
                        : "bg-slate-600 hover:bg-slate-700 text-white"
                }
                rounded-md font-medium transition-colors
                ${
                    disabled
                        ? "opacity-50 cursor-not-allowed bg-slate-400 hover:bg-slate-400"
                        : ""
                }
                `}
        >
            {text}
        </button>
    );
}
function BasicProps() {
    const [count, setCount] = useState(0);
    return (
        <section className="space-y-8 rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-6 shadow-lg shadow-black/20">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    Basic Props
                </h2>
                <div className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/50 px-4 py-2">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                        Click count:{" "}
                    </span>
                    <span className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">
                        {count}
                    </span>
                </div>
            </div>
            <div className="space-y-4">
                <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200">
                    Different Colors
                </h3>
                <div className="flex flex-wrap justify-center gap-5">
                    <Button
                        text="Primary"
                        color="primary"
                        onClick={() => setCount(prev => prev + 1)}
                    />
                    <Button
                        text="Secondary"
                        color="secondary"
                        onClick={() => setCount(prev => prev + 1)}
                    />
                    <Button
                        text="Success"
                        color="success"
                        onClick={() => setCount(prev => prev + 1)}
                    />
                    <Button
                        text="Danger"
                        color="danger"
                        onClick={() => setCount(prev => prev + 1)}
                    />
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200">
                    Different Sizes
                </h3>
                <div className="flex flex-wrap items-center justify-center gap-5">
                    <Button
                        text="Small"
                        size="small"
                        onClick={() => setCount(count + 1)}
                    />
                    <Button
                        text="Large"
                        size="large"
                        onClick={() => setCount(count + 1)}
                    />
                </div>
            </div>

            <div className="space-y-4">
                <p className="text-slate-700 dark:text-slate-300">Disabled Button</p>
                <div className="flex flex-wrap justify-center gap-5">
                    <Button text="Disabled" disabled={true} />
                </div>
            </div>
        </section>
    );
}

export default BasicProps;
