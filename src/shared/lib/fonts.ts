import localFont from "next/font/local"

export const inter = localFont({
  src: [
    {
      path: "../../../public/fonts/inter/Inter-VariableFont_opsz,wght.ttf",
      style: "normal",
    },
    {
      path: "../../../public/fonts/inter/Inter-Italic-VariableFont_opsz,wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-inter",
  display: "swap",
  preload: true,
})

export const notoSerif = localFont({
  src: [
    {
      path: "../../../public/fonts/noto-serif/NotoSerif-VariableFont_wdth,wght.ttf",
      style: "normal",
    },
    {
      path: "../../../public/fonts/noto-serif/NotoSerif-Italic-VariableFont_wdth,wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-noto-serif",
  display: "swap",
  preload: true,
})

export const sourceCodePro = localFont({
  src: [
    {
      path: "../../../public/fonts/source-code-pro/SourceCodePro-VariableFont_wght.ttf",
      style: "normal",
    },
    {
      path: "../../../public/fonts/source-code-pro/SourceCodePro-Italic-VariableFont_wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-source-code-pro",
  display: "swap",
  preload: true,
})

export const interStatic = localFont({
  src: [
    {
      path: "../../../public/fonts/inter/static/Inter_18pt-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/inter/static/Inter_18pt-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/inter/static/Inter_18pt-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../public/fonts/inter/static/Inter_18pt-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter-static",
  display: "swap",
})

export const notoSerifStatic = localFont({
  src: [
    {
      path: "../../../public/fonts/noto-serif/static/NotoSerif-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/noto-serif/static/NotoSerif-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/noto-serif/static/NotoSerif-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../public/fonts/noto-serif/static/NotoSerif-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-noto-serif-static",
  display: "swap",
})

export const sourceCodeProStatic = localFont({
  src: [
    {
      path: "../../../public/fonts/source-code-pro/static/SourceCodePro-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/source-code-pro/static/SourceCodePro-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/source-code-pro/static/SourceCodePro-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../public/fonts/source-code-pro/static/SourceCodePro-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-source-code-pro-static",
  display: "swap",
})
