import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { corePath } from "@/lib/paths"

const approach = [
  {
    title: "Client-first administration",
    body: "We start with the client's objectives, structure and risk profile, then build an administrative process around clear documentation and approval standards.",
  },
  {
    title: "Institutional discipline",
    body: "We apply structured onboarding, record keeping, review and reporting processes to support long-term continuity.",
  },
  {
    title: "Cross-border understanding",
    body: "We work with clients and advisers whose affairs may involve Hong Kong, Singapore, the United States, offshore companies and international counterparties.",
  },
  {
    title: "Long-term stewardship",
    body: "Trust work is not only about asset holding. It is about continuity, accountability and the preservation of intent across time.",
  },
]

const whatWeDo = [
  "Trust administration",
  "Family wealth governance support",
  "Corporate trust and escrow support",
  "Client account coordination",
  "Documentation and reporting",
  "Compliance-led onboarding",
  "Adviser and counterparty coordination",
]

export function AboutContent({ locale }: { locale?: string }) {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-white">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-8">
            <p className="eyebrow">About</p>
            <h1 className="mt-5 max-w-3xl text-4xl leading-[1.1] font-semibold text-navy md:text-[52px]">
              An independent Hong Kong trust services provider
            </h1>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-body">
              <p>
                FIDERE TRUST LIMITED is a Hong Kong-based trust services provider supporting families, entrepreneurs,
                corporate clients and professional advisers with trust administration, client asset coordination and
                cross-border governance workflows.
              </p>
              <p>
                Our role is to provide a disciplined administrative framework for clients who require clarity,
                documentation and control across jurisdictions, entities and asset accounts.
              </p>
            </div>
          </div>
          <div className="hidden lg:col-span-4 lg:block">
            <div className="flex h-full flex-col justify-end border-l border-line pl-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Hong Kong</p>
              <p className="mt-3 text-[15px] leading-relaxed text-body">
                Operating from a leading common law financial centre, at the intersection of mainland China, Southeast
                Asia and international markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our approach */}
      <section className="border-b border-line bg-paper py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">Our approach</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-navy md:text-[40px] md:leading-[1.15]">
              Built around documentation, review and continuity
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <Reveal key={item.title} delay={(index % 2) * 80}>
                <div className="flex gap-6">
                  <p className="text-sm font-semibold tracking-[0.14em] text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3 className="text-xl font-semibold text-navy">{item.title}</h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-body">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow">What we do</p>
              <h2 className="mt-4 text-3xl font-semibold text-navy md:text-[36px] md:leading-[1.15]">
                A focused administrative mandate
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <ul className="grid gap-x-12 sm:grid-cols-2">
                {whatWeDo.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-line py-4 text-[15px] font-medium text-navy"
                  >
                    <span aria-hidden="true" className="h-1 w-3 shrink-0 bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What we do not do */}
      <section className="border-t border-line bg-paper py-20 lg:py-24">
        <div className="container-page">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow">What we do not do</p>
              <h2 className="mt-4 text-2xl font-semibold text-navy md:text-3xl">Clarity on the limits of our role</h2>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-body">
                <p>
                  FIDERE is not a bank. We do not hold ourselves out as a bank or deposit-taking institution. Certain
                  account, custody, payment, investment or banking services may be provided by regulated third-party
                  institutions, subject to their own onboarding, terms and approval.
                </p>
                <p>
                  FIDERE does not provide legal, tax or investment advice unless specifically authorised and
                  documented. Clients should consult their own professional advisers.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 className="max-w-2xl text-3xl font-semibold text-white md:text-[36px] md:leading-[1.15]">
              Start a confidential discussion
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/70">
              Speak with our team about your trust administration, account coordination or cross-border structuring
              requirements.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link href={corePath("contact", locale)} className="btn-light">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
