import React from "react"
import { cn } from "@/shared/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "border"
  size?: "sm" | "md" | "lg"
  children: React.ReactNode
  icon?: React.ReactNode
  disabled?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, icon, disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-500 disabled:pointer-events-none disabled:opacity-50"

    const variants = {
      primary: {
        default: "bg-blue-500 text-white hover:bg-blue-700",
        disabled: "bg-neutral-200 text-neutral-400",
      },
      secondary: {
        default: "bg-white text-neutral-600 border border-neutral-300 hover:bg-neutral-50",
        disabled: "bg-neutral-100 text-neutral-300 border border-neutral-200",
      },
      border: {
        default: "bg-white text-neutral-600 border border-neutral-300 hover:bg-neutral-50",
        disabled: "bg-white text-neutral-300 border border-neutral-200",
      },
    }

    const sizes = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    }

    const getVariantStyles = () => {
      if (disabled) return variants[variant].disabled
      return variants[variant].default
    }

    return (
      <button
        className={cn(baseStyles, getVariantStyles(), sizes[size], className)}
        ref={ref}
        disabled={disabled}
        {...props}
      >
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </button>
    )
  }
)

Button.displayName = "Button"

export { Button }
