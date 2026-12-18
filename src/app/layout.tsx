import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { profile } from "@/lib/portfolio"
import "./globals.css"

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] })
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"
const title = `${profile.name} · ${profile.roles[0]}`
const description =
  "Machine learning engineer and NYU MS Computer Science student. Experience, projects, publications and certifications in deep learning, computer vision and NLP."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { type: "website", title, description, siteName: profile.name },
  twitter: { card: "summary_large_image", title, description },
}

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${mono.variable} bg-[#050506] antialiased`}>
      <body>{children}</body>
    </html>
  )
}
