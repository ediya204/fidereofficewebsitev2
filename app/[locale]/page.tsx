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
import { generatePageMetadata } from "@/lib/seo"

export function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return generatePageMetadata("home", params)
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <HomeHero locale={locale} />
      <TrustIndicators />
      <WhoWeServe />
      <SolutionsOverview locale={locale} />
      <AccountCoordination />
      <OperatingFramework />
      <WhyFidere />
      <ComplianceBanner locale={locale} />
      <HomeCta locale={locale} />
      <Footer />
    </main>
  )
}
