import type { ReactNode } from "react"
import { Analytics } from "@vercel/analytics/next"
import { Inter, Noto_Sans_Arabic } from "next/font/google"
import { CookieConsentBanner } from "@/components/cookie-consent-banner"
import { LanguageProvider } from "@/contexts/language-context"
import { buildOrganizationJsonLd } from "@/lib/seo"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
})

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["300", "400", "500", "600", "700"],
})

// Generate static params for all locales
export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "cn" }, { locale: "tc" }, { locale: "ar" }]
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const htmlLang = locale === "cn" ? "zh-CN" : locale === "tc" ? "zh-Hant" : locale === "ar" ? "ar" : "en"
  const direction = locale === "ar" ? "rtl" : "ltr"

  return (
    <LanguageProvider>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(htmlLang)};document.documentElement.dir=${JSON.stringify(direction)};`,
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildOrganizationJsonLd(locale)).replace(/</g, "\\u003c"),
        }}
      />
      <div className={`${inter.variable} ${notoSansArabic.variable} font-sans antialiased`}>
        {children}
        <CookieConsentBanner />
      </div>
      <Analytics />
    </LanguageProvider>
  )
}
