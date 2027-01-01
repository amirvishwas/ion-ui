# Contributing to Ion UI

We welcome bug fixes, new components, improvements to existing demos, and documentation updates.

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) in all project discussions and reviews.

## Getting started

1. Fork the repository and clone your fork.
2. Create a branch for your change, for example `git switch -c fix/dock-keyboard-navigation`.
3. With Node.js 22 and npm installed, run `npm ci` and `npm run dev` from the repository root.
4. Open the [component gallery](http://localhost:3000/components) to preview your changes.

## Working on components

- Keep each component in [src/components/ui](src/components/ui). The filename becomes its CLI name, so `spotlight-card.tsx` is installed with `add spotlight-card`.
- Follow the existing TypeScript and Tailwind patterns. Use [`cn`](src/lib/utils.ts) to combine default styles with custom classes.
- Add or update the demo in [the gallery page](src/app/components/page.tsx). Check narrow and wide screens, light and dark themes, and keyboard controls where applicable.

### Update the registry

After editing component source, run the generator from the repository root.

```sh
node scripts/build-registry.js
```

Review the [generated registry](public/registry/components.json) and include its changes in your pull request. Check that each entry lists the packages its component imports. If a dependency is missing, update the [generator](scripts/build-registry.js) and run it again.

The CLI uses the hosted registry first. Its [bundled fallback](packages/cli/src/registry.json) is separate. To refresh it, copy the reviewed registry into that file and [rebuild the CLI](README.md#cli).

## Before opening a pull request

- For site or component changes, run `npm run lint` and `npm run build`.
- For CLI changes, [build the CLI](README.md#cli) and try the affected commands in a disposable app. Check the generated files and installed dependencies.
- For documentation changes, preview the Markdown and check the links and examples.

Describe the problem, what changed, and how you verified it. Include a screenshot or short recording for visual changes. Mention any checks you could not run.

## Reporting bugs

[Open an issue](https://github.com/amirvishwas/ion-ui/issues/new) with steps to reproduce the problem, the expected and actual behavior, and relevant environment details. A small code example is especially helpful for component bugs.
