import { Reveal } from "@/components/reveal"

const centres = [
  {
    name: "Hong Kong",
    body: "Trust administration and client asset coordination in a leading common law financial centre.",
  },
  {
    name: "Singapore",
    body: "Regional account coordination and cross-border treasury support for approved client structures.",
  },
  {
    name: "United States",
    body: "Support for approved payment, custody or investment account arrangements where applicable.",
  },
]

export function AccountCoordination() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Account coordination</p>
            <h2 className="mt-4 text-3xl font-semibold text-navy md:text-[40px] md:leading-[1.15]">
              Coordinated account arrangements across key financial centres
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-body">
              FIDERE assists with the administration and coordination of client accounts and asset holding structures
              in Hong Kong, Singapore and other major financial centres, subject to onboarding, compliance review and
              the requirements of the relevant financial institutions.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <div className="flex flex-col divide-y divide-line border-y border-line">
            {centres.map((centre, index) => (
              <Reveal key={centre.name} delay={index * 80}>
                <div className="grid gap-2 py-8 sm:grid-cols-[180px_1fr] sm:gap-8">
                  <h3 className="text-lg font-semibold text-navy">{centre.name}</h3>
                  <p className="text-[15px] leading-relaxed text-body">{centre.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[13px] leading-relaxed text-muted-foreground">
            Account, custody, payment and investment services may be provided by regulated third-party institutions,
            subject to their own onboarding, terms and approval.
          </p>
        </div>
      </div>
    </section>
  )
}
