import { ComplianceFramework } from "@/components/compliance/compliance-framework"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { buildCanonicalPageMetadata } from "@/lib/seo"

export const metadata = buildCanonicalPageMetadata("compliance")

export default function CompliancePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <ComplianceFramework />
      <Footer />
    </main>
  )
}
