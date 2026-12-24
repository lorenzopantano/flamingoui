import * as React from "react"
import { PlayIcon, RotateCcwIcon, Trash2Icon, XIcon } from "lucide-react"

import menuArt from "@/assets/menu-art.svg"
import { Button } from "@/components/ui/button"
import { HoldButton } from "@/components/ui/hold-button"
import {
  SettingDescription,
  SettingList,
  SettingMenu,
  SettingSelect,
  SettingSwitch,
} from "@/components/ui/setting-row"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const TEN = Array.from({ length: 11 }, (_, i) => String(i))

function Key({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="grid h-6 min-w-6 place-items-center border border-film-edge bg-film px-1.5 font-heading text-sm font-bold">
      {children}
    </kbd>
  )
}

export function PauseMenu() {
  const [note, setNote] = React.useState("Paused on the coast road, 21:40")
  const [tab, setTab] = React.useState("game")
  // A new key puts the settings back to their first values.
  const [resets, setResets] = React.useState(0)

  return (
    <section
      aria-label="Pause menu example"
      className="relative isolate overflow-hidden bg-linear-to-tr from-menu-from to-menu-to p-5 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-menu-shade"
        style={{
          mask: `url("${menuArt}") right bottom / auto min(90%, 26rem) no-repeat`,
        }}
      />
      <Tabs
        key={resets}
        value={tab}
        onValueChange={setTab}
        className="min-h-108"
      >
        <TabsList aria-label="Pause menu">
          <TabsTrigger value="game">Game</TabsTrigger>
          <TabsTrigger value="display">Display</TabsTrigger>
          <TabsTrigger value="audio">Audio</TabsTrigger>
          <TabsTrigger value="controls">Controls</TabsTrigger>
        </TabsList>

        <TabsContent value="game" className="flex flex-col items-start gap-6">
          <div className="w-full bg-[linear-gradient(90deg,var(--primary),transparent)] bg-size-[100%_1px] bg-bottom bg-no-repeat pb-3">
            <h2 className="font-heading text-4xl font-bold uppercase">
              Sunset run
            </h2>
            <p role="status">{note}</p>
          </div>
          <Button
            size="lg"
            icon={<PlayIcon />}
            onClick={() => setNote("Back on the road")}
          >
            Resume
          </Button>
          <div className="flex flex-wrap gap-4">
            <Button
              variant="secondary"
              onClick={() => setNote("Game saved, just now")}
            >
              Save game
            </Button>
            <Button
              variant="secondary"
              onClick={() => setNote("Last save loaded")}
            >
              Load game
            </Button>
          </div>
          <HoldButton
            variant="destructive"
            icon={<Trash2Icon />}
            onConfirm={() => setNote("Progress erased. A fresh start")}
          >
            Hold to erase progress
          </HoldButton>
        </TabsContent>

        <TabsContent value="display">
          <SettingMenu>
            <SettingList>
              <SettingSelect
                label="Quality"
                description="How detailed the world looks. Lower it if the picture stutters."
                options={["Low", "Medium", "High", "Ultra"]}
                defaultValue="High"
              />
              <SettingSelect
                label="Colour vision"
                description="Changes the colours of pins, routes and warnings, so that they are easier to tell apart."
                options={["Standard", "Red-green", "Blue-yellow"]}
              />
              <SettingSwitch
                label="Motion blur"
                description="Blurs the edges of the picture at high speed. Turn it off if fast scenes make you feel unwell."
              />
              <SettingSwitch
                label="Subtitles"
                description="Shows what people say, with the name of the speaker, at the bottom of the screen."
                defaultChecked
              />
              <SettingSwitch
                label="Ray tracing (not supported)"
                description="Realistic reflections and shadows. This device cannot show them."
                disabled
              />
            </SettingList>
            <SettingDescription className="min-h-36" />
          </SettingMenu>
        </TabsContent>

        <TabsContent value="audio">
          <SettingMenu>
            <SettingList>
              <SettingSelect
                label="Music"
                description="How loud the music is, in the car and in menus. 0 is silent."
                options={TEN}
                defaultValue="8"
              />
              <SettingSelect
                label="Effects"
                description="How loud engines, weather and footsteps are. 0 is silent."
                options={TEN}
                defaultValue="7"
              />
              <SettingSelect
                label="Output"
                description="Where the sound comes from. Choose Headphones to hear more clearly what is behind you."
                options={["Speakers", "Headphones", "TV"]}
              />
              <SettingSwitch
                label="Radio in menus"
                description="Keeps the radio playing while the game is paused."
                defaultChecked
              />
            </SettingList>
            <SettingDescription className="min-h-36" />
          </SettingMenu>
        </TabsContent>

        <TabsContent value="controls">
          <SettingMenu>
            <SettingList>
              <SettingSelect
                label="Steering"
                description="How fast the car reacts. Relaxed is easier on long roads, Sharp is better in the city."
                options={["Relaxed", "Normal", "Sharp"]}
                defaultValue="Normal"
              />
              <SettingSwitch
                label="Vibration"
                description="Shakes the controller on rough roads and in crashes."
                defaultChecked
              />
              <SettingSwitch
                label="Invert camera"
                description="Push up to look down, and down to look up."
              />
            </SettingList>
            <SettingDescription className="min-h-36" />
          </SettingMenu>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-x-6 gap-y-2 max-sm:hidden">
          <span className="flex items-center gap-2">
            <Key>Tab</Key> Enter the menu
          </span>
          <span className="flex items-center gap-2">
            <Key>↑</Key>
            <Key>↓</Key> Move
          </span>
          <span className="flex items-center gap-2">
            <Key>←</Key>
            <Key>→</Key> Change
          </span>
        </div>
        <div className="-mr-2 ml-auto flex">
          <Button
            variant="accent"
            fill="disc"
            icon={<RotateCcwIcon />}
            disabled={tab === "game"}
            onClick={() => setResets(resets + 1)}
          >
            Reset
          </Button>
          <Button
            variant="accent"
            fill="disc"
            icon={<XIcon />}
            disabled={tab === "game"}
            onClick={() => setTab("game")}
          >
            Back
          </Button>
        </div>
      </div>
    </section>
  )
}
