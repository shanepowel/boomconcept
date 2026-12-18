import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/85",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border bg-background/60 text-foreground [a]:hover:border-magenta/40 [a]:hover:bg-accent",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
        magenta:
          "border-magenta/20 bg-magenta-tint text-magenta-dark in-data-[surface=night]:border-magenta-soft/35 in-data-[surface=night]:bg-magenta/20 in-data-[surface=night]:text-magenta-soft in-data-[surface=stage]:border-magenta-soft/35 in-data-[surface=stage]:bg-magenta/20 in-data-[surface=stage]:text-magenta-soft",
        violet:
          "border-violet/20 bg-violet-tint text-violet in-data-[surface=night]:border-violet-soft/35 in-data-[surface=night]:bg-violet/25 in-data-[surface=night]:text-violet-soft in-data-[surface=stage]:border-violet-soft/35 in-data-[surface=stage]:bg-violet/25 in-data-[surface=stage]:text-violet-soft",
        cyan:
          "border-cyan-brand/25 bg-cyan-tint text-ink in-data-[surface=night]:border-cyan-soft/35 in-data-[surface=night]:bg-cyan-brand/20 in-data-[surface=night]:text-cyan-soft in-data-[surface=stage]:border-cyan-soft/35 in-data-[surface=stage]:bg-cyan-brand/20 in-data-[surface=stage]:text-cyan-soft",
        mono:
          "rounded-md border-border bg-muted px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-muted-foreground",
        pill:
          "border-border bg-card px-3 py-1 text-[13px] font-semibold text-foreground shadow-[0_1px_0_rgba(0,0,0,0.03)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
