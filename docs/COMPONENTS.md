# Working on components

## Adding one
1. Read the shadcn docs for that part (`pnpm dlx shadcn@latest docs <name>`) and keep its part names, variants and sizes, so existing code keeps working.
2. Build it on Base UI in `src/components/ui/<name>.tsx`. Import `cn` from `@/lib/utils`. Add `data-slot`.
3. Use the colours from `src/index.css`. A new colour goes there, in `@theme inline`, `:root` and `.dark`.
4. Give every prop of ours a comment in its type. The props table is made from the types and comments, never typed by hand.
5. Add it to the list in `scripts/sync.mjs`, with every npm package and other component it uses.
6. Write the examples: `src/examples/<name>/<example>.tsx`, one small, complete example per file, with a default export. Write them the way a user would, because the file is the code people copy. Cover all states, including disabled.
7. Write the texts in `src/docs/<name>.ts` and add them to `src/docs/index.ts`, in the same order as `scripts/sync.mjs`. Its title and summary are also used in the registry, and its first example is the main one.
   The page of the component, its Markdown version, the search and `llms.txt` follow from these files.
8. Write `src/stories/<name>.stories.tsx`: one `example()` for each example, in the same order, and a `playground()` with controls for the props. Give a story a test for everything the component does: keys, pointer, disabled. Accessibility is checked by itself, in dark and light.
9. Run `pnpm registry`, `pnpm check` and `pnpm test`. The check fails when documentation, examples or stories are missing, or when `registry.json` or `src/docs/props.json` is out of date.
10. Go through the list below.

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
- **Do not edit `registry.json` or `src/docs/props.json` by hand.** `pnpm registry` overwrites them.
- **Mouse and keyboard in a story are simulated.** Hover and the focus outline need the real ones, so they are tested in `tests/`.
- **Browser tests and file edits at the same time** give false failures, because the page reloads.
