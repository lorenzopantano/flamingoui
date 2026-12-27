import * as React from "react"
import {
  AnchorIcon,
  ArrowRightIcon,
  MapPinIcon,
  NavigationIcon,
  RotateCcwIcon,
  Trash2Icon,
  TriangleAlertIcon,
  TrophyIcon,
  XIcon,
} from "lucide-react"
import { Link, useLoaderData } from "react-router"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardIcon,
  CardStat,
  CardStats,
  CardTitle,
} from "@/components/ui/card"
import { Dot } from "@/components/ui/dot"
import { HoldButton } from "@/components/ui/hold-button"
import {
  SettingList,
  SettingSelect,
  SettingSwitch,
} from "@/components/ui/setting-row"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { installCommands } from "@/site/content.server"
import { Install } from "@/site/install"
import { pageMeta } from "@/site/meta"
import { partPath } from "@/site/pages"
import { focusRing } from "@/site/title-line"
import brand from "../../brand.json"
import flamingo from "./art/flamingo.svg"

const LEAD =
  "Free React components for shadcn. Copy the code and make it your own."

export const loader = async () => ({ commands: await installCommands("theme") })

const ABOUT = `Free, open source React components in the style of an open-world game's pause menu: slanted tabs, setting rows, hold buttons and cards. Built on shadcn and Tailwind CSS.`

export const meta = () => [
  ...pageMeta(null, ABOUT, "/"),
  {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebSite", name: brand.name, url: `${brand.url}/` },
        {
          "@type": "SoftwareSourceCode",
          name: brand.name,
          description: ABOUT,
          url: `${brand.url}/`,
          image: `${brand.url}/share.png`,
          codeRepository: brand.repository,
          programmingLanguage: "TypeScript",
          runtimePlatform: "React",
          license: "https://opensource.org/license/mit",
          isAccessibleForFree: true,
        },
      ],
    },
  },
]

/** A block of colour with one part in it, large enough to play with. */
function Tile(props: {
  part: string
  title: string
  /** Bright blocks have dark text, dark blocks have light text. */
  bright?: boolean
  className: string
  children: React.ReactNode
}) {
  return (
    <section
      className={cn(
        "tile",
        props.bright
          ? "text-(--sunset-ink) [--foreground:var(--sunset-ink)]!"
          : "dark text-white [--foreground:white]!",
        props.className
      )}
    >
      <h2 className="font-heading text-3xl leading-none font-medium uppercase">
        <Link
          to={partPath(props.part)}
          className={cn(
            "group inline-flex min-h-11 items-center gap-3",
            focusRing
          )}
        >
          {props.title}
          <ArrowRightIcon
            aria-hidden="true"
            className="size-7 transition-transform group-hover:translate-x-2 motion-reduce:transition-none"
          />
        </Link>
      </h2>
      <div className="tile-part">{props.children}</div>
    </section>
  )
}

function SettingTile() {
  return (
    <Tile
      bright
      part="setting-row"
      title="Setting row"
      className="bg-sunset-pink [--grow:1.7] [--zoom:1.15]"
    >
      <Card className="dark w-full text-foreground">
        <CardContent className="p-4 sm:p-5">
          <SettingList keepSelected>
            <SettingSelect
              label="Map icons"
              options={["Standard", "Large", "Hidden"]}
            />
            <SettingSelect label="Route" options={["Scenic", "Fastest"]} />
            <SettingSwitch label="Traffic" defaultChecked />
            <SettingSwitch label="Avoid tolls" />
          </SettingList>
        </CardContent>
      </Card>
    </Tile>
  )
}

function CardTile() {
  return (
    <Tile
      bright
      part="card"
      title="Card"
      className="bg-[#2bc0c9] [--grow:1.25] [--zoom:1.15]"
    >
      <div className="pile dark text-foreground">
        <Card variant="pink">
          <CardHeader>
            <CardIcon>
              <AnchorIcon />
            </CardIcon>
            <CardTitle>Meet at the pier</CardTitle>
            <CardDescription>Before the last ferry leaves.</CardDescription>
          </CardHeader>
          <CardFooter>
            <span>Tonight</span>
            <span>1.2 km</span>
          </CardFooter>
        </Card>
        <Card variant="yellow">
          <CardHeader>
            <CardIcon>
              <TrophyIcon />
            </CardIcon>
            <CardTitle>Coast rally</CardTitle>
            <CardDescription>Two laps along the beach road.</CardDescription>
          </CardHeader>
          <CardStats>
            <CardStat label="Difficulty" tone="negative">
              High
            </CardStat>
            <CardStat label="Prize" tone="positive">
              2,400
            </CardStat>
          </CardStats>
        </Card>
      </div>
    </Tile>
  )
}

function HoldTile() {
  const [gone, setGone] = React.useState(false)
  return (
    <Tile
      part="hold-button"
      title="Hold button"
      className="bg-sunset-blue [--zoom:1.8]"
    >
      <HoldButton
        variant={gone ? "default" : "destructive"}
        icon={gone ? <RotateCcwIcon /> : <Trash2Icon />}
        onConfirm={() => setGone(!gone)}
      >
        {gone ? "Restore" : "Delete"}
      </HoldButton>
    </Tile>
  )
}

