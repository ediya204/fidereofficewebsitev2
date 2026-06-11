import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { corePath } from "@/lib/paths"

export function ComplianceBanner({ locale }: { locale?: string }) {
  return (
    <section className="bg-navy py-20 lg:py-24">
      <div className="container-page">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-soft">Compliance</p>
              <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-white md:text-[40px] md:leading-[1.15]">
                Compliance is not a final step. It is built into the operating model.
              </h2>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/70">
                Client acceptance and transactions are subject to KYC, KYB, sanctions screening, source-of-funds
                review, risk assessment and ongoing monitoring.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link href={corePath("compliance", locale)} className="btn-light">
                Our compliance framework
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
