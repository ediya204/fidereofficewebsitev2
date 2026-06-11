import Link from "next/link"
import { corePath } from "@/lib/paths"

/** Restrained line diagram of a trust structure, drawn as custom SVG. */
function TrustStructureDiagram() {
  return (
    <svg
      viewBox="0 0 520 440"
      role="img"
      aria-label="Diagram of a trust structure connecting a settlor, trust administration and coordinated accounts"
      className="h-auto w-full"
    >
      <defs>
        <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8" fill="none" stroke="#9ca3af" strokeWidth="1.2" />
        </marker>
      </defs>

      {/* Settlor / Client */}
      <rect x="170" y="16" width="180" height="58" rx="6" fill="#ffffff" stroke="#d1d5db" />
      <text x="260" y="40" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0b1f33">
        Client / Settlor
      </text>
      <text x="260" y="58" textAnchor="middle" fontSize="11" fill="#6b7280">
        Objectives and instructions
      </text>

      <line x1="260" y1="74" x2="260" y2="118" stroke="#9ca3af" strokeWidth="1.2" markerEnd="url(#arrow)" />

      {/* Trust administration */}
      <rect x="130" y="122" width="260" height="76" rx="6" fill="#0b1f33" />
      <text x="260" y="152" textAnchor="middle" fontSize="14" fontWeight="600" fill="#ffffff">
        FIDERE TRUST LIMITED
      </text>
      <text x="260" y="172" textAnchor="middle" fontSize="11" fill="#c8a55e">
        Trust administration · Documented instructions
      </text>

      {/* Branch lines */}
      <line x1="260" y1="198" x2="260" y2="222" stroke="#9ca3af" strokeWidth="1.2" />
      <line x1="100" y1="222" x2="420" y2="222" stroke="#9ca3af" strokeWidth="1.2" />
      <line x1="100" y1="222" x2="100" y2="246" stroke="#9ca3af" strokeWidth="1.2" markerEnd="url(#arrow)" />
      <line x1="260" y1="222" x2="260" y2="246" stroke="#9ca3af" strokeWidth="1.2" markerEnd="url(#arrow)" />
      <line x1="420" y1="222" x2="420" y2="246" stroke="#9ca3af" strokeWidth="1.2" markerEnd="url(#arrow)" />

      {/* Holding structures */}
      <rect x="28" y="250" width="144" height="70" rx="6" fill="#ffffff" stroke="#d1d5db" />
      <text x="100" y="278" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0b1f33">
        Holding structures
      </text>
      <text x="100" y="296" textAnchor="middle" fontSize="10.5" fill="#6b7280">
        Entities and records
      </text>

      {/* Coordinated accounts */}
      <rect x="188" y="250" width="144" height="70" rx="6" fill="#ffffff" stroke="#d1d5db" />
      <text x="260" y="278" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0b1f33">
        Coordinated accounts
      </text>
      <text x="260" y="296" textAnchor="middle" fontSize="10.5" fill="#6b7280">
        Regulated institutions
      </text>

      {/* Beneficiaries */}
      <rect x="348" y="250" width="144" height="70" rx="6" fill="#ffffff" stroke="#d1d5db" />
      <text x="420" y="278" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0b1f33">
        Beneficiaries
      </text>
      <text x="420" y="296" textAnchor="middle" fontSize="10.5" fill="#6b7280">
        Family and corporate
      </text>

      {/* Governance baseline */}
      <line x1="100" y1="320" x2="100" y2="352" stroke="#9ca3af" strokeWidth="1.2" />
      <line x1="260" y1="320" x2="260" y2="352" stroke="#9ca3af" strokeWidth="1.2" />
      <line x1="420" y1="320" x2="420" y2="352" stroke="#9ca3af" strokeWidth="1.2" />
      <line x1="100" y1="352" x2="420" y2="352" stroke="#9ca3af" strokeWidth="1.2" />
      <line x1="260" y1="352" x2="260" y2="372" stroke="#9ca3af" strokeWidth="1.2" markerEnd="url(#arrow)" />

      <rect x="130" y="376" width="260" height="48" rx="6" fill="#f7f5f0" stroke="#e5e7eb" />
      <text x="260" y="396" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0b1f33">
        Reporting &amp; ongoing monitoring
      </text>
      <text x="260" y="412" textAnchor="middle" fontSize="10.5" fill="#6b7280">
        Compliance-led oversight
      </text>
    </svg>
  )
}

export function HomeHero({ locale }: { locale?: string }) {
  return (
    <section className="border-b border-line bg-white">
      <div className="container-page grid items-center gap-14 py-20 md:py-24 lg:min-h-[calc(85vh-72px)] lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <p className="eyebrow">Hong Kong Trust Services</p>
          <h1 className="mt-6 text-4xl leading-[1.08] font-semibold text-navy md:text-[56px] lg:text-[64px] text-balance">
            Hong Kong trust services for families, entrepreneurs and cross-border wealth.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-body">
            FIDERE TRUST LIMITED supports clients with trust administration, asset holding structures and coordinated
            account arrangements designed for long-term governance, continuity and control.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href={corePath("solutions", locale)} className="btn-primary">
              Explore our solutions
            </Link>
            <Link href={corePath("contact", locale)} className="btn-outline">
              Contact us
            </Link>
          </div>
          <p className="mt-10 text-sm font-medium tracking-wide text-muted-foreground">
            Built in Hong Kong. Designed for cross-border families and businesses.
          </p>
        </div>
        <div className="hidden lg:col-span-5 lg:block">
          <div className="rounded-lg border border-line bg-paper p-8">
            <TrustStructureDiagram />
          </div>
        </div>
      </div>
    </section>
  )
}
