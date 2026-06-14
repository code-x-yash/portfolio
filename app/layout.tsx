import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import CursorEffect from "@/components/cursor-effect"
import ParallaxBackground from "@/components/parallax-background"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Yash Kumar Rajora | Full Stack Developer",
  description: "Full Stack Developer with expertise in .NET, Blazor, and JavaScript",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={true}
          disableTransitionOnChange={false}
          storageKey="yash-portfolio-theme"
        >
          <CursorEffect />
          <ParallaxBackground />
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
