import React, { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { cn } from "@/shared/lib/utils"
import { Button } from "../button"

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  icon?: React.ReactNode
  message: string
  cancelLabel?: string
  actionLabel: string
  onAction: () => void
  variant?: "default" | "destructive"
  className?: string
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  icon,
  message,
  cancelLabel = "Cancel",
  actionLabel,
  onAction,
  variant = "default",
  className,
}) => {
  const modalRef = useRef<HTMLDivElement>(null)
  const previousActiveElement = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!isOpen) return

    previousActiveElement.current = document.activeElement as HTMLElement

    const timer = setTimeout(() => {
      modalRef.current?.focus()
    }, 0)

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    document.addEventListener("keydown", handleEscape)
    document.body.style.overflow = "hidden"

    return () => {
      clearTimeout(timer)
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = ""
      previousActiveElement.current?.focus()
    }
  }, [isOpen, onClose])

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const handleAction = () => {
    onAction()
  }

  if (!isOpen) return null

  const actionButtonVariant = "primary"

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
      aria-describedby="modal-message"
    >
      <div className="fixed inset-0 bg-black/50" />
      <div
        ref={modalRef}
        tabIndex={-1}
        className={cn(
          "relative w-full max-w-md md:max-w-2xl mx-auto rounded-lg bg-white shadow-lg",
          "opacity-100 scale-100 transition-all duration-200",
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex gap-3 px-6 py-6">
          {icon && (
            <div className={"flex-shrink-0 bg-neutral-100 h-10 w-10 flex justify-center items-center rounded-lg"}>
              {icon}
            </div>
          )}
          <div className="flex flex-col gap-2">
            <h2 id="modal-title" className="text-lg font-semibold text-neutral-900">
              {title}
            </h2>
            <p id="modal-message" className="text-sm text-neutral-600 leading-relaxed">
              {message}
            </p>
          </div>
        </div>
        <div className="border-t border-neutral-200" />
        <div className="flex items-center justify-end gap-3 px-6 py-4">
          <Button variant="secondary" onClick={onClose} className="min-w-[80px]">
            {cancelLabel}
          </Button>
          <Button
            variant={actionButtonVariant}
            onClick={handleAction}
            className={cn(
              "min-w-[120px] border-0",
              variant === "destructive"
                ? "!bg-red-500 !text-white hover:!bg-red-600"
                : "!bg-blue-500 !text-white hover:!bg-blue-700"
            )}
          >
            {actionLabel}
          </Button>
        </div>
      </div>
    </div>
  )

  if (typeof window !== "undefined") {
    return createPortal(modalContent, document.body)
  }

  return modalContent
}
