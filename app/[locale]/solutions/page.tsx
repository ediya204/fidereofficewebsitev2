import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { SolutionsContent } from "@/components/solutions/solutions-content"
import { generatePageMetadata } from "@/lib/seo"

export function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return generatePageMetadata("solutions", params)
}

export default async function SolutionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <SolutionsContent locale={locale} />
      <Footer />
    </main>
  )
}