/** The switch turns the whole block from day to night. */
function SwitchTile() {
  const [day, setDay] = React.useState(true)
  return (
    <Tile
      bright={day}
      part="switch"
      title="Switch"
      className={cn(
        "transition-colors duration-500 motion-reduce:transition-none",
        day ? "bg-[#ff8a3d]" : "bg-[#3a1450]"
      )}
    >
      <Switch
        aria-label="Daylight"
        checked={day}
        onCheckedChange={setDay}
        className="tile-switch"
      />
    </Tile>
  )
}

function TabsTile() {
  return (
    <Tile
      part="tabs"
      title="Tabs"
      className="bg-[#7b3fb0] [--grow:1.7] [--zoom:1.5]"
    >
      <Tabs defaultValue="day" className="w-full gap-5">
        <TabsList aria-label="Time of day">
          <TabsTrigger value="day">Day</TabsTrigger>
          <TabsTrigger value="dusk">Dusk</TabsTrigger>
          <TabsTrigger value="night">Night</TabsTrigger>
        </TabsList>
        <TabsContent value="day">
          Beaches are open and the roads are quiet.
        </TabsContent>
        <TabsContent value="dusk">
          Best light for photos. Traffic builds up.
        </TabsContent>
        <TabsContent value="night">
          Clubs open, bridges close at two.
        </TabsContent>
      </Tabs>
    </Tile>
  )
}

function ButtonTile() {
  return (
    <Tile
      part="button"
      title="Button"
      className="bg-(--sunset-ink) [--grow:1.25] [--zoom:1.35]"
    >
      <div className="flex flex-col items-start gap-4">
        <Button icon={<ArrowRightIcon />}>Start the trip</Button>
        <Button variant="secondary">
          <MapPinIcon />
          Add a pin
        </Button>
        <Button variant="accent" fill="disc" icon={<XIcon />}>
          Close
        </Button>
      </div>
    </Tile>
  )
}

function AlertTile() {
  return (
    <Tile
      bright
      part="alert"
      title="Alert"
      className="bg-[#fb84d0] [--grow:1.4] [--zoom:1.4]"
    >
      <div className="dark flex w-full flex-col gap-4 text-foreground">
        <Alert variant="notice">
          <NavigationIcon />
          <AlertTitle>New route</AlertTitle>
          <AlertDescription>The coast road is open again.</AlertDescription>
        </Alert>
        <Alert variant="destructive" className="bg-destructive">
          <TriangleAlertIcon />
          <AlertTitle>Bridge closed</AlertTitle>
          <AlertDescription>
            Take the ferry, or go round by the north.
          </AlertDescription>
        </Alert>
      </div>
    </Tile>
  )
}

const DOTS = [
  ["Messages", "3 new", "default"],
  ["Friends nearby", "Ana, Leo", "aqua"],
  ["Road closed", "Harbour", "destructive"],
] as const

function DotTile() {
  return (
    <Tile bright part="dot" title="Dot" className="bg-[#ffd366] [--zoom:1.3]">
      <Card className="dark w-full bg-(--sunset-ink) text-foreground">
        <CardContent className="py-3">
          <ul className="divide-y divide-film-edge">
            {DOTS.map(([name, value, dot]) => (
              <li key={name} className="flex min-h-12 items-center gap-3">
                <Dot variant={dot} />
                {name}
                <span className="ml-auto text-muted-foreground">{value}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </Tile>
  )
}

export default function Home() {
  const { commands } = useLoaderData<typeof loader>()
  return (
    <main
      id="content"
      tabIndex={-1}
      className="relative isolate -mt-[65px] overflow-clip outline-none"
    >
      <div className="hero">
        <div aria-hidden="true" className="hero-art">
          <span className="palm-1" />
          <span className="palm-2" />
          <span className="palm-3" />
          <img src={flamingo} alt="" className="flamingo" />
        </div>
        <div className="relative flex flex-col items-start gap-8 px-4 sm:px-8">
          <p className="max-w-[24ch] font-heading text-4xl leading-[1.05] font-medium text-title sm:max-w-[30ch] sm:text-5xl xl:text-6xl">
            {LEAD}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link to="/docs/installation" />}
            >
              Get started
            </Button>
            <Button
              size="lg"
              variant="secondary"
              nativeButton={false}
              render={<Link to={partPath("button")} />}
            >
              Browse components
            </Button>
          </div>
        </div>
        <h1
          translate="no"
          className="hero-name font-heading font-medium text-title"
        >
          <span>{brand.name}</span>
        </h1>
      </div>
      <div className="wall">
        <div className="wall-row">
          <SettingTile />
          <CardTile />
          <HoldTile />
        </div>
        <div className="wall-row">
          <SwitchTile />
          <TabsTile />
          <ButtonTile />
        </div>
        <div className="wall-row">
          <AlertTile />
          <DotTile />
        </div>
      </div>
      <section
        aria-labelledby="install"
        className="px-4 py-20 sm:px-8 sm:py-28"
      >
        <h2
          id="install"
          className="font-heading text-6xl leading-[0.9] font-medium text-title sm:text-8xl"
        >
          Add it to your project
        </h2>
        <p className="mt-5 max-w-[52ch] text-xl">
          Game menu components for React, built on shadcn, Base UI and Tailwind
          CSS. Start with the theme, then add the components you need, one at a
          time.
        </p>
        <div className="mt-10 bg-background/92 p-4 sm:p-8">
          <Install commands={commands} />
        </div>
      </section>
    </main>
  )
}
