# Design

The look of an open-world game's pause menu, made usable on the web.

## Main rules
1. **Slanted means selected or selectable** (tabs). **Straight means press me** (buttons).
2. **White or solid means "you are here"**: the active tab and the selected row.
3. **Pink is for the main action and for thin lines**: the primary button, a line under a title, tabs on map screens.
4. **Light blue (`aqua`) is for where you are going**, mostly on maps: routes, the ring of the chosen pin, and calm notices. Never for the main action, which is pink.
5. **Flat.** No shadows and no darker lower edge on buttons.
6. **Corners are square**, except the switch, round icon buttons and map pins.

Do not put a white `accent` button next to an active tab. Only the slant tells them apart.

## Colours
All in `src/index.css`, for light and dark. shadcn's own names are kept. Added:

| Name | Use |
|---|---|
| `selected`, `selected-foreground`, `selected-fade` | Active tab and selected row. The row fades to `selected-fade` on the right |
| `film`, `film-edge` | See-through layer and its hairline: other tabs, `secondary`, key hints |
| `box` | Dark box behind a button with an icon block |
| `bright`, `bright-foreground`, `bright-hover`, `bright-line` | White `accent`. The line is only visible in light mode |
| `aqua`, `aqua-foreground`, `aqua-hover`, `aqua-ink` | Light blue: routes, the ring of the chosen pin, calm notices. As text or a thin line always `aqua-ink` |
| `switch-on`, `switch-line` | Pale pink track and dark outline of the switch |
| `menu-from`, `menu-to`, `menu-shade` | Background of menu screens and its palms |

shadcn's `--accent` is a quiet hover surface. It is not the `accent` button, which uses `bright`.

Selected is white in dark mode and dark slate in light mode. The light version is our own invention.

## Type
- Headings, tabs and buttons: Barlow Condensed, 600 or 700, capitals
- Everything else: Outfit

## Buttons

| Variant | Look | Use |
|---|---|---|
| `primary`, `default` | Flat pink | The main action |
| `accent` | White | Stands out without pink; controller-style prompts |
| `secondary` | See-through film | Everything else |
| `outline`, `ghost`, `link` | As in shadcn | Existing shadcn code keeps working |
| `destructive` | Red | Deleting |

With an `icon`, `fill` decides the shape:
- `icon`: dark box with a coloured icon block. The colour slides across on hover
- `full`: the whole button is coloured
- `none`: no colour
- `plain`: no block. One flat colour, that of the variant
- `disc`: no box, a label with a round icon, like a controller prompt

`shape="round"` is for buttons with only an icon. Use general icons or letters in round buttons, not the symbol set of a console maker.

`HoldButton` is for actions that cannot be undone. Hold until the ring is full, or press once and press again.

## Other parts
- **Tabs**: `default` is slanted, for menus. `line` is a pink underline, for screens with a map
- **Setting rows**: a hairline that fades out to the right. The row you are on turns solid. `keepSelected` always shows one, for game-like menus
- **Description panel**: capitals title, a thin pink line that fades to the right, then text about the selected setting. Beside the list, or below it on small screens. Give it a minimum height, so that what is below does not jump
- **Switch**: a pill. On is pale pink with a white knob; off is hollow

## Still to build, how they should look
- **Dialog**: a menu surface or dark box, square, title with a pink line, actions at the bottom right
- **Alert banner**: red, capitals. Light blue (`aqua`) for a calm notice that needs attention
- **Tooltip**: dark strip with light text
- **Card, as on the map**: dark see-through box, capitals title, text, two small capitals labels at the bottom left and right
- **Turn panel**: dark box with two lines of text and a black arrow on a pink square
- **Pins**: small rounded squares with a point; the chosen one is a pink circle with an `aqua` ring. The other pin colours are in `start/theme.json`
- Screens with a map are dark blue. Screens without are purple with palm silhouettes
