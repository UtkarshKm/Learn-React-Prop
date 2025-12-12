# React Props Playground

An interactive educational project demonstrating common React prop patterns with TypeScript. This project provides practical, reusable examples for understanding how to work with different types of props in React components.

## 🎯 Overview

**React Props Playground** is a learning resource that showcases various prop patterns through interactive examples. Each section demonstrates a specific prop pattern with real-world use cases you can reference in your own projects.

## ✨ Features

-   **Interactive Examples**: Hands-on demonstrations of different prop patterns
-   **TypeScript Support**: Fully typed components with proper TypeScript definitions
-   **Dark Mode**: Built-in theme switching with system preference detection
-   **Modern UI**: Beautiful, responsive design using Tailwind CSS
-   **Educational Focus**: Clear examples with practical use cases

## 📚 What You'll Learn

### 1. **Basic Props** 👨‍💻

Demonstrates fundamental prop patterns:

-   String props
-   Optional props with default values
-   Enum/union type props (color variants, sizes)
-   Boolean props
-   Event handler props

### 2. **Ref Props** 🔨

Shows how to work with refs in React:

-   Using `forwardRef` to pass refs to child components
-   TypeScript typing for refs
-   Practical use cases (focus, value access, clearing inputs)

### 3. **Children Props** 👶

Explores the `children` prop pattern:

-   Using `React.ReactNode` for flexible children
-   Layout components with different arrangements
-   Conditional rendering with children

### 4. **Complex Props** ⚙️

Demonstrates advanced prop patterns:

-   Object props with nested structures
-   Function props for callbacks
-   Theme/styling props
-   Multiple related props working together

### 5. **Theme Props** 🌗

Context-based prop patterns:

-   React Context API usage
-   Custom hooks for context consumption
-   Theme persistence with localStorage
-   System preference detection

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher recommended)
-   npm, yarn, pnpm, or bun

### Installation

1. Clone the repository or navigate to the project directory:

```bash
cd "adv-prop Ts"
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## 📦 Available Scripts

-   `npm run dev` - Start the development server with hot module replacement
-   `npm run build` - Build the project for production
-   `npm run preview` - Preview the production build locally
-   `npm run lint` - Run ESLint to check code quality

## 🛠️ Tech Stack

-   **React** 19.2.0 - UI library
-   **TypeScript** 5.9.3 - Type safety
-   **Vite** 7.2.4 - Build tool and dev server
-   **Tailwind CSS** 4.1.17 - Utility-first CSS framework
-   **ESLint** - Code linting

## 📁 Project Structure

```
src/
├── components/          # React components demonstrating prop patterns
│   ├── BasicProps.tsx      # Basic prop examples
│   ├── RefProps.tsx        # Ref prop examples
│   ├── ChildrenProps.tsx   # Children prop examples
│   ├── ComplexProp.tsx     # Complex prop examples
│   └── ThemeToggler.tsx    # Theme toggle component
├── contexts/           # React Context providers
│   ├── ThemeContext.tsx    # Theme context provider
│   ├── themeContextValue.ts # Theme context value types
│   └── useTheme.ts         # Custom hook for theme
├── App.tsx             # Main application component
└── main.tsx            # Application entry point
```

## 💡 Usage Examples

### Basic Props

```tsx
<Button
    text="Click me"
    color="primary"
    size="large"
    onClick={() => console.log("Clicked!")}
/>
```

### Ref Props

```tsx
const inputRef = useRef<HTMLInputElement>(null);

<CustomInput label="Name" ref={inputRef} />;
```

### Children Props

```tsx
<Card title="My Card" color="blue">
    <p>This is the card content</p>
</Card>
```

### Complex Props

```tsx
<UserProfileCard user={userData} theme={themeConfig} actions={actionHandlers} />
```

## 🎨 Theme System

The project includes a complete theme system with:

-   Light and dark modes
-   System preference detection
-   LocalStorage persistence
-   Smooth transitions
-   Tailwind CSS dark mode support

## 🤝 Contributing

This is an educational project. Feel free to:

-   Fork the repository
-   Add more prop pattern examples
-   Improve documentation
-   Fix bugs or enhance features

## 📝 License

This project is open source and available for educational purposes.

## 👤 Author

**Utkarsh Kumawat**

-   Twitter: [@UtkKumawat](https://x.com/UtkKumawat)
-   GitHub: [@UtkarshKm](https://github.com/UtkarshKm)

## 🙏 Acknowledgments

Built with ❤️ to help developers understand React prop patterns better. This project focuses on practical, reusable examples that you can apply directly in your own React applications.

---

**Happy Learning!** 🚀
