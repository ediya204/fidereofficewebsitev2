import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { buildCanonicalPageMetadata } from "@/lib/seo"

export const metadata = buildCanonicalPageMetadata("login")

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col bg-paper">
      <Header />
      <section className="flex flex-1 items-center py-20">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow">Client Portal</p>
            <h1 className="mt-5 text-4xl leading-[1.1] font-semibold text-navy md:text-[48px]">Client portal</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-body">
              Access to the FIDERE client portal is available only to approved clients and authorised representatives.
            </p>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              If you require access, please contact your FIDERE relationship contact or email{" "}
              <a
                href="mailto:info@fideretrust.com"
                className="font-medium text-navy underline underline-offset-4 hover:text-gold"
              >
                info@fideretrust.com
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-lg border border-line bg-white p-8 stripe-shadow md:p-10">
              <h2 className="text-xl font-semibold text-navy">Sign in</h2>
              <p className="mt-3 text-sm leading-relaxed text-body">
                Portal credentials are issued during onboarding. Access is monitored and subject to our terms of use
                and applicable compliance requirements.
              </p>
              <a
                href="mailto:info@fideretrust.com?subject=Client%20portal%20access"
                className="btn-primary mt-7 w-full"
              >
                Sign in
              </a>
              <div className="mt-6 border-t border-line pt-5">
                <p className="text-[13px] leading-relaxed text-muted-foreground">
                  Not yet a client?{" "}
                  <Link href="/contact" className="font-medium text-navy underline underline-offset-4 hover:text-gold">
                    Start a confidential discussion
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
