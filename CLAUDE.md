# Project notes

A free, open source (MIT) web component library built on shadcn, Base UI and Tailwind 4, styled like the menus and map of an open-world game. People install the parts with the shadcn command. This repository holds the parts and the website that shows them.

The name is FlamingoUI and lives only in `brand.json`.

## Read first
- `docs/DESIGN.md`: how things look and the rules behind it. Read before any visual work
- `docs/COMPONENTS.md`: how to add or change a component, and mistakes already made. Read before touching `src/components/ui/`
- `docs/DECISIONS.md`: what was decided and when. Do not reopen these without the user
- `CLAUDE.local.md`: private notes on this computer only, about the name and the reference images. Not in git

## Commands
- `pnpm dev`: the website
- `pnpm check`: documentation and examples present, generated files up to date, types, lint, formatting and build. Run before every commit
- `pnpm registry`: writes `registry.json` from `src/index.css`, `brand.json`, `src/docs/` and `scripts/sync.mjs`, writes `src/docs/props.json` from the component types, then builds `public/r/`. Run after changing any of those or a component
- `pnpm storybook`: every example, with controls for the props. `pnpm build-storybook` writes it to `dist-storybook/`
- `pnpm test`: all browser tests, about half a minute. `pnpm test:stories` runs every story in dark and light, `pnpm test:site` builds the website and tests every page. The first time: `pnpm exec playwright install --only-shell chromium`
- `pnpm test:install`: installs everything in a new shadcn project and builds it
- `pnpm format`

## Where things are
- `src/components/ui/`: the components people install
- `src/examples/`, `src/docs/`: examples and texts about the components, shared by the website and Storybook
- `src/stories/`, `.storybook/`: Storybook. A story only points at an example, and the documentation page is made from `src/docs/`
- `.github/workflows/check.yml`: runs all of the above on every pull request
- `tests/`: tests of the whole website. Tests of a component are in its story
- `src/index.css`: the only place for colours, fonts and corners
- `src/site/`, `src/routes.ts`: the website. Every page is written to a file when building
- `src/docs/pages/`: the pages written in Markdown
- `scripts/sync.mjs`: the list of installable items
- `start/`: first version of the theme and CSS, useful when building parts that do not exist yet (pins, alert, map colours)
- `explore/`: finished experiments. Do not build on them
- `references/`: images for looking only, not in git

## Issues
Work is tracked in GitHub Issues.
- See what is next: `gh issue list --milestone "First release"`. Issues labelled `next` come first
- Order for now: #1, then #19 (shared examples), #15 (documentation website), #20 (Storybook), #13 (tests), then the other parts
- Read the whole issue before starting: `gh issue view <number>`
- One branch and one pull request per issue. Put `Closes #<number>` in the description
- Found something else on the way? Open an issue instead of widening the current one
- Push, merge or change issues only when the user asked for that work

## Rules
- No game or studio names in the package, address, code, files, commits or issues. The one exception is the two questions in the website's FAQ (`src/docs/pages/questions.md`). Descriptions may say "inspired by open-world game menus"
- Original icons, artwork and code only. Free fonts only (Barlow Condensed and Outfit, SIL Open Font License)
- Never copy from `references/` or publish it
- Text contrast at least 4.5, full keyboard use, visible focus, reduced motion, dark and light, 375 px wide

## Working with the user
Show things visually and early. Mark suggestions as proposals. Ask before writing product documents. Look at the reference images before styling something that exists in them.
