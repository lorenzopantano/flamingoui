# Decisions

Newest first. Add a line when the user decides something that is not obvious from the code.

## 2026-12-24
- Light blue is part of the colours, as `aqua`. It comes from maps, and replaces the mint of the first theme
- A button with an icon can also be one flat colour, without a block: `fill="plain"`
- The documentation website (#15) comes before Storybook (#20) and the tests (#13)
- The website uses React Router 7, not 8, which needs a newer Node (Claude's choice)
- The website is a documentation site, like other shadcn-style libraries, with the pause menu on the home page (#15)
- There is also a Storybook with component documentation. It shows the same as the website, from the same files (#19, #20)
- Issues are tracked in GitHub Issues. The repository stays private until the first release
- MIT licence
- `accent` is white, and its icon buttons are round, like controller prompts
- `primary` is flat pink. No button has a darker lower edge
- The switch is a round pill, not square
- The FAQ on the website may ask whether this comes from one specific game, and answers no. The name appears nowhere else
- The website says clearly that the project is not affiliated with any game or studio
- The working name is in `brand.json`, so that it can change easily. The final name is settled before the first release
- `HoldButton` is its own component. It works from the keyboard and offers a second way: press twice. A double click does not count
- A button can have an icon block, with `fill` for how much is coloured
- Button experiments: pink key, arrow block and hold prompt were chosen; underglow and sunset fade were dropped. See `explore/buttons/`
- The main button must never look like a tab or a selected row
- Built on Base UI, shadcn's default, not Radix (Claude's choice)
