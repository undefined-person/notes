import type { Metadata } from "next"
import "./globals.css"
import { Providers } from "./providers"
import { inter } from "@/shared/lib/fonts"

export const metadata: Metadata = {
  title: "Notes App",
  description: "A note-taking app",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
