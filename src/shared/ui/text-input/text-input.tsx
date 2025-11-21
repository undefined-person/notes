import React from "react"
import { cn } from "@/shared/lib/utils"

export interface TextInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string
  hint?: string
  error?: string | boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  onRightIconClick?: () => void
}

const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  ({ className, label, hint, error, leftIcon, rightIcon, onRightIconClick, disabled, ...props }, ref) => {
    const isError = Boolean(error)
    const hintText = isError && typeof error === "string" ? error : hint
    const showHint = Boolean(hintText)

    const baseInputStyles =
      "w-full rounded-md border bg-white px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-0 transition-all disabled:pointer-events-none disabled:opacity-50"

    const inputStyles = cn(
      baseInputStyles,
      leftIcon && "pl-10",
      rightIcon && "pr-10",
      isError ? "border-red-500 focus:border-red-600" : "border-neutral-300 focus:border-neutral-600",
      disabled && "bg-neutral-50 border-neutral-200",
      className
    )

    const labelStyles = cn(
      "block text-sm font-medium mb-1.5",
      disabled && "text-neutral-400",
      !disabled && "text-neutral-900"
    )

    const hintStyles = cn(
      "flex items-center gap-1.5 mt-1.5 text-sm",
      isError ? "text-red-500" : "text-neutral-500",
      disabled && "text-neutral-400"
    )

    return (
      <div className="w-full">
        {label && <label className={labelStyles}>{label}</label>}
        <div className="relative">
          {leftIcon && (
            <div
              className={cn("absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none", disabled && "opacity-50")}
            >
              {leftIcon}
            </div>
          )}
          <input ref={ref} className={inputStyles} disabled={disabled} {...props} />
          {rightIcon && (
            <div
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2",
                onRightIconClick && !disabled && "cursor-pointer",
                disabled && "opacity-50"
              )}
              onClick={onRightIconClick && !disabled ? onRightIconClick : undefined}
              onKeyDown={(e) => {
                if (onRightIconClick && !disabled && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault()
                  onRightIconClick()
                }
              }}
              tabIndex={onRightIconClick && !disabled ? 0 : -1}
            >
              {rightIcon}
            </div>
          )}
        </div>
        {showHint && (
          <div className={hintStyles}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-shrink-0"
            >
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <text x="8" y="11" textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">
                i
              </text>
            </svg>
            <span>{hintText}</span>
          </div>
        )}
      </div>
    )
  }
)

TextInput.displayName = "TextInput"

export { TextInput }
