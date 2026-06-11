import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { WealthGovernanceContent } from "@/components/wealth/wealth-governance-content"
import { buildCanonicalPageMetadata } from "@/lib/seo"

export const metadata = buildCanonicalPageMetadata("assetManagement")

export default function AssetManagementPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <WealthGovernanceContent />
      <Footer />
    </main>
  )
}
