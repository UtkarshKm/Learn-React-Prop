import React from "react";

type CardProps = {
    children: React.ReactNode;
    title?: string;
    color?: "blue" | "red" | "green" | "yellow" | "indigo" | "purple" | "pink";
};

function Card({ children, title, color = "blue" }: CardProps) {
    const colorClass: Record<NonNullable<CardProps["color"]>, string> = {
        blue: "border-blue-500 bg-blue-500/10 dark:bg-blue-500/10 text-blue-700 dark:text-blue-200",
        red: "border-red-500 bg-red-500/10 dark:bg-red-500/10 text-red-700 dark:text-red-200",
        green: "border-green-500 bg-green-500/10 dark:bg-green-500/10 text-green-700 dark:text-green-200",
        yellow: "border-yellow-500 bg-yellow-500/10 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-200",
        indigo: "border-indigo-500 bg-indigo-500/10 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-200",
        purple: "border-purple-500 bg-purple-500/10 dark:bg-purple-500/10 text-purple-700 dark:text-purple-200",
        pink: "border-pink-500 bg-pink-500/10 dark:bg-pink-500/10 text-pink-700 dark:text-pink-200",
    };

    return (
        <div className={`${colorClass[color]} border-2 p-4 rounded-lg`}>
            {title ? <h3 className="text-xl font-bold mb-2">{title}</h3> : null}
            <div className="text-slate-700 dark:text-slate-300">{children}</div>
        </div>
    );
}

type ContainersProps = {
    children: React.ReactNode;
    layout?: "vertical" | "horizontal" | "grid";
};

function Containers({ children, layout = "vertical" }: ContainersProps) {
    const layoutClass: Record<
        NonNullable<ContainersProps["layout"]>,
        string
    > = {
        vertical: "flex flex-col space-y-4",
        horizontal: "flex flex-row flex-wrap gap-4",
        grid: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3",
    };

    return <div className={layoutClass[layout]}>{children}</div>;
}

function ChildrenProps() {
    return (
        <section className="space-y-8 rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-6 shadow-lg shadow-black/20">
            <h2 className="mb-6 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                Children Props
            </h2>

            <div className="space-y-6">
                <div className="space-y-4">
                    <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200">
                        Different Layouts
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                                Vertical Layout
                            </p>
                            <Containers layout="vertical">
                                <Card title="Card 1" color="purple">
                                    First card in vertical layout
                                </Card>
                                <Card title="Card 2" color="pink">
                                    Second card in vertical layout
                                </Card>
                            </Containers>
                        </div>
                        <div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                                Horizontal Layout
                            </p>
                            <Containers layout="horizontal">
                                <Card title="Card 1" color="yellow">
                                    First
                                </Card>
                                <Card title="Card 2" color="indigo">
                                    Second
                                </Card>
                                <Card title="Card 3" color="purple">
                                    Third
                                </Card>
                            </Containers>
                        </div>
                        <div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                                Grid Layout
                            </p>
                            <Containers layout="grid">
                                <Card title="Blue Card" color="blue">
                                    This card uses the blue color prop and
                                    displays children content.
                                </Card>
                                <Card title="Red Card" color="red">
                                    This card uses the red color prop and
                                    displays children content.
                                </Card>
                                <Card title="Green Card" color="green">
                                    This card uses the green color prop and
                                    displays children content.
                                </Card>
                                <Card color="indigo">
                                    This card has no title but still displays
                                    children.
                                </Card>
                                <Card title="Yellow Card" color="yellow">
                                    Fifth card in grid layout
                                </Card>
                                <Card title="Pink Card" color="pink">
                                    Sixth card in grid layout
                                </Card>
                            </Containers>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ChildrenProps;
