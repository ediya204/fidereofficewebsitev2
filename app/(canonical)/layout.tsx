import type { ReactNode } from "react"
import { Analytics } from "@vercel/analytics/next"
import { Inter } from "next/font/google"
import { CookieConsentBanner } from "@/components/cookie-consent-banner"
import { LanguageProvider } from "@/contexts/language-context"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
})

export default function CanonicalLayout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <div className={`${inter.variable} font-sans antialiased`}>
        {children}
        <CookieConsentBanner />
      </div>
      <Analytics />
    </LanguageProvider>
  )
}
