import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { WealthGovernanceContent } from "@/components/wealth/wealth-governance-content"
import { generatePageMetadata } from "@/lib/seo"

export function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return generatePageMetadata("wealthManagement", params)
}

export default async function WealthManagementPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <WealthGovernanceContent locale={locale} />
      <Footer />
    </main>
  )
}
