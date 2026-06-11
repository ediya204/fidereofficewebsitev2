import { AboutContent } from "@/components/about/about-content"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { buildCanonicalPageMetadata } from "@/lib/seo"

export const metadata = buildCanonicalPageMetadata("about")

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <AboutContent />
      <Footer />
    </main>
  )
}
