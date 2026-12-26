import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  // Small and tight, so that it does not look like something to press.
  "inline-flex h-5.5 w-fit shrink-0 items-center justify-center gap-1 border border-transparent px-1.5 align-middle font-heading text-[15px] leading-none font-medium tracking-[0.03em] whitespace-nowrap uppercase focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground [a]:underline-offset-3 [a]:hover:underline [&>svg]:pointer-events-none [&>svg]:size-3.5 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-(--badge-color,var(--box)) text-(--badge-ink,var(--box-foreground))",
        secondary: "bg-film text-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        outline: "border-(--badge-color,var(--film-edge)) text-foreground",
        ghost: "px-0 text-foreground",
        link: "px-0 text-primary underline underline-offset-3",
      },
      tone: {
        default: "",
        pink: "[--badge-color:var(--pink)] [--badge-ink:var(--ink)]",
        violet: "[--badge-color:var(--violet)] [--badge-ink:var(--ink)]",
        yellow: "[--badge-color:var(--yellow)] [--badge-ink:var(--ink)]",
        green: "[--badge-color:var(--green)] [--badge-ink:var(--ink)]",
        blue: "[--badge-color:var(--blue)] [--badge-ink:var(--ink)]",
        aqua: "[--badge-color:var(--aqua)] [--badge-ink:var(--ink)]",
      },
    },
    defaultVariants: { variant: "default", tone: "default" },
  }
)

/** A word or a number about the thing next to it. It cannot be pressed. */
function Badge({
  className,
  variant = "default",
  tone = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & {
  /** The names of shadcn. `default` is a dark box. */
  variant?: VariantProps<typeof badgeVariants>["variant"]
  /** One of the main colours, for `default` and `outline`. */
  tone?: VariantProps<typeof badgeVariants>["tone"]
}) {
  return useRender({
    defaultTagName: "span",
    render,
    props: {
      ...props,
      "data-slot": "badge",
      "data-variant": variant,
      "data-tone": tone,
      className: cn(badgeVariants({ variant, tone }), className),
    } as Record<string, unknown>,
  })
}

export { Badge, badgeVariants }
