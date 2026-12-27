# Decisions

Newest first. Add a line when the user decides something that is not obvious from the code.

## 2026-12-27

- FlamingoUI is the final name
- The FAQ also answers whether the components suit a website in the style of one specific game, so that people who search for that find us. The name of the game stays out of titles, addresses and the home page
- The website is hosted on Vercel, on its free address to begin with. A domain can come later: change `url` in `brand.json` and run `pnpm registry`

## 2026-12-26

- The tooltip is small, with the panel of a card
- The objective is a component of its own: a line such as "Go to the port", with the goal in the colour of its kind of task. The user asked for it (#33), without a line below the goal, and with the dark background off by default and slightly bolder text (Outfit 500)
- The border of an alert is black or white, whichever suits the variant, and never at full strength. The red one is black. It can be turned off with `border={false}`
- The map screen, turn panel, installable menus and map colours come in a second release, after going public
- The home page and the documentation have the same background: the purple and pink gradient of the menus, with a flamingo and palms drawn for this project. The palms are simple shapes in shades of the background, so text stays readable. The user chose this over a sunset gradient on the home page, and it is the starting point for the rest of the website
- The colours of that sunset stay in the palette, as `sunset-blue`, `sunset-violet`, `sunset-pink`, `sunset-coral` and `sunset-amber`

## 2026-12-25

- The home page shows the components straight away, like shadcn, Radix and other libraries do: the name across the window behind a see-through header, then a wall of slanted blocks of colour with every component working in it. The user did not like a slogan per component; the blocks only carry the name of the component
- After the name and the flamingo have moved in, things on the home page only move while the reader scrolls, and not at all with reduced motion
- Text on the documentation pages sits on a dark panel
- The name is written FlamingoUI. The first screen does not use the word "game"
- The website opens in dark, the main version, whatever the system prefers. The choice of light is remembered

## 2026-12-24

- Main colours are pink, violet, yellow, green, blue and light blue. The line on top of a card is the main colour, and its icon tile has exactly the same colour
- Titles, tabs and buttons use Barlow Condensed 500, text uses Outfit 400. Other fonts were compared and not chosen
- Dark is the main version of the design. Light is our own
- Colours for map styles (Google Maps, OpenStreetMap) get their own section later, separate from these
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
- The name is in `brand.json`, so that it can change easily
- `HoldButton` is its own component. It works from the keyboard and offers a second way: press twice. A double click does not count
- A button can have an icon block, with `fill` for how much is coloured
- Button experiments: pink key, arrow block and hold prompt were chosen; underglow and sunset fade were dropped. See `explore/buttons/`
- The main button must never look like a tab or a selected row
- Built on Base UI, shadcn's default, not Radix (Claude's choice)
