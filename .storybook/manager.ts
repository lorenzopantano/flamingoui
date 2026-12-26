import { addons } from "storybook/manager-api"
import { create } from "storybook/theming"

import brand from "../brand.json"

addons.setConfig({
  theme: create({ base: "dark", brandTitle: brand.name }),
})
