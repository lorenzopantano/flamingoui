import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button relative isolate inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center overflow-hidden rounded-none border-0 font-heading font-medium tracking-[0.03em] whitespace-nowrap uppercase transition-[background-color,color,scale] duration-150 select-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-foreground active:not-aria-[haspopup]:scale-97 disabled:pointer-events-none disabled:opacity-40 aria-invalid:outline-3 aria-invalid:outline-offset-3 aria-invalid:outline-destructive motion-reduce:transition-none data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "",
        primary: "",
        /** White. Straight, so it does not read as a selected tab. */
        accent:
          "[--button-hover:var(--bright-hover)] [--button-key:var(--bright)] [--button-on-key:var(--bright-foreground)]",
        secondary: "",
        outline: "",
        ghost: "",
        link: "",
        destructive:
          "[--button-hover:var(--destructive-hover)] [--button-key:var(--destructive)] [--button-on-key:var(--destructive-foreground)]",
      },
      size: {
        default:
          "h-12 gap-2.5 px-6 text-[22px] leading-none [--button-block:3rem] [&_svg:not([class*='size-'])]:size-5.5",
        xs: "h-7 gap-1.5 px-2.5 text-sm leading-none [--button-block:1.75rem] [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-9 gap-2 px-4 text-[17px] leading-none [--button-block:2.25rem] [&_svg:not([class*='size-'])]:size-4",
        lg: "h-14 gap-3 px-8 text-[26px] leading-none [--button-block:3.5rem] [&_svg:not([class*='size-'])]:size-6",
        icon: "size-12 [&_svg:not([class*='size-'])]:size-5.5",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-9 [&_svg:not([class*='size-'])]:size-4",
        "icon-lg": "size-14 [&_svg:not([class*='size-'])]:size-6",
      },
      /** How much of a button with an icon block is coloured. */
      fill: {
        icon: "bg-box text-box-foreground before:absolute before:inset-0 before:-z-10 before:translate-x-[calc(100%-var(--button-block))] before:bg-(--button-key) before:transition-transform before:duration-200 before:ease-out hover:text-(--button-on-key) hover:before:translate-x-0 motion-reduce:before:transition-none",
        full: "bg-(--button-key) text-(--button-on-key) hover:bg-(--button-hover)",
        none: "bg-film text-foreground hover:bg-film-hover hover:text-title aria-expanded:bg-film-hover aria-expanded:text-title",
        disc: "bg-transparent px-2 text-foreground",
      },
      shape: {
        square: "",
        /** For the icon sizes. */
        round: "rounded-full",
      },
    },
    compoundVariants: [
      {
        variant: ["default", "primary", "accent", "destructive"],
        fill: undefined,
        class:
          "bg-(--button-key) text-(--button-on-key) hover:bg-(--button-hover)",
      },
      {
        variant: "accent",
        fill: undefined,
        class: "shadow-[inset_0_0_0_1px_var(--bright-line)]",
      },
      {
        variant: "accent",
        fill: "full",
        class: "shadow-[inset_0_0_0_1px_var(--bright-line)]",
      },
      {
        variant: "secondary",
        fill: undefined,
        class:
          "bg-film text-foreground hover:bg-film-hover hover:text-title aria-expanded:bg-film-hover aria-expanded:text-title",
      },
      {
        variant: "outline",
        fill: undefined,
        class:
          "text-foreground shadow-[inset_0_0_0_1px_var(--film-edge)] hover:bg-film aria-expanded:bg-film",
      },
      {
        variant: "ghost",
        fill: undefined,
        class: "text-foreground hover:bg-film aria-expanded:bg-film",
      },
      {
        variant: "link",
        fill: undefined,
        class: "text-primary underline-offset-4 hover:underline",
      },
    ],
    defaultVariants: { variant: "default", size: "default" },
  }
)

type ButtonProps = ButtonPrimitive.Props &
  Omit<VariantProps<typeof buttonVariants>, keyof ButtonOptions> &
  ButtonOptions

type ButtonOptions = {
  /** `default` is the same as `primary`. */
  variant?: VariantProps<typeof buttonVariants>["variant"]
  /** The `icon` sizes are for buttons with only an icon. */
  size?: VariantProps<typeof buttonVariants>["size"]
  /** `round` is for the icon sizes. */
  shape?: VariantProps<typeof buttonVariants>["shape"]
  /** Shows this icon at the end of the button, in a square block. */
  icon?: React.ReactNode
  /**
   * With `icon`: colour only the block, the whole button, or nothing.
   * `plain` has no block: the button keeps the one colour of its variant.
   * `disc` drops the box: a label and a round icon, like a controller prompt.
   * Defaults to `none` for the quiet variants and `icon` for the others.
   */
  fill?: "icon" | "full" | "none" | "plain" | "disc"
}

const QUIET = ["secondary", "outline", "ghost", "link"]

function Button({
  className,
  variant = "default",
  size = "default",
  shape,
  icon,
  fill,
  children,
  ...props
}: ButtonProps) {
  const blockFill = icon
    ? (fill ?? (QUIET.includes(variant ?? "default") ? "none" : "icon"))
    : undefined
  const hasBlock = icon && blockFill !== "disc" && blockFill !== "plain"

  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-fill={blockFill}
      className={(state) =>
        cn(
          buttonVariants({
            variant,
            size,
            shape,
            // Plain looks the same as a button without an icon.
            fill: blockFill === "plain" ? undefined : blockFill,
          }),
          hasBlock && "pr-0",
          typeof className === "function" ? className(state) : className
        )
      }
      {...props}
    >
      {children}
      {icon && (
        <span
          aria-hidden="true"
          data-slot="button-icon"
          className={cn(
            "grid shrink-0 place-items-center",
            blockFill === "disc"
              ? "size-[calc(var(--button-block)*0.66)] rounded-full bg-(--button-key) text-(--button-on-key) transition-shadow duration-150 group-hover/button:ring-4 group-hover/button:ring-film-edge motion-reduce:transition-none [&_svg]:stroke-3 [&_svg:not([class*='size-'])]:size-[calc(var(--button-block)*0.4)]"
              : hasBlock && "ml-auto h-full w-(--button-block)",
            blockFill === "disc" &&
              variant === "accent" &&
              "shadow-[inset_0_0_0_1px_var(--bright-line)]",
            blockFill === "icon" && "text-(--button-on-key)",
            blockFill === "full" && "bg-black/12",
            blockFill === "none" && "bg-film"
          )}
        >
          <span
            className={cn(
              "grid place-items-center",
              blockFill !== "disc" &&
                "transition-transform duration-150 group-active/button:translate-x-1 motion-reduce:transition-none"
            )}
          >
            {icon}
          </span>
        </span>
      )}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants, type ButtonProps }
