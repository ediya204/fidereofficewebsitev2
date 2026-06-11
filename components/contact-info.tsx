export function ContactInfo() {
  return (
    <div className="lg:border-l lg:border-line lg:pl-12">
      <h2 className="text-2xl font-semibold text-navy md:text-3xl">Our office</h2>

      <div className="mt-8 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Registered office</p>
          <p className="mt-3 text-[15px] font-semibold text-navy">FIDERE TRUST LIMITED</p>
          <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-body">
            Room 32, 1/F, Kaiser Estate Phase 3, 11 Hok Yuen Street, Hung Hom, Kowloon, Hong Kong
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Email</p>
          <a
            href="mailto:info@fideretrust.com"
            className="mt-3 inline-block text-[15px] font-medium text-navy underline underline-offset-4 transition-colors hover:text-gold"
          >
            info@fideretrust.com
          </a>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Phone</p>
          <a
            href="tel:+85251286593"
            className="mt-3 inline-block text-[15px] font-medium text-navy underline underline-offset-4 transition-colors hover:text-gold"
          >
            +852 5128 6593
          </a>
        </div>

        <div className="border-t border-line pt-8">
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            FIDERE TRUST LIMITED is not a bank and does not provide deposit-taking services. Client acceptance is
            subject to KYC, source-of-funds review, risk assessment and ongoing monitoring.
          </p>
        </div>
      </div>
    </div>
  )
}
