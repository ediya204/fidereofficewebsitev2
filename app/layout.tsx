import type { ReactNode } from "react"
import type { Metadata } from "next"
import Script from "next/script"
import { companyLegalName, siteName, siteUrl } from "@/lib/seo"
import "@/styles/globals.css"

const googleTagId = "G-DXNG1F7QFP"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${companyLegalName} | Hong Kong Trust Services & Wealth Governance`,
    template: `%s | ${siteName}`,
  },
  description:
    "FIDERE TRUST LIMITED is a Hong Kong-based trust services provider supporting families, entrepreneurs and corporate clients with trust administration, cross-border asset coordination and long-term wealth governance.",
  applicationName: siteName,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  category: "Trust and asset management services",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/icon.svg",
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${googleTagId}`}
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${googleTagId}');
            `,
          }}
        />
      </body>
    </html>
  )
}
