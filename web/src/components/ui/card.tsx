import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const cardVariants = cva(
  "group/card flex flex-col gap-(--card-spacing) overflow-hidden py-(--card-spacing) text-sm text-card-foreground [--card-spacing:--spacing(5)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3.5)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-2xl *:[img:last-child]:rounded-b-2xl",
  {
    variants: {
      variant: {
        default:
          "rounded-2xl bg-card ring-1 ring-border shadow-[0_1px_2px_rgba(17,17,17,0.04)] in-data-[surface=night]:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
        elevated:
          "rounded-2xl bg-card ring-1 ring-border shadow-[0_16px_38px_-24px_rgba(17,17,17,0.2)] transition-[translate,box-shadow,border-color] duration-300 motion-safe:hover:-translate-y-1 hover:ring-magenta/45 in-data-[surface=night]:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_22px_50px_-28px_rgba(0,0,0,0.75)]",
        glass:
          "rounded-2xl bg-white/[0.045] text-white ring-1 ring-white/12 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_24px_60px_-28px_rgba(0,0,0,0.7)]",
        sleeve:
          "rounded-2xl rounded-br-[clamp(2rem,5vw,3.75rem)] bg-card ring-1 ring-border shadow-[0_14px_36px_-24px_rgba(17,17,17,0.16)]",
        metric:
          "rounded-2xl border-t-2 border-t-magenta bg-card ring-1 ring-border in-data-[surface=night]:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

function Card({
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof cardVariants> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-variant={variant}
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1.5 rounded-t-2xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className,
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-display text-lg leading-snug font-bold tracking-tight text-card-foreground group-data-[size=sm]/card:text-base",
        className,
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-2xl border-t border-border bg-muted/40 p-(--card-spacing)",
        className,
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  cardVariants,
}
