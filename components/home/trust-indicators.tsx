const indicators = [
  "Hong Kong-based trust services provider",
  "Cross-border client administration",
  "Compliance-led onboarding",
  "Family and corporate client support",
]

export function TrustIndicators() {
  return (
    <section className="border-b border-line bg-paper">
      <div className="container-page">
        <ul className="grid divide-y divide-line py-2 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {indicators.map((item) => (
            <li key={item} className="flex items-center gap-3 px-2 py-5 lg:justify-center lg:px-6">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span className="text-sm font-medium text-navy">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
