"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { corePath, type CorePage } from "@/lib/paths"

export function Footer() {
  const { language, locale } = useLanguage()
  const pathname = usePathname()

  const isLocalizedPath = ["en", "cn", "tc", "ar"].includes(pathname.split("/")[1] || "")
  const href = (page: CorePage) => corePath(page, isLocalizedPath ? locale : undefined)
  const legalHref = (path: string) => (isLocalizedPath ? `/${locale}${path}` : `/${locale ?? "en"}${path}`)

  const label = (en: string, cn: string, tc: string, ar: string) =>
    language === "zh-CN" ? cn : language === "zh-TW" ? tc : language === "ar" ? ar : en

  const companyLinks = [
    { label: label("Home", "首页", "首頁", "الرئيسية"), href: href("home") },
    { label: label("Solutions", "解决方案", "解決方案", "الحلول"), href: href("solutions") },
    { label: label("About", "关于我们", "關於我們", "من نحن"), href: href("about") },
    { label: label("Compliance", "合规", "合規", "الامتثال"), href: href("compliance") },
    { label: label("Wealth Governance", "财富治理", "財富治理", "حوكمة الثروات"), href: href("wealth") },
    { label: label("Contact Us", "联系我们", "聯繫我們", "اتصل بنا"), href: href("contact") },
    { label: label("Client Portal", "客户门户", "客戶門戶", "بوابة العملاء"), href: href("login") },
  ]

  const legalLinks = [
    { label: label("Privacy Policy", "隐私政策", "隱私政策", "سياسة الخصوصية"), href: legalHref("/privacy") },
    { label: label("Disclaimer", "免责条款", "免責條款", "إخلاء المسؤولية"), href: legalHref("/disclaimer") },
    { label: label("Terms & Conditions", "条款与细则", "條款與細則", "الشروط والأحكام"), href: legalHref("/terms") },
    {
      label: label("Regulatory Status", "监管与牌照", "監管與牌照", "الوضع التنظيمي"),
      href: legalHref("/regulatory-status"),
    },
    {
      label: label("Compliance & KYC", "合规与KYC", "合規與KYC", "الامتثال و KYC"),
      href: legalHref("/compliance-kyc"),
    },
    { label: label("Risk & Fees", "风险与费用", "風險與費用", "المخاطر والرسوم"), href: legalHref("/risk-fees") },
  ]

  return (
    <footer className="bg-navy text-white">
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Company identity */}
          <div className="lg:col-span-5">
            <p className="text-xl font-bold tracking-[0.08em] text-white">FIDERE</p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-soft">Trust Limited</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              A Hong Kong trust services provider supporting families, entrepreneurs and corporate clients with trust
              administration, cross-border asset coordination and long-term wealth governance.
            </p>
            <address className="mt-8 space-y-2 text-sm not-italic leading-relaxed text-white/70">
              <p>Room 32, 1/F, Kaiser Estate Phase 3,</p>
              <p>11 Hok Yuen Street, Hung Hom, Kowloon, Hong Kong</p>
              <p>
                <a href="mailto:info@fideretrust.com" className="transition-colors hover:text-gold-soft">
                  info@fideretrust.com
                </a>
              </p>
              <p>
                <a href="tel:+85251286593" className="transition-colors hover:text-gold-soft">
                  +852 5128 6593
                </a>
              </p>
            </address>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              {label("Company", "公司", "公司", "الشركة")}
            </p>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/80 transition-colors hover:text-gold-soft">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              {label("Legal & Regulatory", "法律与监管", "法律與監管", "القانونية والتنظيمية")}
            </p>
            <ul className="mt-5 space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/80 transition-colors hover:text-gold-soft">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Important information */}
        <div className="mt-14 border-t border-white/10 pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Important information</p>
          <div className="mt-4 max-w-4xl space-y-3 text-[13px] leading-relaxed text-white/55">
            <p>
              FIDERE TRUST LIMITED is not a bank and does not provide deposit-taking services. Any banking, custody,
              payment or investment service referenced on this website may be provided by regulated third-party
              institutions, subject to their own onboarding, terms and approval.
            </p>
            <p>
              FIDERE does not provide legal, tax or investment advice unless separately authorised and documented.
              Clients should consult their own professional advisers before entering into any arrangement.
            </p>
            <p>
              Client acceptance and transactions are subject to KYC, KYB, sanctions screening, source-of-funds review,
              risk assessment and ongoing monitoring.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} FIDERE TRUST LIMITED. All rights reserved.</p>
          <p>Hong Kong</p>
        </div>
      </div>
    </footer>
  )
}
