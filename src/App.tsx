import * as React from "react"
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LocateFixedIcon,
  MapPinIcon,
  PlusIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { HoldButton } from "@/components/ui/hold-button"
import {
  SettingDescription,
  SettingList,
  SettingMenu,
  SettingSelect,
  SettingSwitch,
} from "@/components/ui/setting-row"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PauseMenu } from "@/site/pause-menu"
import brand from "../brand.json"

const VARIANTS = [
  ["primary", "The main action"],
  ["accent", "Stands out without pink"],
  ["secondary", "Everything else"],
  ["outline", "As in shadcn"],
  ["ghost", "As in shadcn"],
  ["link", "As in shadcn"],
  ["destructive", "Deleting"],
] as const

function Section(props: {
  title: string
  about: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading text-3xl font-bold uppercase">
          {props.title}
        </h2>
        {props.about && (
          <p className="max-w-[60ch] text-muted-foreground">{props.about}</p>
        )}
      </div>
      {props.children}
    </section>
  )
}

function Example(props: { note: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      {props.children}
      <span className="text-sm text-muted-foreground">{props.note}</span>
    </div>
  )
}

const FAQ = [
  [
    "Is this from GTA?",
    "No. This is an independent project, inspired by the menus of open-world games. It is not affiliated with, endorsed by or sponsored by any game, studio or publisher.",
  ],
  ["Is it free?", "Yes, free and open source."],
  [
    "Does it work with my shadcn project?",
    "Yes. Variant and size names are the same, so existing buttons, tabs and switches keep working. Install the theme too, to get the colours and fonts.",
  ],
]

