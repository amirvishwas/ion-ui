# Ion UI

Ion UI is a library of 40 React components, from everyday form controls to interactive 3D backgrounds. Preview a component in the gallery, copy its TypeScript source into your project, and customize the design and behavior.

[Browse all components](src/components/ui) | [Installation](#installation) | [CLI](#cli) | [Contributing](CONTRIBUTING.md) | [Code of Conduct](CODE_OF_CONDUCT.md)

## Highlights

- [Dock](src/components/ui/dock.tsx) magnifies nearby icons as you move the pointer across the navigation bar.
- [Scroll Reveal Text](src/components/ui/scroll-reveal-text.tsx) reveals text as you scroll down the page.
- [Particle Galaxy](src/components/ui/particle-galaxy.tsx) renders a 3D galaxy of 40,000 particles that tilts with your pointer.

## Built with Ion UI

[TaskFlow](https://taskflow-n.netlify.app/) is a React and Vite task manager built by the Ion UI maintainer. It uses Tabs to filter tasks, Badge to show priorities, and Progress to track completion. [View the source](https://github.com/czcassano/TaskFlow).

[Explore the showcase](https://ionui.vercel.app/showcase) or [submit your project](https://github.com/amirvishwas/ion-ui/issues/new?template=showcase.yml).

## Installation

Try Badge in a React and TypeScript app with Tailwind CSS 3. The example assumes `@/*` points to `src/*`.

1. Run `npm install clsx tailwind-merge@2` in your app and copy [the shared helper](src/lib/utils.ts) to `src/lib/utils.ts`.
2. Run `npm install class-variance-authority` and copy [badge.tsx](src/components/ui/badge.tsx) to `src/components/ui/badge.tsx`. The [CLI](#cli) can do this step for you.
3. Render the badge in your app.

```tsx
import { Badge } from "@/components/ui/badge"

export function Status() {
  return <Badge variant="success">Deployed</Badge>
}
```

For components that use Ion UI theme colors, merge the relevant [CSS variables](src/app/globals.css) and [Tailwind settings](tailwind.config.ts) into your app.

## CLI

Clone the repository [as shown below](#run-the-documentation-site), then build the CLI from the Ion UI repository root.

```sh
npm --prefix packages/cli ci
npm --prefix packages/cli run build
```

Switch to **your app's root**. These commands assume your app and `ion-ui` share a parent directory.

> Back up existing files first. `init` replaces `components.json`, and `add` overwrites matching component files.

```sh
node ../ion-ui/packages/cli/dist/index.js init
node ../ion-ui/packages/cli/dist/index.js add badge
```

Run `init` once to choose your paths. Use `add` with one [component name](src/components/ui) at a time, omitting the file extension. It installs listed dependencies and writes to `src/components/ui` by default.

## Run the documentation site

With Node.js 22 and npm installed, run these commands to start the documentation site.

```sh
git clone https://github.com/amirvishwas/ion-ui.git
cd ion-ui
npm ci
npm run dev
```

Open the [component gallery](http://localhost:3000/components) to try the demos or read the [setup guide](http://localhost:3000/docs) to use Ion UI in your own project.

## Tech stack

The site uses Next.js, React, TypeScript, and Tailwind CSS. Radix UI provides the base controls, Framer Motion and GSAP handle animations, and Three.js powers the 3D scenes.

## License

Ion UI is licensed under the [MIT License](LICENSE).
