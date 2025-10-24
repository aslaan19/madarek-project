import type React from "react"
import type { Metadata } from "next"
import { Amiri, Scheherazade_New } from "next/font/google"
import "./globals.css"

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-amiri",
})

const scheherazade = Scheherazade_New({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-scheherazade",
})

export const metadata: Metadata = {
  title: "مدارك - نظام تتبع القراءة",
  description: "نظام لتسجيل ومتابعة ساعات القراءة اليومية",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${scheherazade.variable} ${amiri.variable} font-sans`}>{children}</body>
    </html>
  )
}
