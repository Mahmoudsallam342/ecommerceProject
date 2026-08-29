import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-xs font-bold w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none transition-colors overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#70FFD2] text-[#2B2B2B]",
        secondary:
          "border-transparent bg-[#FFFC8C] text-[#2B2B2B]",
        destructive:
          "border-transparent bg-[#FF9137] text-white",
        outline:
          "border-[#e8e8e4] text-[#2B2B2B] bg-card",
        mint:
          "border-transparent bg-[#70FFD2] text-[#2B2B2B]",
        gold:
          "border-transparent bg-[#FFCC4D] text-[#2B2B2B]",
        orange:
          "border-transparent bg-[#FF9137] text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
