import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { corePath } from "@/lib/paths"

const supportAreas = [
  {
    title: "Asset holding structure administration",
    body: "Support for records, resolutions, instructions and reporting connected with approved holding structures.",
  },
  {
    title: "Adviser coordination",
    body: "Coordination with lawyers, tax advisers, investment advisers, banks and custodians where required.",
  },
  {
    title: "Liquidity and payment administration",
    body: "Documentation and execution support for approved client instructions, including family expenses, corporate payments and cross-border transfers.",
  },
  {
    title: "Reporting discipline",
    body: "Periodic reporting packs covering account records, transaction documents and administrative status.",
  },
  {
    title: "Succession and continuity",
    body: "Administrative support for long-term family governance and intergenerational planning.",
  },
]

export function WealthGovernanceContent({ locale }: { locale?: string }) {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-paper">
        <div className="container-page py-20 lg:py-28">
          <p className="eyebrow">Wealth Governance</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.1] font-semibold text-navy md:text-[52px]">
            Wealth governance and administration support
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-body">
            For families and entrepreneurs, wealth is often held across companies, accounts, jurisdictions and
            generations. FIDERE helps clients organise the administrative framework around those assets, so that
            ownership, control, reporting and decision-making remain clear.
          </p>
        </div>
      </section>

      {/* How we support clients */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">How we support clients</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-navy md:text-[40px] md:leading-[1.15]">
              An administrative framework around family and corporate assets
            </h2>
          </Reveal>
          <div className="mt-14 flex flex-col divide-y divide-line border-y border-line">
            {supportAreas.map((area, index) => (
              <Reveal key={area.title}>
                <div className="grid gap-4 py-10 lg:grid-cols-12 lg:gap-12">
                  <p className="text-sm font-semibold tracking-[0.14em] text-gold lg:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-xl font-semibold text-navy lg:col-span-4">{area.title}</h3>
                  <p className="max-w-xl text-[15px] leading-relaxed text-body lg:col-span-7">{area.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="border-t border-line bg-paper py-14">
        <div className="container-page">
          <p className="max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
            FIDERE does not provide investment advice, portfolio management, tax advice or legal advice unless
            separately authorised and documented. Any investment, banking, custody or payment service may be provided
            by appropriately regulated third-party institutions.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 className="max-w-2xl text-3xl font-semibold text-white md:text-[36px] md:leading-[1.15]">
              Discuss your family or corporate governance requirements
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/70">
              All enquiries are subject to conflict checks, client onboarding and compliance review.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link href={corePath("contact", locale)} className="btn-light">
              Start a confidential discussion
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
