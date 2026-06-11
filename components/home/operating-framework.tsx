import { Reveal } from "@/components/reveal"

const steps = [
  "Client objectives",
  "Structure review",
  "Onboarding & KYC",
  "Account / document coordination",
  "Approved instructions",
  "Reporting & monitoring",
]

export function OperatingFramework() {
  return (
    <section className="border-y border-line bg-paper py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">Operating framework</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-navy md:text-[40px] md:leading-[1.15]">
            How an engagement proceeds
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-body">
            Each engagement follows a documented sequence, from objectives to ongoing oversight.
          </p>
        </Reveal>
        <Reveal>
          <ol className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-6">
            {steps.map((step, index) => (
              <li key={step} className="relative lg:px-1">
                {/* Connector line on desktop */}
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-[14px] left-8 hidden h-px w-[calc(100%-24px)] bg-line lg:block"
                  />
                )}
                <span className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border border-navy bg-white text-xs font-semibold text-navy">
                  {index + 1}
                </span>
                <p className="mt-4 max-w-[180px] text-sm leading-snug font-medium text-navy">{step}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
