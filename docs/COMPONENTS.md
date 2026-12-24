# Working on components

## Adding one
1. Read the shadcn docs for that part (`pnpm dlx shadcn@latest docs <name>`) and keep its part names, variants and sizes, so existing code keeps working.
2. Build it on Base UI in `src/components/ui/<name>.tsx`. Import `cn` from `@/lib/utils`. Add `data-slot`.
3. Use the colours from `src/index.css`. A new colour goes there, in `@theme inline`, `:root` and `.dark`.
4. Add it to the list in `scripts/sync.mjs`, with every npm package and other component it uses.
5. Add examples and documentation with all its states, including disabled. They are written once and used by both the website and Storybook. Until #19 is done, examples are in `src/App.tsx`.
6. Run `pnpm registry` and `pnpm check`.
7. Go through the list below.

## Done means
- [ ] Looks right in dark, light and at 375 px wide, checked in a browser and not only in code
- [ ] Works with the keyboard alone, and **the focus outline is really visible**
- [ ] Hover does not remove the selected look
- [ ] Text contrast is at least 4.5
- [ ] Calm with reduced motion
- [ ] Texts inside the component can be changed with props, for translation
- [ ] Installs and builds in a fresh shadcn project (below)

## Testing an install
Create a project outside this folder, then install the built files by path:

```sh
pnpm dlx shadcn@latest init --name app --preset nova --base base --template vite
cd app
pnpm dlx shadcn@latest add <repo>/public/r/theme.json <repo>/public/r/button.json --overwrite --yes
pnpm build
```

## Mistakes already made
- **Never put `outline-none` on something that has `focus-visible:outline-3`.** In Tailwind 4 it switches the outline off for good. This once hid the focus on every component.
- **Do not use `data-selected`.** shadcn changes it to match only `data-selected="true"`. We use `data-current`.
- **Without the `theme` item, a project keeps its own colours**, because shadcn does not overwrite existing variables. Only an item of type `registry:theme` does.
- **Hover on something that can be active** needs `not-data-active:hover:`, or hover wins over the active look.
- **A live region inside a button is ignored** by screen readers. Put it next to the button.
- **Do not edit `registry.json` by hand.** `pnpm registry` overwrites it.
- **Browser tests and file edits at the same time** give false failures, because the page reloads.
