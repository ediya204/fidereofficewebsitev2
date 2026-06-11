import { Reveal } from "@/components/reveal"

const reasons = [
  {
    title: "Independent administration",
    body: "We focus on clear records, documented instructions and controlled execution.",
  },
  {
    title: "Hong Kong trust framework",
    body: "Operating from Hong Kong, we support clients who require common law trust structures and cross-border asset governance.",
  },
  {
    title: "Compliance-led onboarding",
    body: "Client acceptance is subject to KYC, source-of-funds review, risk assessment and ongoing monitoring.",
  },
  {
    title: "Long-term orientation",
    body: "Our work is designed around continuity, family governance and the preservation of decision-making clarity.",
  },
]

export function WhyFidere() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow">Why FIDERE</p>
            <h2 className="mt-4 text-3xl font-semibold text-navy md:text-[40px] md:leading-[1.15]">
              Institutional discipline, applied to private wealth
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={(index % 2) * 80}>
                <div className="border-l-2 border-gold pl-6">
                  <h3 className="text-lg font-semibold text-navy">{reason.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-body">{reason.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