export function App() {
  const { theme, setTheme } = useTheme()
  const [log, setLog] = React.useState("Nothing deleted yet")
  const dark =
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches)

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-14 px-4 py-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-5xl font-bold uppercase">
            {brand.name}
          </h1>
          <p className="text-lg">{brand.tagline}</p>
          <p className="text-muted-foreground">{brand.description}</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setTheme(dark ? "light" : "dark")}
        >
          {dark ? "Light" : "Dark"}
        </Button>
      </header>

      <PauseMenu />

      <Section
        title="Tabs"
        about="Slanted for menus, a pink line for screens with a map."
      >
        <Tabs defaultValue="Trip">
          <TabsList aria-label="Slanted example">
            {["Trip", "Look", "Alerts"].map((tab) => (
              <TabsTrigger key={tab} value={tab}>
                {tab}
              </TabsTrigger>
            ))}
            <TabsTrigger value="off" disabled>
              Off
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <Tabs defaultValue="Food">
          <TabsList variant="line" aria-label="Line example">
            {["Sights", "Food", "Stays"].map((tab) => (
              <TabsTrigger key={tab} value={tab}>
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </Section>

      <Section
        title="Switch and setting rows"
        about="A row turns solid while you are on it. Up and Down move, Left and Right change."
      >
        <div className="flex flex-wrap items-center gap-6">
          <Switch aria-label="Off example" />
          <Switch aria-label="On example" defaultChecked />
          <Switch aria-label="Small example" size="sm" defaultChecked />
          <Switch aria-label="Disabled example" disabled />
        </div>
        <SettingList>
          <SettingSelect
            label="Map icons"
            options={["Standard", "Large", "Hidden"]}
          />
          <SettingSwitch label="Traffic" defaultChecked />
        </SettingList>
      </Section>

      <Section
        title="Description panel"
        about="Explains the row you are on, beside the list or below it on a small screen."
      >
        <SettingMenu>
          <SettingList>
            <SettingSelect
              label="Route"
              options={["Fastest", "Scenic"]}
              description={
                <>
                  <b>Fastest</b> takes the highway. <b>Scenic</b> follows the
                  coast where it can.
                </>
              }
            />
            <SettingSwitch
              label="Avoid tolls"
              description="Leaves out roads and bridges you have to pay for."
            />
            <SettingSwitch label="No description" />
            <SettingSwitch
              label="Off example"
              description="Not available."
              disabled
            />
          </SettingList>
          <SettingDescription className="min-h-32" />
        </SettingMenu>
      </Section>

      <Section
        title="Buttons"
        about="Straight means press me. Slanted is kept for what is selected."
      >
        <div className="flex flex-wrap gap-x-6 gap-y-7">
          {VARIANTS.map(([variant, note]) => (
            <Example key={variant} note={note}>
              <Button variant={variant}>{variant}</Button>
            </Example>
          ))}
          <Example note="Off">
            <Button disabled>Primary</Button>
          </Example>
        </div>
      </Section>

      <Section
        title="Icon block"
        about="Any button can carry an icon. The fill setting decides how much of it is pink."
      >
        <div className="flex flex-wrap gap-x-6 gap-y-7">
          <Example note='fill="icon"'>
            <Button icon={<ArrowRightIcon />} fill="icon">
              Start route
            </Button>
          </Example>
          <Example note='fill="full"'>
            <Button icon={<ArrowRightIcon />} fill="full">
              Start route
            </Button>
          </Example>
          <Example note='fill="none"'>
            <Button icon={<ArrowRightIcon />} fill="none">
              Start route
            </Button>
          </Example>
          <Example note="destructive">
            <Button variant="destructive" icon={<Trash2Icon />}>
              Delete
            </Button>
          </Example>
        </div>
      </Section>

      <Section title="Sizes" about="Same size names as shadcn.">
        <div className="flex flex-wrap items-center gap-4">
          {(["xs", "sm", "default", "lg"] as const).map((size) => (
            <Button key={size} size={size} icon={<MapPinIcon />}>
              {size}
            </Button>
          ))}
          <Button>
            <PlusIcon data-icon="inline-start" /> Add stop
          </Button>
          <Button size="icon" aria-label="Add stop">
            <PlusIcon />
          </Button>
        </div>
      </Section>

      <Section
        title="Icon buttons"
        about="Round and white, like the prompts of a controller. Put any icon or letter inside."
      >
        <div className="flex flex-wrap items-center gap-4">
          <Button
            variant="accent"
            size="icon-lg"
            shape="round"
            aria-label="Previous"
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="accent"
            size="icon"
            shape="round"
            aria-label="Confirm"
          >
            <CheckIcon />
          </Button>
          <Button variant="accent" size="icon" shape="round" aria-label="Close">
            <XIcon />
          </Button>
          <Button
            variant="accent"
            size="icon-sm"
            shape="round"
            aria-label="Find me"
          >
            <LocateFixedIcon />
          </Button>
          <Button
            variant="accent"
            size="icon-xs"
            shape="round"
            aria-label="Add"
          >
            <PlusIcon />
          </Button>
          <Button
            variant="accent"
            size="icon"
            shape="round"
            aria-label="Off example"
            disabled
          >
            <PlusIcon />
          </Button>
          <Button variant="accent" size="icon" aria-label="Next">
            <ChevronRightIcon />
          </Button>
          <Button size="icon" shape="round" aria-label="Add in pink">
            <PlusIcon />
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button variant="accent" fill="disc" icon={<LocateFixedIcon />}>
            Find me
          </Button>
          <Button variant="accent" fill="disc" icon={<MapPinIcon />} disabled>
            Add marker
          </Button>
          <Button variant="accent" fill="disc" icon={<CheckIcon />}>
            Set destination
          </Button>
          <Button variant="accent" fill="disc" icon="B">
            Exit
          </Button>
          <Button variant="accent" fill="disc" size="sm" icon={<XIcon />}>
            Small
          </Button>
          <Button fill="disc" icon={<CheckIcon />}>
            In pink
          </Button>
        </div>
      </Section>

      <Section
        title="Hold button"
        about="For actions that cannot be undone. Hold until the ring is full, or press once and press again."
      >
        <div className="flex flex-wrap items-center gap-8">
          <HoldButton onConfirm={() => setLog("Trip saved")}>
            Hold to save
          </HoldButton>
          <HoldButton
            variant="destructive"
            icon={<Trash2Icon />}
            onConfirm={() => setLog("Trip deleted")}
          >
            Hold to delete
          </HoldButton>
          <HoldButton disabled onConfirm={() => setLog("Should not happen")}>
            Off
          </HoldButton>
        </div>
        <p id="log">{log}</p>
      </Section>

      <Section title="Questions" about="">
        <dl className="flex max-w-[65ch] flex-col gap-5">
          {FAQ.map(([question, answer]) => (
            <div key={question}>
              <dt className="font-heading text-xl font-bold uppercase">
                {question}
              </dt>
              <dd className="text-muted-foreground">{answer}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </main>
  )
}

export default App
