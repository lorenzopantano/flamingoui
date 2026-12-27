# FlamingoUI

Free, open source React components styled like the pause menu of an open-world game. Built on [shadcn](https://ui.shadcn.com), [Base UI](https://base-ui.com) and [Tailwind CSS 4](https://tailwindcss.com).

**[Website and documentation](https://flamingoui.vercel.app)** · [All components](https://flamingoui.vercel.app/docs/components/button) · [Questions](https://flamingoui.vercel.app/docs/questions)

[![Setting rows, cards, a hold button, a switch, tabs and buttons on blocks of colour](docs/images/components.png)](https://flamingoui.vercel.app)

## Use it

You need a React project with Tailwind CSS 4 and shadcn with Base UI. Add the theme first, then the components you want:

```sh
pnpm dlx shadcn@latest add https://flamingoui.vercel.app/r/theme.json
pnpm dlx shadcn@latest add https://flamingoui.vercel.app/r/button.json https://flamingoui.vercel.app/r/tabs.json
```

The theme replaces the colours of your project. The [installation page](https://flamingoui.vercel.app/docs/installation) has the commands for npm, yarn and bun, and explains how to start a new project.

- The code is copied into your project, so you can change everything
- Names of variants and sizes are the same as in shadcn
- Dark and light, with readable contrast
- Full keyboard use, visible focus and less movement for people who ask for it

The components are still in development and can change.

## Work on it

```sh
pnpm install
pnpm dev
```

See [contributing](CONTRIBUTING.md), [design](docs/DESIGN.md), [working on components](docs/COMPONENTS.md) and [decisions](docs/DECISIONS.md).

## Not affiliated

This is an independent project. It is not affiliated with, endorsed by or sponsored by any game, studio or publisher. All artwork and code are original.

## Licence

[MIT](LICENSE). The fonts, Barlow Condensed and Outfit, are under the [SIL Open Font License](public/fonts-license.txt).
