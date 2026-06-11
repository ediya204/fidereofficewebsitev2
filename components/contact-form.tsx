"use client"

import type React from "react"
import { useState } from "react"

const serviceInterests = [
  "Trust & fiduciary administration",
  "Family wealth governance",
  "Corporate trust & escrow support",
  "Cross-border account coordination",
  "Wealth administration support",
  "Compliance & documentation",
  "Other",
]

const inputClass =
  "w-full rounded-md border border-line bg-white px-4 py-2.5 text-[15px] text-ink placeholder:text-muted-foreground focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy"

const labelClass = "mb-2 block text-sm font-medium text-navy"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-md border border-line bg-paper p-10">
        <h2 className="text-2xl font-semibold text-navy">Thank you for your enquiry</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-body">
          A member of our team will respond as soon as practicable. All enquiries are subject to conflict checks,
          client onboarding and compliance review.
        </p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-navy md:text-3xl">Send an enquiry</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-body">
        Please provide a brief outline of your requirements. We respond to all enquiries in confidence.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="fullName" className={labelClass}>
              Full name*
            </label>
            <input type="text" id="fullName" name="fullName" required className={inputClass} autoComplete="name" />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email*
            </label>
            <input type="email" id="email" name="email" required className={inputClass} autoComplete="email" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone
            </label>
            <input type="tel" id="phone" name="phone" className={inputClass} autoComplete="tel" />
          </div>
          <div>
            <label htmlFor="organisation" className={labelClass}>
              Company / Family office / Adviser
            </label>
            <input type="text" id="organisation" name="organisation" className={inputClass} autoComplete="organization" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="jurisdiction" className={labelClass}>
              Jurisdiction
            </label>
            <input
              type="text"
              id="jurisdiction"
              name="jurisdiction"
              className={inputClass}
              placeholder="e.g. Hong Kong, Singapore"
            />
          </div>
          <div>
            <label htmlFor="serviceInterest" className={labelClass}>
              Service interest
            </label>
            <select id="serviceInterest" name="serviceInterest" className={inputClass} defaultValue="">
              <option value="" disabled>
                Select a service area
              </option>
              {serviceInterests.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            Message*
          </label>
          <textarea id="message" name="message" required rows={6} className={inputClass} />
        </div>

        <button type="submit" className="btn-primary w-full md:w-auto">
          Submit enquiry
        </button>

        <p className="text-[13px] leading-relaxed text-muted-foreground">
          All enquiries are subject to conflict checks, client onboarding and compliance review.
        </p>
      </form>
    </div>
  )
}
