import React from "react"
import { cn } from "@/shared/lib/utils"

export type FontFamily = "sans" | "serif" | "mono"
export type FontWeight = "regular" | "medium" | "semibold" | "bold"
export type TypographyPreset = 1 | 2 | 3 | 4 | 5 | 6

const typographyConfig = {
  sans: {
    fontFamily: "Inter",
    presets: {
      1: { fontSize: "24px", lineHeight: "120%", letterSpacing: "-0.5px", fontWeight: "bold" },
      2: { fontSize: "20px", lineHeight: "120%", letterSpacing: "-0.5px", fontWeight: "bold" },
      3: { fontSize: "16px", lineHeight: "120%", letterSpacing: "-0.3px", fontWeight: "semibold" },
      4: { fontSize: "14px", lineHeight: "120%", letterSpacing: "-0.2px", fontWeight: "medium" },
      5: { fontSize: "14px", lineHeight: "120%", letterSpacing: "-0.2px", fontWeight: "regular" },
      6: { fontSize: "12px", lineHeight: "120%", letterSpacing: "-0.2px", fontWeight: "regular" },
    },
  },
  serif: {
    fontFamily: "Noto Serif",
    presets: {
      1: { fontSize: "24px", lineHeight: "120%", letterSpacing: "-0.5px", fontWeight: "bold" },
      2: { fontSize: "20px", lineHeight: "120%", letterSpacing: "-0.5px", fontWeight: "bold" },
      3: { fontSize: "16px", lineHeight: "120%", letterSpacing: "-0.3px", fontWeight: "semibold" },
      4: { fontSize: "14px", lineHeight: "120%", letterSpacing: "-0.2px", fontWeight: "medium" },
      5: { fontSize: "14px", lineHeight: "120%", letterSpacing: "-0.2px", fontWeight: "regular" },
      6: { fontSize: "12px", lineHeight: "120%", letterSpacing: "-0.2px", fontWeight: "regular" },
    },
  },
  mono: {
    fontFamily: "Source Code Pro",
    presets: {
      1: { fontSize: "24px", lineHeight: "120%", letterSpacing: "-0.5px", fontWeight: "bold" },
      2: { fontSize: "20px", lineHeight: "120%", letterSpacing: "-0.5px", fontWeight: "bold" },
      3: { fontSize: "16px", lineHeight: "120%", letterSpacing: "-0.3px", fontWeight: "semibold" },
      4: { fontSize: "14px", lineHeight: "120%", letterSpacing: "-0.2px", fontWeight: "medium" },
      5: { fontSize: "14px", lineHeight: "120%", letterSpacing: "-0.2px", fontWeight: "regular" },
      6: { fontSize: "12px", lineHeight: "120%", letterSpacing: "-0.2px", fontWeight: "regular" },
    },
  },
}

const fontWeightMap = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
}

const fontFamilyClassMap = {
  sans: "font-sans",
  serif: "font-serif",
  mono: "font-mono",
}

export interface TypographyProps {
  children: React.ReactNode
  preset: TypographyPreset
  fontFamily?: FontFamily
  className?: string
  as?: React.ElementType
  color?: string
  align?: "left" | "center" | "right" | "justify"
  weight?: FontWeight
  size?: string
  lineHeight?: string
  letterSpacing?: string
  style?: React.CSSProperties
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  preset,
  fontFamily = "sans",
  className,
  as = "p",
  color,
  align,
  weight,
  size,
  lineHeight,
  letterSpacing,
  style,
  ...props
}) => {
  const config = typographyConfig[fontFamily]
  const presetConfig = config.presets[preset]

  const finalWeight = weight || presetConfig.fontWeight
  const finalSize = size || presetConfig.fontSize
  const finalLineHeight = lineHeight || presetConfig.lineHeight
  const finalLetterSpacing = letterSpacing || presetConfig.letterSpacing

  const Component = as as React.ElementType

  const typographyStyles: React.CSSProperties = {
    fontSize: finalSize,
    lineHeight: finalLineHeight,
    letterSpacing: finalLetterSpacing,
    fontWeight: fontWeightMap[finalWeight as FontWeight],
    color: color,
    textAlign: align,
    ...style,
  }

  return (
    <Component className={cn(fontFamilyClassMap[fontFamily], className)} style={typographyStyles} {...props}>
      {children}
    </Component>
  )
}

export default Typography
