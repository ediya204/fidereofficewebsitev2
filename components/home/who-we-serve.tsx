import { Reveal } from "@/components/reveal"

const audiences = [
  {
    title: "High-net-worth individuals",
    body: "For clients seeking structured holding arrangements, succession planning support and long-term asset governance.",
  },
  {
    title: "Family offices",
    body: "For families requiring coordinated administration across accounts, entities, advisers and jurisdictions.",
  },
  {
    title: "Corporate clients",
    body: "For companies requiring trustee, nominee, escrow or controlled-payment arrangements in cross-border transactions.",
  },
  {
    title: "Professional advisers",
    body: "For lawyers, tax advisers, fund managers and corporate service providers who require an independent trust administration partner.",
  },
]

export function WhoWeServe() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">Who we serve</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-navy md:text-[40px] md:leading-[1.15]">
            A disciplined framework for long-term wealth governance
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience, index) => (
            <div key={audience.title} className="bg-white p-8">
              <Reveal delay={index * 80}>
                <p className="text-sm font-semibold tracking-[0.14em] text-gold">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-lg font-semibold text-navy">{audience.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{audience.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
