import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { SolutionsContent } from "@/components/solutions/solutions-content"
import { buildCanonicalPageMetadata } from "@/lib/seo"

export const metadata = buildCanonicalPageMetadata("services")

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <SolutionsContent />
      <Footer />
    </main>
  )
}
