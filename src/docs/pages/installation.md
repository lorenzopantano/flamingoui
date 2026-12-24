# Installation

Add the theme first, then the components you need.

## Start a project

You need React, Tailwind CSS 4 and shadcn with Base UI. If you already have that, go to the next step.

```sh
pnpm dlx shadcn@latest init --base base --template vite
```

## Add the theme

```sh
{add theme}
```

This adds the colours, the fonts and square corners. Do this before the components: shadcn does not overwrite colours you already have, so without the theme your project keeps its own.

It replaces the theme of your project. If you changed colours yourself, save them first.

## Add components

```sh
{add button tabs}
```

They land in `src/components/ui`. If you already have a component with the same name, shadcn asks before it replaces it.

## Use them

```tsx
import { Button } from "@/components/ui/button"

export function Start() {
  return <Button>Start route</Button>
}
```
