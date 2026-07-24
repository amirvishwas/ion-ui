# Ion UI

A beautifully crafted UI component library built for modern React applications. Accessible, customizable, and production-ready from day one.

## Features

- ⚡ **Lightning Fast** — Zero runtime overhead, optimized for performance
- 🎨 **Fully Customizable** — CSS variables for complete theming control
- ♿ **Accessible** — WAI-ARIA compliant out of the box
- 🔷 **TypeScript First** — Full type inference and autocomplete
- 🌙 **Dark Mode** — Built-in dark mode support
- 📦 **Copy & Own** — Copy components directly into your project

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

Visit [http://localhost:3000/components](http://localhost:3000/components) to see all components.

## Project Structure

```
ion-ui/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── components/
│   │   │   └── page.tsx          # Components showcase page
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Global styles + CSS variables
│   ├── components/
│   │   ├── ui/                   # shadcn-style UI components
│   │   │   ├── button.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── switch.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── accordion.tsx
│   │   │   ├── tooltip.tsx
│   │   │   └── alert.tsx
│   │   ├── navbar.tsx            # Navigation component
│   │   └── theme-provider.tsx    # Dark/light mode provider
│   └── lib/
│       └── utils.ts              # Utility functions
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Components

The following shadcn-style components are included:

| Component | Description |
|-----------|-------------|
| Button | Trigger actions with multiple variants and sizes |
| Badge | Small status labels for counts and tags |
| Card | Container for grouping related content |
| Input | Text fields for data collection |
| Avatar | User profile pictures with fallbacks |
| Switch | Toggle between two states |
| Progress | Indicate task completion |
| Tabs | Switch between content sections |
| Accordion | Collapsible content sections |
| Tooltip | Contextual hints on hover |
| Alert | Important status messages |

## Theming

Customize the design via CSS variables in `globals.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 224 71.4% 4.1%;
  --primary: 231 98% 62%;
  /* ... */
}

.dark {
  --background: 224 71% 4%;
  --foreground: 210 20% 98%;
  /* ... */
}
```

## Tech Stack

- **Next.js 14** — React framework with App Router
- **TypeScript** — Type safety throughout
- **Tailwind CSS** — Utility-first styling
- **Lucide React** — Beautiful icons
- **CVA** — Component variant management

## Premium Animations & Physics

Ion UI pushes the boundaries of web design by seamlessly integrating robust physics engines like **GSAP** and **Framer Motion**. Every component is crafted to deliver buttery-smooth, 400fps-feeling micro-interactions that give your application an elite, award-winning feel.
