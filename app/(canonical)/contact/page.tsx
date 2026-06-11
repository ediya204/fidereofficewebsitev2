import { ContactForm } from "@/components/contact-form"
import { ContactHero } from "@/components/contact-hero"
import { ContactInfo } from "@/components/contact-info"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { buildCanonicalPageMetadata } from "@/lib/seo"

export const metadata = buildCanonicalPageMetadata("contact")

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <ContactHero />
      <div className="container-page grid grid-cols-1 gap-14 py-16 lg:grid-cols-[1fr_360px] lg:py-24">
        <ContactForm />
        <ContactInfo />
      </div>
      <Footer />
    </main>
  )
}
