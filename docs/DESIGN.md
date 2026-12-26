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
| `film`, `film-edge`, `film-hover` | See-through layer, its hairline, and the layer under the pointer: other tabs, `secondary`, key hints |
| `box` | Dark box behind a button with an icon block |
| `bright`, `bright-foreground`, `bright-hover`, `bright-line` | White `accent`. The line is only visible in light mode |
| `aqua`, `aqua-foreground`, `aqua-hover`, `aqua-ink` | Light blue: routes, the ring of the chosen pin, calm notices. As text or a thin line always `aqua-ink` |
| `alarm`, `alarm-foreground` | The red banner: softer than `destructive` |
| `pink`, `violet`, `yellow`, `green`, `blue` | With `aqua`, the main colours: one for each kind of thing. The same in light and dark. As a surface or a line with a dark outline, never as text in light mode |
| `sunset-blue`, `sunset-violet`, `sunset-pink`, `sunset-coral`, `sunset-amber` | A sunset from top to bottom, for gradients and large blocks of colour. The same in light and dark. Never as text |
| `ink` | Icons on a main colour |
| `positive`, `negative` | Values: a gain or a risk |
| `panel`, `panel-fade`, `panel-line` | The card: its surface, how see-through it gets at the right, and the outline of its coloured line |
| `title` | Titles in a card, a little stronger than text |
| `switch-on`, `switch-off`, `switch-line` | Pale pink or grey track, and the dark outline of the switch |
| `menu-from`, `menu-middle`, `menu-to`, `menu-shade` | Background of menu screens and its palms |

shadcn's `--accent` is a quiet hover surface. It is not the `accent` button, which uses `bright`.

**Dark is the main version**, closest to the inspiration. Light is our own invention: selected is white in dark mode and near-black in light mode.

## Type
- Headings, tabs and buttons: Barlow Condensed, 500, capitals. No other weight is installed
- Everything else: Outfit, 400. Only the objective is 500, because it has no surface behind it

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
- **Tabs**: `default` is slanted, for menus. The outer ends of the row are straight, in line with what is below. `line` is a pink underline, for screens with a map
- **Setting rows**: a hairline that fades out to the right. The row you are on turns solid. `keepSelected` always shows one, for game-like menus
- **List**: the same rows without a value, for links, buttons or one choice, with an icon and a detail. The page you are on, or the choice, is solid. Both use `row-line` and `row-solid` from `src/index.css`
- **Description panel**: capitals title, a thin pink line that fades to the right, then text about the selected setting. Beside the list, or below it on small screens. Give it a minimum height, so that what is below does not jump
- **Switch**: a pill. The knob is white with a dark outline and fills the height; on is a pale pink track, off is grey
- **Input**: a see-through film with a line below it. It turns solid while you are in it, like a setting row, with the same fade to the right. A wrong value has a red line (`negative`) all around
- **Field**: the label above the control, help and error below it in smaller text. The title of a group is in capitals with a thin pink line, like the description panel
- **Dialog** and **alert dialog**: a window on the two darker colours of a menu screen, with a hairline around it, over a darkened page. Title in capitals with a thin pink line, actions at the bottom right. Something that cannot be undone gets a `HoldButton`. `variant="card"` has the panel of a card instead, and `tone` gives it the coloured line on top and an icon tile in the same colour
- **Tooltip**: a small strip with the see-through panel of a card and a hairline around it. No arrow
- **Alert**: flat, capitals. The border is black or white, whichever suits the variant, a little see-through, and can be left out. Red has a black one. Red for a warning, light blue (`aqua`) for calm news
- **Card**: a dark panel, a little see-through towards the right, with a line on top and an icon tile in exactly the same colour. The line has a thin dark outline, so it shows on any background. Optional strip above the title, facts with thin lines in between, and small capitals at the bottom
- **Badge**: small, square and in capitals, on a dark box. Smaller and tighter than any button, and it does not change under the pointer. `tone` is one of the main colours, for the kind of thing
- **Progress bar**: square, with a thin dark outline, in the colour of the text. The label is in capitals, and the value is in a dark box that stands on the right end of the bar. `mark` is a small white line with a dark outline, taller than the bar, for a second point with any meaning. It is not the end of the filled part. With `tone`, the rest is a shade of the same colour: dark in dark mode, and pale behind a deeper fill in light mode.
- **Objective**: one line of text without a surface, with a soft halo in the colour of the page. The goal is in one of the main colours, deeper in light mode. `background` adds a dark fade, for a busy picture. The same kind of task has the same colour here, on its card and in its dialog
- **Dot**: round, with a dark outline, in three sizes

## Still to build, how they should look
- **Turn panel**: dark box with two lines of text and a black arrow on a pink square
- **Pins**: small rounded squares with a point; the chosen one is a pink circle with an `aqua` ring. The other pin colours are in `start/theme.json`
- Screens with a map are dark blue. Screens without are purple with palm silhouettes
