"use client"

import { useLanguage } from "@/contexts/language-context"
import { Building2, FileText, Users, Calculator, Scale, Briefcase } from "@/components/ui/app-icon"

const translations = {
  en: {
    sectionLabel: "Corporate Clients",
    title: "Services We Provide",
    subtitle: "Comprehensive corporate solutions tailored for international businesses",
    services: [
      {
        icon: "building",
        title: "Company Formation",
        description: "We support international companies with incorporation and ongoing administration across established jurisdictions, including corporate migration where appropriate.",
      },
      {
        icon: "fileText",
        title: "Transaction Support",
        description: "We manage complex cross-border transactions and serve as your payment secretary, ensuring smooth bill payment and management processes.",
      },
      {
        icon: "users",
        title: "Trustee & Directors",
        description:
          "We deliver governance-focused fiduciary support, including board advisory, corporate governance framework setup, delegation controls, and ongoing compliance coordination for cross-border entities.",
      },
      {
        icon: "calculator",
        title: "Tax Compliance",
        description: "Our team provides accounting and tax compliance services for international businesses, including annual accounts, audits, filings, and tax authority support.",
      },
      {
        icon: "scale",
        title: "Regulatory Compliance",
        description: "We offer comprehensive legal and compliance solutions, guiding clients through global regulatory requirements with full cross-jurisdictional legal and compliance support.",
      },
      {
        icon: "briefcase",
        title: "Equity Custody Services",
        description: "We provide secure custody, management, and settlement support for clients' equity investments across global markets.",
      },
    ],
  },
  "zh-CN": {
    sectionLabel: "企业客户",
    title: "我们提供的服务",
    subtitle: "为国际企业量身定制的综合解决方案",
    services: [
      {
        icon: "building",
        title: "公司成立",
        description: "我们为国际企业提供公司设立和管理方面的支持，提供全球顶级注册地选择和无缝企业迁移服务。",
      },
      {
        icon: "fileText",
        title: "交易支持",
        description: "我们负责管理复杂的跨境交易，并担任您的支付秘书，确保账单支付和管理顺利进行。",
      },
      {
        icon: "users",
        title: "受托人与董事",
        description:
          "我们提供以治理为核心的受托支持服务，包括董事会治理顾问、公司治理框架搭建、授权机制设计，以及跨境实体的持续合规协调。",
      },
      {
        icon: "calculator",
        title: "税务合规",
        description: "我们的团队为国际企业提供会计和税务合规服务，包括年度账目、审计、申报和税务机关支援。",
      },
      {
        icon: "scale",
        title: "监管合规",
        description: "我们提供全面的法律和合规解决方案，通过跨司法管辖区的全面法律和合规性支持，指导客户应对全球监管要求。",
      },
      {
        icon: "briefcase",
        title: "股票托管服务",
        description: "我们为客户在全球市场的股权投资提供安全的托管、管理和结算支援。",
      },
    ],
  },
  "zh-TW": {
    sectionLabel: "企業客戶",
    title: "我們提供的服務",
    subtitle: "為國際企業量身定制的綜合解決方案",
    services: [
      {
        icon: "building",
        title: "公司成立",
        description: "我們為國際企業提供公司設立和管理方面的支持，提供全球頂級註冊地選擇和無縫企業遷移服務。",
      },
      {
        icon: "fileText",
        title: "交易支持",
        description: "我們負責管理複雜的跨境交易，並擔任您的支付秘書，確保帳單支付和管理順利進行。",
      },
      {
        icon: "users",
        title: "受託人與董事",
        description:
          "我們提供以治理為核心的受託支持服務，包括董事會治理顧問、公司治理框架搭建、授權機制設計，以及跨境實體的持續合規協調。",
      },
      {
        icon: "calculator",
        title: "稅務合規",
        description: "我們的團隊為國際企業提供會計和稅務合規服務，包括年度帳目、審計、申報和稅務機關支援。",
      },
      {
        icon: "scale",
        title: "監理合規",
        description: "我們提供全面的法律和合規解決方案，透過跨司法管轄區的全面法律和合規性支持，指導客戶應對全球監管要求。",
      },
      {
        icon: "briefcase",
        title: "股票託管服務",
        description: "我們為客戶在全球市場的股權投資提供安全的託管、管理和結算支援。",
      },
    ],
  },
  ar: {
    sectionLabel: "عملاء الشركات",
    title: "الخدمات التي نقدمها",
    subtitle: "حلول مؤسسية شاملة مصممة للأعمال الدولية",
    services: [
      {
        icon: "building",
        title: "تأسيس الشركات",
        description: "ندعم الشركات الدولية في التأسيس والإدارة، مع خيارات ولايات قضائية عالمية وخدمات انتقال مؤسسي سلسة.",
      },
      {
        icon: "fileText",
        title: "دعم المعاملات",
        description: "ندير المعاملات العابرة للحدود ونعمل كسكرتير مدفوعات لضمان سلاسة دفع الفواتير وإجراءات الإدارة.",
      },
      {
        icon: "users",
        title: "الأوصياء والمديرون",
        description:
          "نقدم دعماً ائتمانياً يركز على الحوكمة، بما في ذلك استشارات مجلس الإدارة، إعداد أطر الحوكمة، ضوابط التفويض، وتنسيق الامتثال المستمر للكيانات العابرة للحدود.",
      },
      {
        icon: "calculator",
        title: "الامتثال الضريبي",
        description: "يوفر فريقنا خدمات المحاسبة والامتثال الضريبي للشركات الدولية، بما في ذلك الحسابات السنوية والتدقيق والإقرارات ودعم السلطات الضريبية.",
      },
      {
        icon: "scale",
        title: "الامتثال التنظيمي",
        description: "نقدم حلولاً قانونية وامتثالية شاملة لمساعدة العملاء على التعامل مع المتطلبات التنظيمية العالمية عبر ولايات متعددة.",
      },
      {
        icon: "briefcase",
        title: "خدمات حفظ الأسهم",
        description: "نوفر خدمات حفظ وإدارة وتسوية آمنة لاستثمارات العملاء في الأسهم عبر الأسواق العالمية.",
      },
    ],
  },
}

