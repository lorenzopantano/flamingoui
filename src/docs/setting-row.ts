import type { PartDocs } from "./types.ts"

export const settingRow: PartDocs = {
  title: "Setting Row",
  summary:
    "Rows of settings, moved through with the arrow keys, with a panel that explains the selected one.",
  use: [
    "For a screen of settings that change at once.",
    "`SettingSelect` for a few values that are easy to step through.",
  ],
  avoid: [
    "For long lists of values, or text. Use a select or an input.",
    "For a single switch in a form.",
  ],
  examples: [
    {
      name: "default",
      title: "Default",
      note: "A row turns solid while you are on it.",
    },
    {
      name: "description",
      title: "Description panel",
      note: "Explains the row you are on, beside the list or below it on a small screen. Give the panel a minimum height, so that what is below does not jump.",
    },
    {
      name: "keep-selected",
      title: "Always a selected row",
      note: "`keepSelected` keeps the last row solid after you leave, as in a game menu.",
    },
    { name: "disabled", title: "Disabled rows" },
  ],
  keyboard: [
    {
      keys: ["↑", "↓"],
      does: "Moves between rows, and starts again at the end",
    },
    { keys: ["←", "→"], does: "Changes the value of a `SettingSelect`" },
    { keys: ["Home"], does: "First value of a `SettingSelect`" },
    { keys: ["End"], does: "Last value of a `SettingSelect`" },
    { keys: ["Space"], does: "Changes a `SettingSwitch`" },
    { keys: ["Enter"], does: "Changes a `SettingSwitch`" },
  ],
  attributes: [
    {
      on: "setting-row",
      name: "data-current",
      meaning:
        "Present on the selected row, with `keepSelected` or in a `SettingMenu`",
    },
    {
      on: "setting-description-title",
      name: "data-slot",
      meaning: "The title in the panel",
    },
    {
      on: "setting-description-text",
      name: "data-slot",
      meaning: "The text in the panel",
    },
  ],
  behaviours: [
    "The arrow keys skip disabled rows, so the panel never shows their description.",
    "Screen readers get the description with the control. The panel itself does not interrupt.",
    "`previousLabel` and `nextLabel` are the names of the arrows, for translation.",
  ],
}
