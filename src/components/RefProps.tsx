import React, { forwardRef, useRef } from "react";

type CustomInputProps = {
    label: string;
    placeholder?: string;
    className?: string;
};

// accept the ref using forwardRef with proper typing
const CustomInput = forwardRef<HTMLInputElement, CustomInputProps>(
    ({ label, placeholder, className }, ref) => {
        return (
            <div className="mb-4">
                <label
                    htmlFor={label}
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                    {label}
                </label>
                <input
                    type="text"
                    id={label}
                    placeholder={placeholder}
                    className={`${
                        className ?? ""
                    } block w-full rounded-md border-2 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-transparent px-4 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2`}
                    ref={ref}
                />
            </div>
        );
    }
);

CustomInput.displayName = "CustomInput";

function RefProps(): React.ReactElement {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const secondInputRef = useRef<HTMLInputElement | null>(null);

    const focusInput = () => {
        inputRef.current?.focus();
    };

    const focusSecondInput = () => {
        secondInputRef.current?.focus();
    };

    const getInputValue = () => {
        if (inputRef.current) {
            const value = inputRef.current.value.trim();
            if (value === "") {
                alert("Input is empty. Please enter a value.");
            } else {
                alert(`Input value: ${value}`);
            }
        }
    };

    const getSecondInputValue = () => {
        if (secondInputRef.current) {
            const value = secondInputRef.current.value.trim();
            if (value === "") {
                alert("Input is empty. Please enter a value.");
            } else {
                alert(`Second input value: ${value}`);
            }
        }
    };

    const clearInput = () => {
        if (inputRef.current) {
            inputRef.current.value = "";
            inputRef.current.focus();
        }
    };

    const clearSecondInput = () => {
        if (secondInputRef.current) {
            secondInputRef.current.value = "";
            secondInputRef.current.focus();
        }
    };

    return (
        <section className="space-y-6 rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-6 shadow-lg shadow-black/20">
            <h2 className="mb-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                Ref Props
            </h2>
            <p className="text-lg text-slate-800 dark:text-slate-200 mb-4">Try it out!</p>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-slate-300/60 dark:border-slate-800/60 bg-slate-100 dark:bg-slate-900/30 p-4">
                    <CustomInput
                        label="First Name"
                        placeholder="Enter your first name"
                        className="border-slate-300 dark:border-slate-800"
                        ref={inputRef}
                    />
                    <div className="mt-4 flex gap-2 items-center">
                        <button
                            onClick={focusInput}
                            className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
                        >
                            Focus First Input
                        </button>
                        <button
                            onClick={getInputValue}
                            className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
                        >
                            Get First Input Value
                        </button>
                        <button
                            onClick={clearInput}
                            className="rounded-md bg-slate-300 dark:bg-slate-700 px-4 py-2 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-400 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
                        >
                            Clear First Input
                        </button>
                    </div>
                </div>

                <div className="rounded-lg border border-slate-300/60 dark:border-slate-800/60 bg-slate-100 dark:bg-slate-900/30 p-4">
                    <CustomInput
                        label="Second Name"
                        placeholder="Enter your second name"
                        className="border-slate-300 dark:border-slate-800"
                        ref={secondInputRef}
                    />
                    <div className="mt-4 flex gap-2 items-center">
                        <button
                            onClick={focusSecondInput}
                            className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
                        >
                            Focus Second Input
                        </button>
                        <button
                            onClick={getSecondInputValue}
                            className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
                        >
                            Get Second Input Value
                        </button>
                        <button
                            onClick={clearSecondInput}
                            className="rounded-md bg-slate-300 dark:bg-slate-700 px-4 py-2 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-400 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
                        >
                            Clear Second Input
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default RefProps;
