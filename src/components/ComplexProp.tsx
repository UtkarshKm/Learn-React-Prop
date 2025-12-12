import { useState } from "react";

type User = {
    name: string;
    email: string;
    avatar?: string;
    role: string;
    status: string;
    stats?: Record<string, number>;
};

type Theme = {
    backgroundColor: string;
    textColor: string;
    avatarBg: string;
    badgeBg: string;
};

type Action = {
    label: string;
    onClick: () => void;
    className: string;
};

type UserProfileCardProps = {
    user: User;
    theme: Theme;
    actions: {
        primary: Action;
        secondary: Action;
    };
};

function UserProfileCard({ user, theme, actions }: UserProfileCardProps) {
    return (
        <div
            className={`${theme.backgroundColor} ${theme.textColor} rounded-lg border-2 border-slate-300 dark:border-slate-700 p-6 shadow-lg transition-transform hover:scale-[1.02]`}
        >
            {/* Header Section */}
            <div className="mb-4 flex items-start gap-4">
                {user.avatar && (
                    <div
                        className={`${theme.avatarBg} flex h-16 w-16 items-center justify-center rounded-full text-3xl`}
                    >
                        {user.avatar}
                    </div>
                )}
                <div className="flex flex-1 flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold">{user.name}</h3>
                        <span
                            className={`${theme.badgeBg} rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide`}
                        >
                            {user.role}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm">{user.email}</span>
                        <span
                            className={`${theme.badgeBg} rounded-full px-2 py-1 text-xs font-medium`}
                        >
                            {user.status}
                        </span>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            {user.stats && (
                <div className="mb-4 grid grid-cols-3 gap-4 border-t border-slate-300/50 dark:border-slate-700/50 pt-4">
                    {Object.entries(user.stats).map(([key, value]) => (
                        <div key={key} className="text-center">
                            <div className="text-lg font-bold">{value}</div>
                            <div className="text-xs capitalize text-slate-600 dark:text-slate-400">
                                {key}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Actions Section */}
            <div className="flex gap-3">
                <button
                    onClick={actions.primary.onClick}
                    className={`${actions.primary.className} flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors`}
                >
                    {actions.primary.label}
                </button>
                <button
                    onClick={actions.secondary.onClick}
                    className={`${actions.secondary.className} flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors`}
                >
                    {actions.secondary.label}
                </button>
            </div>
        </div>
    );
}

function ComplexProp() {
    const [message, setMessage] = useState<string>("");

    const users: UserProfileCardProps[] = [
        {
            user: {
                name: "Alice Johnson",
                email: "alice@example.com",
                avatar: "👩‍💼",
                role: "Admin",
                status: "Active",
                stats: {
                    posts: 145,
                    followers: 2834,
                    following: 421,
                },
            },
            theme: {
                backgroundColor:
                    "bg-gradient-to-br from-purple-500/10 to-blue-500/10",
                textColor: "text-slate-900 dark:text-slate-100",
                avatarBg: "bg-purple-500/20",
                badgeBg: "bg-purple-500/30 text-purple-700 dark:text-purple-200",
            },
            actions: {
                primary: {
                    label: "View Profile",
                    onClick: () => setMessage("Viewing Alice's profile"),
                    className: "bg-purple-500 text-white hover:bg-purple-600",
                },
                secondary: {
                    label: "Message",
                    onClick: () => setMessage("Opening message to Alice"),
                    className: "bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-400 dark:hover:bg-slate-600",
                },
            },
        },
        {
            user: {
                name: "Bob Smith",
                email: "bob@example.com",
                avatar: "👨‍💻",
                role: "Developer",
                status: "Online",
                stats: {
                    projects: 28,
                    commits: 1523,
                    reviews: 89,
                },
            },
            theme: {
                backgroundColor:
                    "bg-gradient-to-br from-green-500/10 to-teal-500/10",
                textColor: "text-slate-900 dark:text-slate-100",
                avatarBg: "bg-green-500/20",
                badgeBg: "bg-green-500/30 text-green-700 dark:text-green-200",
            },
            actions: {
                primary: {
                    label: "View Profile",
                    onClick: () => setMessage("Viewing Bob's profile"),
                    className: "bg-green-500 text-white hover:bg-green-600",
                },
                secondary: {
                    label: "Collaborate",
                    onClick: () =>
                        setMessage("Starting collaboration with Bob"),
                    className: "bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-400 dark:hover:bg-slate-600",
                },
            },
        },
    ];

    return (
        <section className="space-y-8 rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-6 shadow-lg shadow-black/20">
            <h2 className="mb-6 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                Complex Props
            </h2>

            {message && (
                <div className="mb-4 rounded-lg border border-indigo-500/50 bg-indigo-500/10 dark:bg-indigo-500/10 p-3 text-sm text-indigo-700 dark:text-indigo-200">
                    {message}
                </div>
            )}

            <div className="grid gap-6 md:grid-cols-2">
                {users.map((userData, index) => (
                    <UserProfileCard key={index} {...userData} />
                ))}
            </div>
        </section>
    );
}

export default ComplexProp;
