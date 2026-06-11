import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { corePath } from "@/lib/paths"

const pillars = [
  {
    title: "Trust Administration",
    body: "We assist with the administration of trust arrangements, client instructions, records and reporting workflows.",
  },
  {
    title: "Family Wealth Governance",
    body: "We help families establish clear governance procedures, succession planning support and adviser coordination.",
  },
  {
    title: "Corporate Trust & Escrow Support",
    body: "Controlled account arrangements, escrow-style processes and documentation-led payment workflows, subject to compliance approval.",
  },
  {
    title: "Account Coordination",
    body: "We support clients with multi-jurisdiction account coordination and asset holding structures across major financial centres.",
  },
  {
    title: "Wealth Administration Support",
    body: "We support clients in organising account records, investment documentation, reporting materials and adviser communications.",
  },
  {
    title: "Compliance & Documentation",
    body: "Every client relationship is subject to onboarding, risk assessment, KYC/KYB, source-of-funds review and ongoing monitoring.",
  },
]

export function SolutionsOverview({ locale }: { locale?: string }) {
  return (
    <section className="border-y border-line bg-paper py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Solutions</p>
              <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-navy md:text-[40px] md:leading-[1.15]">
                Trust administration and cross-border asset coordination
              </h2>
            </div>
            <Link
              href={corePath("solutions", locale)}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold"
            >
              View all solutions
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-14">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={(index % 3) * 80}>
              <div className="border-t-2 border-navy pt-6">
                <h3 className="text-lg font-semibold text-navy">{pillar.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