const iconMap = {
  building: Building2,
  fileText: FileText,
  users: Users,
  calculator: Calculator,
  scale: Scale,
  briefcase: Briefcase,
}

export function CorporateServicesSection() {
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations] || translations.en
  const moduleStyles = [
    { color: "#0b1f33", softBg: "bg-[#eef1ff]", border: "group-hover:border-[#0b1f33]/40" },
    { color: "#b08a3c", softBg: "bg-[#f2eaff]", border: "group-hover:border-[#b08a3c]/40" },
    { color: "#ff5c50", softBg: "bg-[#fff0ee]", border: "group-hover:border-[#ff5c50]/40" },
    { color: "#0b1f33", softBg: "bg-[#eff0f6]", border: "group-hover:border-[#0b1f33]/30" },
    { color: "#33384f", softBg: "bg-[#f2f4f8]", border: "group-hover:border-[#33384f]/35" },
    { color: "#0b1f33", softBg: "bg-[#edf3ff]", border: "group-hover:border-[#0b1f33]/40" },
  ]

  return (
    <section className="py-20 md:py-24 bg-[#f6f9fc]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-block px-4 py-1.5 bg-[#eef1ff] rounded-md text-[#0b1f33] text-sm font-semibold mb-4 tracking-[0.08em] uppercase">
            {t.sectionLabel}
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0b1f33] mb-4">
            {t.title}
          </h2>
          <p className="text-[#64748d] text-lg max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap]
            const style = moduleStyles[index % moduleStyles.length]
            const moduleLabel =
              language === "en"
                ? `Module ${String(index + 1).padStart(2, "0")}`
                : language === "zh-CN"
                  ? `模块 ${String(index + 1).padStart(2, "0")}`
                  : language === "zh-TW"
                    ? `模組 ${String(index + 1).padStart(2, "0")}`
                    : `الوحدة ${String(index + 1).padStart(2, "0")}`
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-lg border border-[#e5edf5] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_-24px_rgba(7,7,45,0.28)] ${style.border}`}
              >
                {/* Top accent */}
                <div className="absolute left-0 right-0 top-0 h-1" style={{ backgroundColor: style.color }} />
                {/* Ambient accent glow */}
                <div
                  className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full opacity-30 blur-2xl"
                  style={{ backgroundColor: style.color }}
                />

                {/* Icon */}
                <div className={`w-14 h-14 rounded-md ${style.softBg} flex items-center justify-center mb-6`}>
                  <IconComponent className="w-7 h-7" style={{ color: style.color }} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-semibold text-[#0b1f33] mb-3 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[#64748d] leading-relaxed text-sm">
                  {service.description}
                </p>

                {/* Footer label */}
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#64748d]">{moduleLabel}</span>
                  <span className="h-[2px] w-10 rounded-full" style={{ backgroundColor: style.color }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
