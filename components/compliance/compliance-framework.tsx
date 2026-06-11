import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { corePath } from "@/lib/paths"

const framework = [
  {
    title: "Client due diligence",
    body: "We collect and review client identification, corporate records, beneficial ownership information and authority documents.",
  },
  {
    title: "Source of funds and source of wealth",
    body: "We assess the origin of funds and the broader source of wealth where required, supported by bank statements, contracts, transaction records or other documentation.",
  },
  {
    title: "Sanctions and screening",
    body: "Clients, related parties and counterparties may be screened against applicable sanctions, politically exposed person and adverse media databases.",
  },
  {
    title: "Transaction purpose review",
    body: "We review the commercial or personal purpose of material transactions and may request supporting documents before execution.",
  },
  {
    title: "Ongoing monitoring",
    body: "Client relationships and transactions may be reviewed periodically based on risk profile, transaction activity and regulatory expectations.",
  },
  {
    title: "Record keeping",
    body: "We maintain records of client instructions, approvals, transaction documents and compliance reviews in accordance with applicable requirements.",
  },
]

export function ComplianceFramework({ locale }: { locale?: string }) {
  const kycPath = locale ? `/${locale}/compliance-kyc` : "/en/compliance-kyc"

  return (
    <>
      {/* Hero */}
      <section className="bg-navy">
        <div className="container-page py-20 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-soft">Compliance</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.1] font-semibold text-white md:text-[52px]">
            Compliance-led by design
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/70">
            Trust administration requires more than documentation. It requires a disciplined process for onboarding,
            verification, monitoring and record keeping.
          </p>
        </div>
      </section>

      {/* Framework */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">Our compliance framework</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-navy md:text-[40px] md:leading-[1.15]">
              Six controls applied to every relationship
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {framework.map((item, index) => (
              <div key={item.title} className="bg-white p-8">
                <Reveal delay={(index % 3) * 80}>
                  <p className="text-sm font-semibold tracking-[0.14em] text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-body">{item.body}</p>
                </Reveal>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
            Client acceptance and transactions are subject to KYC, KYB, sanctions screening, source-of-funds review,
            risk assessment and ongoing monitoring. Detailed policies are set out in our{" "}
            <Link href={kycPath} className="font-medium text-navy underline underline-offset-4 hover:text-gold">
              Compliance &amp; KYC documentation
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line bg-paper py-20">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="max-w-2xl text-3xl font-semibold text-navy md:text-[36px] md:leading-[1.15]">
              Working with our compliance team
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-body">
              Documents are exchanged through controlled channels agreed during onboarding. Our team will confirm the
              requirements applicable to your structure.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
            <Link href={corePath("contact", locale)} className="btn-primary">
              Submit documents securely
            </Link>
            <a href="mailto:info@fideretrust.com?subject=Compliance%20enquiry" className="btn-outline">
              Contact compliance team
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
