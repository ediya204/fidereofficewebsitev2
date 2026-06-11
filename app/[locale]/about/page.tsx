import { AboutContent } from "@/components/about/about-content"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { generatePageMetadata } from "@/lib/seo"

export function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return generatePageMetadata("about", params)
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <AboutContent locale={locale} />
      <Footer />
    </main>
  )
}
