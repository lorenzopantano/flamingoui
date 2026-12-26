import { alertDialog } from "./alert-dialog.ts"
import { alert } from "./alert.ts"
import { badge } from "./badge.ts"
import { button } from "./button.ts"
import { card } from "./card.ts"
import { dialog } from "./dialog.ts"
import { dot } from "./dot.ts"
import { field } from "./field.ts"
import { holdButton } from "./hold-button.ts"
import { input } from "./input.ts"
import { label } from "./label.ts"
import { list } from "./list.ts"
import { objective } from "./objective.ts"
import { progress } from "./progress.ts"
import { settingRow } from "./setting-row.ts"
import { switchDocs } from "./switch.ts"
import { tabs } from "./tabs.ts"
import { tooltip } from "./tooltip.ts"
import type { PartDocs } from "./types.ts"

/** Every part, in the order of the website, Storybook and the registry. */
export const docs: Record<string, PartDocs> = {
  button,
  "hold-button": holdButton,
  tabs,
  switch: switchDocs,
  input,
  label,
  field,
  "setting-row": settingRow,
  list,
  dialog,
  "alert-dialog": alertDialog,
  tooltip,
  card,
  alert,
  dot,
  badge,
  progress,
  objective,
}
