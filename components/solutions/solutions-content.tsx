import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { corePath } from "@/lib/paths"

const modules = [
  {
    title: "Trust & Fiduciary Administration",
    body: "We support the establishment and administration of trust-related arrangements, including client records, trustee resolutions, instruction workflows, reporting packs and ongoing documentation.",
    applications: [
      "Family trust administration",
      "Asset holding structures",
      "Trustee and nominee arrangements",
      "Client instruction processing",
      "Record keeping and reporting",
    ],
  },
  {
    title: "Family Wealth Governance",
    body: "We assist families in creating clear governance procedures for asset holding, family instructions, succession planning and coordination with professional advisers.",
    applications: [
      "Succession planning support",
      "Family office administration",
      "Multi-generation wealth governance",
      "Coordination with legal and tax advisers",
      "Distribution and approval workflows",
    ],
  },
  {
    title: "Corporate Trust & Escrow Support",
    body: "For corporate clients and transaction counterparties, FIDERE can support controlled account arrangements, escrow-style processes and documentation-led payment workflows, subject to compliance approval.",
    applications: [
      "Transaction escrow support",
      "Controlled payment arrangements",
      "Corporate asset holding",
      "Settlement documentation",
      "Counterparty instruction management",
    ],
  },
  {
    title: "Cross-border Account Coordination",
    body: "We help clients coordinate approved accounts and payment arrangements across relevant jurisdictions, working with banks, custodians, payment institutions and professional advisers where appropriate.",
    applications: [
      "Hong Kong account coordination",
      "Singapore account coordination",
      "Cross-border treasury administration",
      "Payment instruction support",
      "Account documentation management",
    ],
  },
  {
    title: "Wealth Administration Support",
    body: "We support clients in organising account records, investment documentation, reporting materials and adviser communications. FIDERE does not provide investment, legal or tax advice unless separately authorised and documented.",
    applications: [
      "Portfolio record consolidation",
      "Adviser coordination",
      "Subscription and redemption documentation",
      "Cash movement records",
      "Periodic reporting packs",
    ],
  },
  {
    title: "Compliance & Documentation",
    body: "Every client relationship is subject to onboarding, risk assessment, KYC/KYB, source-of-funds review and ongoing monitoring. Our process is designed to protect clients, counterparties and the integrity of the trust arrangement.",
    applications: [
      "KYC / KYB collection",
      "Source of funds and source of wealth documentation",
      "Sanctions and adverse media screening",
      "Transaction purpose review",
      "Ongoing monitoring",
    ],
  },
]

const relatedPages = [
  { label: "Personal & Family Trust", path: "/personal-trust" },
  { label: "Corporate Clients", path: "/corporate-clients" },
  { label: "Family Office", path: "/family-office" },
  { label: "Offshore Accounts", path: "/offshore-accounts" },
  { label: "Global Invoice Payment", path: "/global-invoice-payment" },
  { label: "Trust Account", path: "/trust-account" },
]

export function SolutionsContent({ locale }: { locale?: string }) {
  const detailPrefix = `/${locale ?? "en"}`

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-paper">
        <div className="container-page py-20 lg:py-28">
          <p className="eyebrow">Solutions</p>
          <h1 className="mt-5 max-w-4xl text-4xl leading-[1.1] font-semibold text-navy md:text-[52px]">
            Solutions for trust administration and cross-border asset coordination
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-body">
            Our solutions are designed for clients who require a structured, documented and compliance-led approach to
            holding, administering and transferring assets across jurisdictions.
          </p>
        </div>
      </section>

      {/* Modules */}
      <section className="bg-white">
        <div className="container-page divide-y divide-line">
          {modules.map((module, index) => (
            <Reveal key={module.title}>
              <article className="grid gap-8 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
                <div className="lg:col-span-1">
                  <p className="text-sm font-semibold tracking-[0.14em] text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <h2 className="text-2xl font-semibold text-navy md:text-3xl">{module.title}</h2>
                  <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-body">{module.body}</p>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Where this applies
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {module.applications.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-body">
                        <span aria-hidden="true" className="mt-[9px] h-1 w-3 shrink-0 bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Related pages */}
      <section className="border-t border-line bg-paper py-16 lg:py-20">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">In more detail</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {relatedPages.map((page) => (
              <Link
                key={page.path}
                href={`${detailPrefix}${page.path}`}
                className="inline-flex items-center rounded-md border border-line bg-white px-4 py-2.5 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-gold"
              >
                {page.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20 lg:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 className="max-w-2xl text-3xl font-semibold text-white md:text-[36px] md:leading-[1.15]">
              Discuss a structured, documented approach to your requirements
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/70">
              All engagements are subject to onboarding, compliance review and approval.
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
