# Theming

All colours are CSS variables, so you can change them in one place.

## Change a colour

The theme writes its variables into your main CSS file: `:root` for light, `.dark` for dark. Change them there.

```css
:root {
  --primary: #0f6b72;
  --primary-hover: #0b545a;
}

.dark {
  --primary: #5fd4cf;
  --primary-hover: #86e2de;
}
```

Keep text readable: the contrast between a colour and the text on it should be at least 4.5.

## Dark mode

Dark is on when an element around the components has the class `dark`, usually `html`.

```tsx
document.documentElement.classList.toggle("dark")
```

To follow the system and remember a choice, use the [dark mode guide of shadcn](https://ui.shadcn.com/docs/dark-mode).

## Colours

The names of shadcn are kept. These are added:

| Name                                                                          | Used for                                                                                |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `primary-hover`, `destructive-hover`                                          | Buttons under the pointer                                                               |
| `selected`, `selected-foreground`, `selected-fade`                            | The active tab and the selected row, which fades to the right                           |
| `film`, `film-edge`, `film-hover`                                             | See-through surfaces and thin lines                                                     |
| `box`, `box-foreground`                                                       | The dark part of a button with an icon block                                            |
| `bright`, `bright-foreground`, `bright-hover`, `bright-line`                  | The white `accent` button                                                               |
| `aqua`, `aqua-foreground`, `aqua-hover`                                       | Light blue, for where you are going: routes, the ring around a chosen pin, calm notices |
| `aqua-ink`                                                                    | The same colour for text and thin lines. Darker in light mode, to stay readable         |
| `tip`, `tip-fade`, `tip-foreground`                                           | The tooltip                                                                             |
| `alarm`, `alarm-foreground`                                                   | The red banner                                                                          |
| `pink`, `violet`, `yellow`, `green`, `blue`                                   | The main colours, one for each kind of thing: the line and icon of a card, the dot      |
| `sunset-blue`, `sunset-violet`, `sunset-pink`, `sunset-coral`, `sunset-amber` | A sunset from top to bottom, for gradients and large blocks of colour                   |
| `ink`                                                                         | Icons on a main colour                                                                  |
| `positive`, `negative`                                                        | Values: a gain or a risk                                                                |
| `panel`, `panel-fade`, `panel-line`                                           | The card                                                                                |
| `title`                                                                       | Titles in a card                                                                        |
| `switch-on`, `switch-off`, `switch-line`                                      | The switch                                                                              |
| `menu-from`, `menu-middle`, `menu-to`, `menu-shade`                           | The background of a menu screen                                                         |

In Tailwind, use them like any other colour: `bg-selected` or `border-film-edge`.

The `accent` colour of shadcn is a quiet surface under the pointer. It is not the colour of the `accent` button, which is `bright`.

## Fonts

Headings, tabs and buttons use Barlow Condensed. Everything else uses Outfit. Both are free, under the SIL Open Font License. Change them with `--font-heading` and `--font-sans`.
