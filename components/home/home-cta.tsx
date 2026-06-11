import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { corePath } from "@/lib/paths"

export function HomeCta({ locale }: { locale?: string }) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold text-navy md:text-[40px] md:leading-[1.15]">
              Start a confidential discussion
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-body">
              Speak with our team about your trust administration, account coordination or cross-border structuring
              requirements.
            </p>
            <div className="mt-9">
              <Link href={corePath("contact", locale)} className="btn-primary">
                Contact us
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
