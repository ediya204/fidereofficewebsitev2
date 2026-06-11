import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { AccountCoordination } from "@/components/home/account-coordination"
import { ComplianceBanner } from "@/components/home/compliance-banner"
import { HomeCta } from "@/components/home/home-cta"
import { HomeHero } from "@/components/home/home-hero"
import { OperatingFramework } from "@/components/home/operating-framework"
import { SolutionsOverview } from "@/components/home/solutions-overview"
import { TrustIndicators } from "@/components/home/trust-indicators"
import { WhoWeServe } from "@/components/home/who-we-serve"
import { WhyFidere } from "@/components/home/why-fidere"
import { buildCanonicalPageMetadata, buildOrganizationJsonLd } from "@/lib/seo"

export const metadata = buildCanonicalPageMetadata("home")

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildOrganizationJsonLd("en")).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <HomeHero />
      <TrustIndicators />
      <WhoWeServe />
      <SolutionsOverview />
      <AccountCoordination />
      <OperatingFramework />
      <WhyFidere />
      <ComplianceBanner />
      <HomeCta />
      <Footer />
    </main>
  )
}
