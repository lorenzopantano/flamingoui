# Contributing

Thank you for helping. For a new component or a change to the design, please open an issue first, so that nobody works for nothing. Small fixes can go straight to a pull request.

## Start

You need Node 22 and pnpm.

```sh
pnpm install
pnpm exec playwright install --only-shell chromium
pnpm dev        # the website
pnpm storybook  # every example, with controls
```

## Before a pull request

- `pnpm registry` after changing a component, its texts or `src/index.css`
- `pnpm check` for types, lint, formatting and the build
- `pnpm test` for the browser tests

GitHub runs the same checks. One subject per pull request. For anything you can see, add a picture in dark and light.

[Working on components](docs/COMPONENTS.md) has the steps and the mistakes already made, and [design](docs/DESIGN.md) has the rules for how things look.

## Rules

- Only your own code, icons and artwork. Nothing taken from a game, and no names of games or studios
- Only free fonts. We use Barlow Condensed and Outfit
- Text contrast of at least 4.5, full keyboard use, visible focus, and calm with reduced motion
- Works in dark, in light and at 375 px wide

What you contribute is under the [MIT licence](LICENSE).
