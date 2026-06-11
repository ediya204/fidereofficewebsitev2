import type { Metadata } from "next"

export const locales = ["en", "cn", "tc", "ar"] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "en"
export const siteUrl = "https://www.fideretrust.com"
export const siteName = "FIDERE TRUST"
export const companyLegalName = "FIDERE TRUST LIMITED"

export const localeLanguages: Record<Locale, string> = {
  en: "en",
  cn: "zh-CN",
  tc: "zh-Hant",
  ar: "ar",
}

export const localizedLocaleNames: Record<Locale, string> = {
  en: "en_US",
  cn: "zh_CN",
  tc: "zh_HK",
  ar: "ar_AE",
}

const routePaths = {
  home: "",
  about: "/about",
  solutions: "/solutions",
  whiteLabel: "/solutions/white-label",
  trustAccount: "/trust-account",
  personalTrust: "/personal-trust",
  wealthManagement: "/wealth-management",
  familyOffice: "/family-office",
  offshoreAccounts: "/offshore-accounts",
  corporateClients: "/corporate-clients",
  globalInvoicePayment: "/global-invoice-payment",
  contact: "/contact",
  complianceKyc: "/compliance-kyc",
  regulatoryStatus: "/regulatory-status",
  riskFees: "/risk-fees",
  kycGuide: "/kyc-guide",
  personalKycGuide: "/personal-kyc-guide",
  privacy: "/privacy",
  terms: "/terms",
  disclaimer: "/disclaimer",
} as const

export type PageKey = keyof typeof routePaths

export const canonicalCorePages = [
  "home",
  "about",
  "services",
  "compliance",
  "assetManagement",
  "contact",
  "login",
] as const

export type CanonicalPageKey = (typeof canonicalCorePages)[number]

const canonicalRoutePaths: Record<CanonicalPageKey, string> = {
  home: "/",
  about: "/about",
  services: "/services",
  compliance: "/compliance",
  assetManagement: "/asset-management",
  contact: "/contact",
  login: "/login",
}

const englishCanonicalPathByPageKey: Partial<Record<PageKey, string>> = {
  home: "/",
  about: "/about",
  solutions: "/services",
  complianceKyc: "/compliance",
  wealthManagement: "/asset-management",
  contact: "/contact",
}

type SeoEntry = {
  title: string
  description: string
  keywords: string[]
}

const coreKeywords = {
  en: ["trust", "Hong Kong trust", "asset management", "family trust"],
  cn: ["信托", "香港信托", "资产管理", "家族信托"],
  tc: ["信託", "香港信託", "資產管理", "家族信託"],
  ar: ["ائتمان", "ائتمان هونغ كونغ", "إدارة الأصول", "ائتمان عائلي"],
} as const satisfies Record<Locale, readonly string[]>

const keywordGroups = {
  en: {
    brand: [
      "FIDERE TRUST",
      "FIDERE TRUST Limited",
      "Hong Kong licensed trust company",
      "licensed trustee",
      "TCSP trust company",
    ],
    trust: [
      "trust services",
      "trust company",
      "private trust",
      "trustee services",
      "trust structuring",
      "trust account",
      "trust custody",
      "asset protection trust",
      "wealth protection trust",
      "succession planning trust",
    ],
    hongKongTrust: [
      "Hong Kong trust services",
      "Hong Kong trustee",
      "Hong Kong trust account",
      "Hong Kong private trust",
      "Hong Kong family trust",
      "Hong Kong trust company",
      "Hong Kong fiduciary services",
    ],
    assetManagement: [
      "asset management services",
      "trust-based asset management",
      "wealth management",
      "global asset allocation",
      "multi-currency portfolio",
      "investment execution",
      "asset custody",
      "offshore asset management",
    ],
    familyTrust: [
      "family trust services",
      "family office services",
      "family wealth planning",
      "family governance",
      "wealth succession",
      "inheritance planning",
      "intergenerational wealth transfer",
      "high net worth trust",
    ],
    corporateTrust: [
      "corporate trust services",
      "escrow services",
      "corporate trustee",
      "fiduciary services",
      "SPV administration",
      "corporate treasury",
      "cross-border corporate services",
    ],
    payments: [
      "trust account payments",
      "global invoice payment",
      "cross-border payments",
      "international bill payment",
      "payment execution",
      "multi-currency payments",
    ],
    compliance: [
      "trust compliance",
      "KYC onboarding",
      "KYB onboarding",
      "AML compliance",
      "trust account documentation",
      "professional investor onboarding",
      "TCSP license",
    ],
    offshore: [
      "offshore trust account",
      "offshore account",
      "offshore asset protection",
      "multi-jurisdiction trust",
      "global custody",
      "international trust planning",
    ],
  },
  cn: {
    brand: ["FIDERE TRUST", "FIDERE TRUST Limited", "香港持牌信托公司", "持牌受托人", "TCSP 信托公司"],
    trust: [
      "信托服务",
      "信托公司",
      "私人信托",
      "受托人服务",
      "信托架构",
      "信托账户",
      "信托托管",
      "资产保护信托",
      "财富保护信托",
      "传承规划信托",
    ],
    hongKongTrust: [
      "香港信托服务",
      "香港受托人",
      "香港信托账户",
      "香港私人信托",
      "香港家族信托",
      "香港信托公司",
      "香港受托服务",
    ],
    assetManagement: [
      "资产管理服务",
      "信托资产管理",
      "财富管理",
      "全球资产配置",
      "多币种投资组合",
      "投资执行",
      "资产托管",
      "离岸资产管理",
    ],
    familyTrust: [
      "家族信托服务",
      "家族办公室服务",
      "家族财富规划",
      "家族治理",
      "财富传承",
      "继承规划",
      "跨代财富传承",
      "高净值信托",
    ],
    corporateTrust: [
      "企业信托服务",
      "托管服务",
      "企业受托人",
      "受托服务",
      "SPV 管理",
      "企业资金管理",
      "跨境企业服务",
    ],
    payments: [
      "信托账户支付",
      "全球账单支付",
      "跨境支付",
      "国际账单支付",
      "付款执行",
      "多币种支付",
    ],
    compliance: [
      "信托合规",
      "KYC 开户",
      "KYB 开户",
      "反洗钱合规",
      "信托账户资料",
      "专业投资者开户",
      "TCSP 牌照",
    ],
    offshore: ["离岸信托账户", "离岸账户", "离岸资产保护", "多司法管辖区信托", "全球托管", "国际信托规划"],
  },
  tc: {
    brand: ["FIDERE TRUST", "FIDERE TRUST Limited", "香港持牌信託公司", "持牌受託人", "TCSP 信託公司"],
    trust: [
      "信託服務",
      "信託公司",
      "私人信託",
      "受託人服務",
      "信託架構",
      "信託賬戶",
      "信託託管",
      "資產保護信託",
      "財富保護信託",
      "傳承規劃信託",
    ],
    hongKongTrust: [
      "香港信託服務",
      "香港受託人",
      "香港信託賬戶",
      "香港私人信託",
      "香港家族信託",
      "香港信託公司",
      "香港受託服務",
    ],
    assetManagement: [
      "資產管理服務",
      "信託資產管理",
      "財富管理",
      "全球資產配置",
      "多幣種投資組合",
      "投資執行",
      "資產託管",
      "離岸資產管理",
    ],
    familyTrust: [
      "家族信託服務",
      "家族辦公室服務",
      "家族財富規劃",
      "家族治理",
      "財富傳承",
      "繼承規劃",
      "跨代財富傳承",
      "高淨值信託",
    ],
    corporateTrust: [
      "企業信託服務",
      "託管服務",
      "企業受託人",
      "受託服務",
      "SPV 管理",
      "企業資金管理",
      "跨境企業服務",
    ],
    payments: [
      "信託賬戶支付",
      "全球賬單支付",
      "跨境支付",
      "國際賬單支付",
      "付款執行",
      "多幣種支付",
    ],
    compliance: [
      "信託合規",
      "KYC 開戶",
      "KYB 開戶",
      "反洗錢合規",
      "信託賬戶資料",
      "專業投資者開戶",
      "TCSP 牌照",
    ],
    offshore: ["離岸信託賬戶", "離岸賬戶", "離岸資產保護", "多司法管轄區信託", "全球託管", "國際信託規劃"],
  },
  ar: {
    brand: ["FIDERE TRUST", "FIDERE TRUST Limited", "شركة ائتمان مرخصة في هونغ كونغ", "وصي مرخص", "شركة TCSP"],
    trust: [
      "خدمات ائتمانية",
      "شركة ائتمان",
      "ائتمان خاص",
      "خدمات الوصي",
      "هيكلة الائتمان",
      "حساب ائتماني",
      "حفظ ائتماني",
      "ائتمان حماية الأصول",
      "ائتمان حماية الثروة",
      "ائتمان تخطيط التعاقب",
    ],
    hongKongTrust: [
      "خدمات ائتمان هونغ كونغ",
      "وصي هونغ كونغ",
      "حساب ائتماني في هونغ كونغ",
      "ائتمان خاص في هونغ كونغ",
      "ائتمان عائلي في هونغ كونغ",
      "شركة ائتمان هونغ كونغ",
      "خدمات ائتمانية في هونغ كونغ",
    ],
    assetManagement: [
      "خدمات إدارة الأصول",
      "إدارة أصول قائمة على الائتمان",
      "إدارة الثروات",
      "تخصيص أصول عالمي",
      "محفظة متعددة العملات",
      "تنفيذ الاستثمار",
      "حفظ الأصول",
      "إدارة أصول خارجية",
    ],
    familyTrust: [
      "خدمات الائتمان العائلي",
      "خدمات مكتب العائلة",
      "تخطيط ثروة العائلة",
      "حوكمة العائلة",
      "تعاقب الثروة",
      "تخطيط الإرث",
      "نقل الثروة بين الأجيال",
      "ائتمان ذوي الملاءة العالية",
    ],
    corporateTrust: [
      "خدمات ائتمان الشركات",
      "خدمات الضمان",
      "وصي مؤسسي",
      "خدمات ائتمانية مؤسسية",
      "إدارة SPV",
      "خزينة الشركات",
      "خدمات شركات عابرة للحدود",
    ],
    payments: [
      "مدفوعات الحساب الائتماني",
      "دفع الفواتير العالمية",
      "مدفوعات عابرة للحدود",
      "سداد الفواتير الدولية",
      "تنفيذ المدفوعات",
      "مدفوعات متعددة العملات",
    ],
    compliance: [
      "امتثال الائتمان",
      "فتح حساب KYC",
      "فتح حساب KYB",
      "امتثال مكافحة غسل الأموال",
      "مستندات الحساب الائتماني",
      "فتح حساب للمستثمرين المحترفين",
      "ترخيص TCSP",
    ],
    offshore: ["حساب ائتماني خارجي", "حساب خارجي", "حماية أصول خارجية", "ائتمان متعدد الولايات القضائية", "حفظ عالمي", "تخطيط ائتماني دولي"],
  },
} as const satisfies Record<Locale, Record<string, readonly string[]>>

type KeywordGroup = keyof typeof keywordGroups.en

const pageKeywordGroups: Record<PageKey, KeywordGroup[]> = {
  home: ["brand", "trust", "hongKongTrust", "assetManagement", "familyTrust"],
  about: ["brand", "trust", "hongKongTrust", "assetManagement", "compliance"],
  solutions: ["trust", "hongKongTrust", "assetManagement", "familyTrust", "corporateTrust"],
  whiteLabel: ["brand", "trust", "hongKongTrust", "corporateTrust", "compliance"],
  trustAccount: ["trust", "hongKongTrust", "assetManagement", "payments", "offshore"],
  personalTrust: ["trust", "hongKongTrust", "familyTrust", "assetManagement", "offshore"],
  wealthManagement: ["assetManagement", "trust", "hongKongTrust", "familyTrust"],
  familyOffice: ["familyTrust", "assetManagement", "trust", "hongKongTrust", "compliance"],
  offshoreAccounts: ["offshore", "trust", "hongKongTrust", "assetManagement"],
  corporateClients: ["corporateTrust", "trust", "hongKongTrust", "assetManagement", "payments", "compliance"],
  globalInvoicePayment: ["payments", "trust", "hongKongTrust", "corporateTrust", "compliance"],
  contact: ["brand", "trust", "hongKongTrust", "assetManagement", "familyTrust"],
  complianceKyc: ["compliance", "trust", "hongKongTrust", "corporateTrust"],
  regulatoryStatus: ["compliance", "brand", "trust", "hongKongTrust"],
  riskFees: ["compliance", "trust", "assetManagement", "payments"],
  kycGuide: ["compliance", "corporateTrust", "trust", "hongKongTrust", "payments"],
  personalKycGuide: ["compliance", "familyTrust", "trust", "hongKongTrust"],
  privacy: ["brand", "trust", "hongKongTrust"],
  terms: ["brand", "trust", "hongKongTrust", "assetManagement"],
  disclaimer: ["brand", "trust", "hongKongTrust", "assetManagement"],
}

const baseSeo = {
  en: {
    home: {
      title: "Hong Kong Trust Services & Wealth Governance",
      description:
        "FIDERE TRUST LIMITED is a Hong Kong-based trust services provider supporting families, entrepreneurs and corporate clients with trust administration, cross-border asset coordination and long-term wealth governance.",
      keywords: ["Hong Kong trust services", "wealth governance", "trust administration"],
    },
    about: {
      title: "About FIDERE TRUST LIMITED | Hong Kong Trust Services Provider",
      description:
        "FIDERE TRUST LIMITED is an independent Hong Kong trust services provider supporting families, entrepreneurs, corporate clients and professional advisers with trust administration and cross-border governance workflows.",
      keywords: ["Hong Kong trust services provider", "independent trust administration"],
    },
    solutions: {
      title: "Trust Administration & Cross-border Solutions | FIDERE TRUST LIMITED",
      description:
        "Solutions for trust administration, family wealth governance, corporate trust and escrow support, cross-border account coordination and compliance-led documentation.",
      keywords: ["trust administration", "cross-border solutions", "escrow support"],
    },
    whiteLabel: {
      title: "White Label Trust Platform | Hong Kong Trust Infrastructure",
      description:
        "Launch branded Hong Kong trust services with FIDERE TRUST infrastructure for onboarding, custody, compliance, payments and asset management workflows.",
      keywords: ["white label trust", "trust platform"],
    },
    trustAccount: {
      title: "Trust Account | Hong Kong Trust Account",
      description:
        "Open a Hong Kong trust account designed for asset protection, multi-currency custody, payments and global asset management.",
      keywords: ["trust account", "Hong Kong trust account"],
    },
    personalTrust: {
      title: "Family Trust & Personal Trust Services in Hong Kong",
      description:
        "Build a family trust or personal trust structure in Hong Kong for succession planning, asset protection, privacy and long-term asset management.",
      keywords: ["personal trust", "family trust services", "succession planning"],
    },
    wealthManagement: {
      title: "Wealth Governance & Administration Support | FIDERE TRUST LIMITED",
      description:
        "FIDERE TRUST LIMITED helps families and entrepreneurs organise the administrative framework around their assets, so that ownership, control, reporting and decision-making remain clear.",
      keywords: ["wealth governance", "wealth administration support", "adviser coordination"],
    },
    familyOffice: {
      title: "Family Office & Family Trust Services in Hong Kong",
      description:
        "Coordinate family office governance, family trust structures, reporting, succession and asset management through a Hong Kong trust platform.",
      keywords: ["family office", "family governance"],
    },
    offshoreAccounts: {
      title: "Offshore Trust Accounts | Hong Kong Trust Asset Protection",
      description:
        "Use offshore trust accounts to support asset protection, multi-currency custody and global asset management under a trust structure.",
      keywords: ["offshore trust account", "asset protection"],
    },
    corporateClients: {
      title: "Corporate Trust Services | Hong Kong Trustee Solutions",
      description:
        "Corporate trust, trustee, escrow, custody, payment and asset management solutions for international companies and professional investors.",
      keywords: ["corporate trust", "trustee services"],
    },
    globalInvoicePayment: {
      title: "Global Invoice Payment | Trust Account Payment Services",
      description:
        "Manage international invoices and cross-border payments from a trust account with compliance, tracking and delegated execution support.",
      keywords: ["global payments", "trust account payments"],
    },
    contact: {
      title: "Contact FIDERE TRUST LIMITED | Hong Kong Office",
      description:
        "Contact FIDERE TRUST LIMITED to discuss trust administration, account coordination, corporate trust support or family wealth governance requirements.",
      keywords: ["Hong Kong trust services enquiry", "confidential discussion"],
    },
    complianceKyc: {
      title: "Compliance & KYC Framework | FIDERE TRUST LIMITED",
      description:
        "Review the FIDERE TRUST LIMITED compliance framework covering client due diligence, source-of-funds review, sanctions screening, ongoing monitoring and record keeping.",
      keywords: ["trust compliance", "KYC", "KYB", "compliance-led onboarding"],
    },
    regulatoryStatus: {
      title: "Regulatory Status | Trustee Ordinance Cap. 29",
      description:
        "Review FIDERE TRUST TCSP licence and Trust Company registration under section 78(1) of the Trustee Ordinance (Chapter 29) in Hong Kong.",
      keywords: ["Trustee Ordinance Chapter 29", "Trust Company registration", "TCSP"],
    },
    riskFees: {
      title: "Risk & Fees | Trust and Asset Management Costs",
      description:
        "Understand risk disclosures and fee considerations for trust accounts, custody, payments and asset management services.",
      keywords: ["trust fees", "asset management fees"],
    },
    kycGuide: {
      title: "Corporate KYC Guide | Hong Kong Trust Account Documentation",
      description:
        "Corporate KYC and KYB guide for Hong Kong trust accounts, trustee services, payments, custody and asset management onboarding.",
      keywords: ["corporate KYC", "trust account documentation"],
    },
    personalKycGuide: {
      title: "Personal KYC Guide | Family Trust Account Documentation",
      description:
        "Personal KYC guide for family trust, Hong Kong trust account and asset management onboarding.",
      keywords: ["personal KYC", "family trust documentation"],
    },
    privacy: {
      title: "Privacy Policy | FIDERE TRUST",
      description:
        "Read the FIDERE TRUST privacy policy for trust account, family trust and asset management services.",
      keywords: ["privacy policy"],
    },
    terms: {
      title: "Terms & Conditions | FIDERE TRUST",
      description:
        "Review FIDERE TRUST terms and conditions for Hong Kong trust, custody and asset management services.",
      keywords: ["terms and conditions"],
    },
    disclaimer: {
      title: "Disclaimer | FIDERE TRUST",
      description:
        "Review important disclaimers for FIDERE TRUST Hong Kong trust, custody and asset management information.",
      keywords: ["trust disclaimer"],
    },
  },
  cn: {
    home: {
      title: "香港信托与家族信托资产管理",
      description:
        "FIDERE TRUST 提供香港信托、家族信托与资产管理方案，服务全球家族、专业投资者与企业客户。",
      keywords: ["持牌信托公司", "私人信托", "财富传承"],
    },
    about: {
      title: "关于 FIDERE TRUST | 香港持牌信托公司",
      description:
        "了解 FIDERE TRUST 香港持牌信托公司，专注信托架构、家族治理与全球资产管理。",
      keywords: ["香港持牌信托公司", "受托人服务"],
    },
    solutions: {
      title: "信托解决方案 | 香港信托与资产管理",
      description:
        "探索面向私人客户、家族信托、家族办公室与企业客户的信托、托管与资产管理方案。",
      keywords: ["信托解决方案", "信托托管", "资产保护"],
    },
    whiteLabel: {
      title: "白标信托平台 | 香港信托基础设施",
      description:
        "基于 FIDERE TRUST 基础设施推出品牌化香港信托服务，覆盖开户、托管、合规、支付与资产管理流程。",
      keywords: ["白标信托", "信托平台"],
    },
    trustAccount: {
      title: "信托账户 | 香港信托账户",
      description:
        "设立香港信托账户，支持资产保护、多币种托管、跨境支付与全球资产管理。",
      keywords: ["信托账户", "香港信托账户"],
    },
    personalTrust: {
      title: "家族信托与私人信托服务 | 香港信托",
      description:
        "在香港建立家族信托或私人信托架构，支持财富传承、资产保护、隐私安排与长期资产管理。",
      keywords: ["私人信托", "家族信托服务", "传承规划"],
    },
    wealthManagement: {
      title: "资产管理 | 信托架构下的财富管理",
      description:
        "FIDERE TRUST 支持信托架构下的资产管理、全球配置与多币种投资组合管理。",
      keywords: ["财富管理", "全球资产配置"],
    },
    familyOffice: {
      title: "家族办公室与家族信托服务 | 香港信托",
      description:
        "通过香港信托平台协同家族办公室治理、家族信托架构、报告、传承与资产管理。",
      keywords: ["家族办公室", "家族治理"],
    },
    offshoreAccounts: {
      title: "离岸信托账户 | 香港信托资产保护",
      description:
        "使用离岸信托账户支持资产保护、多币种托管与信托架构下的全球资产管理。",
      keywords: ["离岸信托账户", "资产保护"],
    },
    corporateClients: {
      title: "企业信托服务 | 香港受托解决方案",
      description:
        "为国际企业与专业投资者提供企业信托、受托人、托管、支付与资产管理解决方案。",
      keywords: ["企业信托", "受托人服务"],
    },
    globalInvoicePayment: {
      title: "全球账单支付 | 信托账户支付服务",
      description:
        "通过信托账户管理国际账单与跨境付款，获得合规、进度追踪与受托执行支持。",
      keywords: ["全球支付", "信托账户支付"],
    },
    contact: {
      title: "联系 FIDERE TRUST | 香港信托咨询",
      description:
        "联系 FIDERE TRUST，咨询香港信托、家族信托与资产管理服务。",
      keywords: ["信托咨询", "香港受托人"],
    },
    complianceKyc: {
      title: "合规与 KYC | 香港信托开户",
      description:
        "了解 FIDERE TRUST 针对信托与资产管理服务的 KYC、KYB、反洗钱与合规标准。",
      keywords: ["信托合规", "KYC", "KYB"],
    },
    regulatoryStatus: {
      title: "监管与牌照 | 香港受托人条例第29章",
      description:
        "查看 FIDERE TRUST 的 TCSP 牌照，以及根据香港《受托人条例》（第29章）第78(1)条注册为信托公司的状态。",
      keywords: ["受托人条例第29章", "信托公司注册", "TCSP"],
    },
    riskFees: {
      title: "风险与费用 | 信托与资产管理成本",
      description:
        "了解信托账户、托管、支付与资产管理服务相关的风险披露与费用说明。",
      keywords: ["信托费用", "资产管理费用"],
    },
    kycGuide: {
      title: "企业 KYC 指南 | 香港信托账户资料",
      description:
        "企业 KYC 与 KYB 指南，适用于香港信托账户、受托服务、支付、托管与资产管理开户。",
      keywords: ["企业 KYC", "信托账户资料"],
    },
    personalKycGuide: {
      title: "个人 KYC 指南 | 家族信托账户资料",
      description:
        "个人 KYC 指南，适用于家族信托、香港信托账户与资产管理开户。",
      keywords: ["个人 KYC", "家族信托资料"],
    },
    privacy: {
      title: "隐私政策 | FIDERE TRUST",
      description: "阅读 FIDERE TRUST 关于信托账户、家族信托与资产管理服务的隐私政策。",
      keywords: ["隐私政策"],
    },
    terms: {
      title: "条款与细则 | FIDERE TRUST",
      description: "查看 FIDERE TRUST 香港信托、托管与资产管理服务的条款与细则。",
      keywords: ["条款与细则"],
    },
    disclaimer: {
      title: "免责声明 | FIDERE TRUST",
      description: "查看 FIDERE TRUST 香港信托、托管与资产管理信息相关的重要免责声明。",
      keywords: ["信托免责声明"],
    },
  },
  tc: {
    home: {
      title: "香港信託與家族信託資產管理",
      description:
        "FIDERE TRUST 提供香港信託、家族信託與資產管理方案，服務全球家族、專業投資者與企業客戶。",
      keywords: ["持牌信託公司", "私人信託", "財富傳承"],
    },
    about: {
      title: "關於 FIDERE TRUST | 香港持牌信託公司",
      description:
        "了解 FIDERE TRUST 香港持牌信託公司，專注信託架構、家族治理與全球資產管理。",
      keywords: ["香港持牌信託公司", "受託人服務"],
    },
    solutions: {
      title: "信託解決方案 | 香港信託與資產管理",
      description:
        "探索面向私人客戶、家族信託、家族辦公室與企業客戶的信託、託管與資產管理方案。",
      keywords: ["信託解決方案", "信託託管", "資產保護"],
    },
    whiteLabel: {
      title: "白標信託平台 | 香港信託基礎設施",
      description:
        "基於 FIDERE TRUST 基礎設施推出品牌化香港信託服務，覆蓋開戶、託管、合規、支付與資產管理流程。",
      keywords: ["白標信託", "信託平台"],
    },
    trustAccount: {
      title: "信託賬戶 | 香港信託賬戶",
      description:
        "設立香港信託賬戶，支持資產保護、多幣種託管、跨境支付與全球資產管理。",
      keywords: ["信託賬戶", "香港信託賬戶"],
    },
    personalTrust: {
      title: "家族信託與私人信託服務 | 香港信託",
      description:
        "在香港建立家族信託或私人信託架構，支持財富傳承、資產保護、私隱安排與長期資產管理。",
      keywords: ["私人信託", "家族信託服務", "傳承規劃"],
    },
    wealthManagement: {
      title: "資產管理 | 信託架構下的財富管理",
      description:
        "FIDERE TRUST 支持信託架構下的資產管理、全球配置與多幣種投資組合管理。",
      keywords: ["財富管理", "全球資產配置"],
    },
    familyOffice: {
      title: "家族辦公室與家族信託服務 | 香港信託",
      description:
        "通過香港信託平台協同家族辦公室治理、家族信託架構、報告、傳承與資產管理。",
      keywords: ["家族辦公室", "家族治理"],
    },
    offshoreAccounts: {
      title: "離岸信託賬戶 | 香港信託資產保護",
      description:
        "使用離岸信託賬戶支持資產保護、多幣種託管與信託架構下的全球資產管理。",
      keywords: ["離岸信託賬戶", "資產保護"],
    },
    corporateClients: {
      title: "企業信託服務 | 香港受託解決方案",
      description: "為國際企業與專業投資者提供企業信託、受託人、託管、支付與資產管理解決方案。",
      keywords: ["企業信託", "受託人服務"],
    },
    globalInvoicePayment: {
      title: "全球賬單支付 | 信託賬戶支付服務",
      description: "通過信託賬戶管理國際賬單與跨境付款，獲得合規、進度追蹤與受託執行支持。",
      keywords: ["全球支付", "信託賬戶支付"],
    },
    contact: {
      title: "聯絡 FIDERE TRUST | 香港信託諮詢",
      description: "聯絡 FIDERE TRUST，諮詢香港信託、家族信託與資產管理服務。",
      keywords: ["信託諮詢", "香港受託人"],
    },
    complianceKyc: {
      title: "合規與 KYC | 香港信託開戶",
      description:
        "了解 FIDERE TRUST 針對信託與資產管理服務的 KYC、KYB、反洗錢與合規標準。",
      keywords: ["信託合規", "KYC", "KYB"],
    },
    regulatoryStatus: {
      title: "監管與牌照 | 香港受託人條例第29章",
      description: "查看 FIDERE TRUST 的 TCSP 牌照，以及根據香港《受託人條例》（第29章）第78(1)條註冊為信託公司的狀態。",
      keywords: ["受託人條例第29章", "信託公司註冊", "TCSP"],
    },
    riskFees: {
      title: "風險與費用 | 信託與資產管理成本",
      description: "了解信託賬戶、託管、支付與資產管理服務相關的風險披露與費用說明。",
      keywords: ["信託費用", "資產管理費用"],
    },
    kycGuide: {
      title: "企業 KYC 指南 | 香港信託賬戶資料",
      description: "企業 KYC 與 KYB 指南，適用於香港信託賬戶、受託服務、支付、託管與資產管理開戶。",
      keywords: ["企業 KYC", "信託賬戶資料"],
    },
    personalKycGuide: {
      title: "個人 KYC 指南 | 家族信託賬戶資料",
      description: "個人 KYC 指南，適用於家族信託、香港信託賬戶與資產管理開戶。",
      keywords: ["個人 KYC", "家族信託資料"],
    },
    privacy: {
      title: "私隱政策 | FIDERE TRUST",
      description: "閱讀 FIDERE TRUST 關於信託賬戶、家族信託與資產管理服務的私隱政策。",
      keywords: ["私隱政策"],
    },
    terms: {
      title: "條款與細則 | FIDERE TRUST",
      description: "查看 FIDERE TRUST 香港信託、託管與資產管理服務的條款與細則。",
      keywords: ["條款與細則"],
    },
    disclaimer: {
      title: "免責聲明 | FIDERE TRUST",
      description: "查看 FIDERE TRUST 香港信託、託管與資產管理資訊相關的重要免責聲明。",
      keywords: ["信託免責聲明"],
    },
  },
}

const arSeo: Record<PageKey, SeoEntry> = {
  ...baseSeo.en,
  home: {
    title: "ائتمان هونغ كونغ وإدارة أصول الائتمان العائلي",
    description:
      "تقدم FIDERE TRUST حلول ائتمان هونغ كونغ، الائتمان العائلي وإدارة الأصول للعائلات العالمية والمستثمرين المحترفين وعملاء الشركات.",
    keywords: ["شركة ائتمان مرخصة", "ائتمان خاص", "تعاقب الثروة"],
  },
  about: {
    title: "من نحن | FIDERE TRUST شركة ائتمان مرخصة في هونغ كونغ",
    description:
      "تعرّف على FIDERE TRUST، شركة ائتمان مرخصة في هونغ كونغ تركز على هيكلة الائتمان، حوكمة العائلات وإدارة الأصول العالمية.",
    keywords: ["شركة ائتمان هونغ كونغ", "خدمات الوصي"],
  },
  solutions: {
    title: "حلول ائتمانية | ائتمان هونغ كونغ وإدارة الأصول",
    description:
      "استكشف حلول الائتمان والحفظ وإدارة الأصول للعملاء الأفراد والائتمان العائلي ومكاتب العائلات وعملاء الشركات.",
    keywords: ["حلول ائتمانية", "حفظ ائتماني", "حماية الأصول"],
  },
  whiteLabel: {
    title: "خدمات العلامة البيضاء لشركات الائتمان | FIDERE TRUST",
    description:
      "حلول علامة بيضاء تساعد شركات الائتمان والمؤسسات المالية على تقديم خدمات ائتمانية تحت علامتها التجارية ببنية تحتية متكاملة.",
    keywords: ["علامة بيضاء ائتمانية", "بنية شركات الائتمان"],
  },
  trustAccount: {
    title: "حساب ائتماني | حساب ائتمان هونغ كونغ | FIDERE TRUST",
    description:
      "حساب ائتماني لإدارة الأصول عالمياً عبر بنية مرنة تجمع الحفظ، التقارير، المدفوعات، والامتثال.",
    keywords: ["حساب ائتماني", "حساب ائتمان هونغ كونغ"],
  },
  personalTrust: {
    title: "ائتمان عائلي | خدمات الائتمان الشخصي في هونغ كونغ | FIDERE TRUST",
    description:
      "خدمات ائتمان شخصي وعائلي لذوي الملاءة العالية تشمل تخطيط التعاقب، الحوكمة، وحماية الأصول.",
    keywords: ["ائتمان عائلي", "ائتمان شخصي", "حماية الأصول"],
  },
  wealthManagement: {
    title: "إدارة الأصول | إدارة ثروة قائمة على الائتمان | FIDERE TRUST",
    description:
      "حلول إدارة ثروة واستثمار قائمة على الحساب الائتماني للوصول إلى الأسواق العالمية وتخصيص الأصول متعدد العملات.",
    keywords: ["إدارة الأصول", "إدارة الثروة", "تخصيص أصول عالمي"],
  },
  familyOffice: {
    title: "مكتب العائلة | خدمات الائتمان العائلي في هونغ كونغ | FIDERE TRUST",
    description:
      "حلول مكتب عائلة تشمل الحوكمة العائلية، هيكلة الائتمان، تمكين الجيل القادم، وتخطيط الثروة متعددة الأجيال.",
    keywords: ["مكتب العائلة", "حوكمة العائلة", "تخطيط التعاقب"],
  },
  offshoreAccounts: {
    title: "حسابات ائتمانية خارجية | حماية أصول هونغ كونغ | FIDERE TRUST",
    description:
      "حسابات ائتمانية خارجية لدعم حماية الأصول، التنويع متعدد الولايات، وإدارة الثروة العالمية.",
    keywords: ["حساب ائتماني خارجي", "حماية أصول خارجية"],
  },
  corporateClients: {
    title: "خدمات ائتمان الشركات | حلول وصي هونغ كونغ | FIDERE TRUST",
    description:
      "خدمات ائتمان وشركات للعملاء المؤسسيين تشمل التأسيس، الامتثال، دعم المعاملات، وخدمات الحفظ.",
    keywords: ["ائتمان الشركات", "وصي مؤسسي", "امتثال الشركات"],
  },
  globalInvoicePayment: {
    title: "دفع الفواتير العالمية | خدمات مدفوعات الحساب الائتماني | FIDERE TRUST",
    description:
      "خدمة دفع فواتير عالمية تتيح تفويض مدفوعات الفواتير العابرة للحدود ضمن مسارات عمل منظمة ومتعددة العملات.",
    keywords: ["دفع الفواتير العالمية", "مدفوعات الحساب الائتماني"],
  },
  complianceKyc: {
    title: "الامتثال و KYC | فتح حساب ائتمان هونغ كونغ | FIDERE TRUST",
    description:
      "إطار الامتثال و KYC/KYB لدى FIDERE TRUST، بما في ذلك العناية الواجبة، العقوبات، ومراقبة المخاطر المستمرة.",
    keywords: ["امتثال KYC", "فتح حساب KYB", "مكافحة غسل الأموال"],
  },
  regulatoryStatus: {
    title: "الوضع التنظيمي | قانون الوصي الفصل 29 | FIDERE TRUST",
    description:
      "معلومات ترخيص TCSP وتسجيل FIDERE TRUST LIMITED كشركة ائتمان في هونغ كونغ بموجب قانون الوصي.",
    keywords: ["ترخيص TCSP", "شركة ائتمان مسجلة"],
  },
  riskFees: {
    title: "المخاطر والرسوم | تكاليف خدمات الائتمان وإدارة الأصول | FIDERE TRUST",
    description:
      "إفصاحات المخاطر والرسوم ومبادئ التسعير ومعالجة الشكاوى المتعلقة بخدمات FIDERE TRUST.",
    keywords: ["إفصاح المخاطر", "رسوم الائتمان"],
  },
  kycGuide: {
    title: "دليل KYC للشركات | مستندات حساب ائتمان هونغ كونغ | FIDERE TRUST",
    description:
      "دليل فتح حساب الشركات ومتطلبات KYC و UBO والمستندات المطلوبة للحسابات الائتمانية المؤسسية.",
    keywords: ["دليل KYC للشركات", "معلومات UBO"],
  },
  personalKycGuide: {
    title: "دليل KYC الشخصي | مستندات حساب الائتمان العائلي | FIDERE TRUST",
    description:
      "دليل فتح حساب ائتماني شخصي يشرح خطوات التقديم ومتطلبات الهوية والعنوان والإقامة الضريبية.",
    keywords: ["KYC شخصي", "فتح حساب ائتماني شخصي"],
  },
  contact: {
    title: "اتصل بـ FIDERE TRUST | استشارات ائتمان هونغ كونغ",
    description:
      "تواصل مع FIDERE TRUST للحصول على استشارات حول ائتمان هونغ كونغ، الائتمان العائلي وإدارة الأصول.",
    keywords: ["استشارات ائتمانية", "وصي هونغ كونغ"],
  },
  privacy: {
    title: "سياسة الخصوصية | FIDERE TRUST",
    description:
      "اقرأ سياسة الخصوصية الخاصة بـ FIDERE TRUST لخدمات الحسابات الائتمانية والائتمان العائلي وإدارة الأصول.",
    keywords: ["سياسة الخصوصية"],
  },
  terms: {
    title: "الشروط والأحكام | FIDERE TRUST",
    description:
      "راجع شروط وأحكام FIDERE TRUST لخدمات الائتمان والحفظ وإدارة الأصول في هونغ كونغ.",
    keywords: ["الشروط والأحكام"],
  },
  disclaimer: {
    title: "إخلاء المسؤولية | FIDERE TRUST",
    description:
      "راجع إخلاءات المسؤولية المهمة المتعلقة بمعلومات FIDERE TRUST عن الائتمان والحفظ وإدارة الأصول في هونغ كونغ.",
    keywords: ["إخلاء مسؤولية ائتماني"],
  },
}

export const seo: Record<Locale, Record<PageKey, SeoEntry>> = {
  ...baseSeo,
  ar: arSeo,
}

export function normalizeLocale(locale?: string): Locale {
  return locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale
}

export function getLocalizedPath(pageKey: PageKey, locale: Locale) {
  return `/${locale}${routePaths[pageKey]}`
}

export function getAbsoluteUrl(pageKey: PageKey, locale: Locale) {
  const path = locale === defaultLocale ? englishCanonicalPathByPageKey[pageKey] : undefined
  return new URL(path ?? getLocalizedPath(pageKey, locale), siteUrl).toString()
}

export function getAlternates(pageKey: PageKey, locale: Locale) {
  return {
    canonical: getAbsoluteUrl(pageKey, locale),
    languages: {
      en: getAbsoluteUrl(pageKey, "en"),
      "zh-CN": getAbsoluteUrl(pageKey, "cn"),
      "zh-Hant": getAbsoluteUrl(pageKey, "tc"),
      ar: getAbsoluteUrl(pageKey, "ar"),
      "x-default": getAbsoluteUrl(pageKey, defaultLocale),
    },
  }
}

function uniqueKeywords(keywords: readonly string[]) {
  return Array.from(new Set(keywords))
}

export function buildPageMetadata(pageKey: PageKey, locale?: string): Metadata {
  const normalizedLocale = normalizeLocale(locale)
  const entry = seo[normalizedLocale][pageKey]
  const groupedKeywords = pageKeywordGroups[pageKey].flatMap((group) => keywordGroups[normalizedLocale][group])
  const keywords = uniqueKeywords([...coreKeywords[normalizedLocale], ...groupedKeywords, ...entry.keywords])
  const url = getAbsoluteUrl(pageKey, normalizedLocale)

  return {
    title: entry.title,
    description: entry.description,
    keywords,
    alternates: getAlternates(pageKey, normalizedLocale),
    openGraph: {
      title: entry.title,
      description: entry.description,
      url,
      siteName,
      locale: localizedLocaleNames[normalizedLocale],
      type: "website",
      images: [
        {
          url: "/hong-kong-financial-district.jpg",
          width: 1200,
          height: 630,
          alt: "FIDERE TRUST Hong Kong trust and asset management services",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      images: ["/hong-kong-financial-district.jpg"],
    },
  }
}

const canonicalSeo: Record<CanonicalPageKey, SeoEntry> = {
  home: {
    title: `${companyLegalName} | Hong Kong Trust Services & Wealth Governance`,
    description:
      "FIDERE TRUST LIMITED is a Hong Kong-based trust services provider supporting families, entrepreneurs and corporate clients with trust administration, cross-border asset coordination and long-term wealth governance.",
    keywords: ["FIDERE TRUST LIMITED", "Hong Kong trust services", "wealth governance", "trust administration"],
  },
  about: {
    title: `About ${companyLegalName} | Hong Kong Trust Services Provider`,
    description:
      "FIDERE TRUST LIMITED is an independent Hong Kong trust services provider supporting families, entrepreneurs, corporate clients and professional advisers with trust administration and cross-border governance workflows.",
    keywords: ["about FIDERE TRUST LIMITED", "Hong Kong trust services provider", "independent trust administration"],
  },
  services: {
    title: `Trust Administration & Cross-border Solutions | ${companyLegalName}`,
    description:
      "Solutions for trust and fiduciary administration, family wealth governance, corporate trust and escrow support, cross-border account coordination, wealth administration support and compliance-led documentation.",
    keywords: ["trust administration", "cross-border solutions", "fiduciary administration", "escrow support"],
  },
  compliance: {
    title: `Compliance & KYC Framework | ${companyLegalName}`,
    description:
      "FIDERE TRUST LIMITED applies a compliance-led framework covering client due diligence, source-of-funds review, sanctions screening, transaction purpose review, ongoing monitoring and record keeping.",
    keywords: ["trust compliance", "KYC", "KYB", "AML", "compliance-led onboarding"],
  },
  assetManagement: {
    title: `Wealth Governance & Administration Support | ${companyLegalName}`,
    description:
      "FIDERE TRUST LIMITED helps families and entrepreneurs organise the administrative framework around their assets, so that ownership, control, reporting and decision-making remain clear.",
    keywords: ["wealth governance", "wealth administration support", "family governance", "adviser coordination"],
  },
  contact: {
    title: `Contact ${companyLegalName} | Hong Kong Office`,
    description:
      "Contact FIDERE TRUST LIMITED to discuss trust administration, account coordination, corporate trust support or family wealth governance requirements.",
    keywords: ["contact FIDERE TRUST LIMITED", "Hong Kong trust services enquiry"],
  },
  login: {
    title: `Client Portal | ${companyLegalName}`,
    description:
      "Access to the FIDERE client portal is available only to approved clients and authorised representatives.",
    keywords: ["FIDERE client portal", "client login", "approved client access"],
  },
}

export function getCanonicalCorePath(pageKey: CanonicalPageKey) {
  return canonicalRoutePaths[pageKey]
}

export function getCanonicalCoreUrl(pageKey: CanonicalPageKey) {
  return new URL(getCanonicalCorePath(pageKey), siteUrl).toString()
}

export function buildCanonicalPageMetadata(pageKey: CanonicalPageKey): Metadata {
  const entry = canonicalSeo[pageKey]
  const groupedKeywords = pageKeywordGroups[
    pageKey === "services"
      ? "solutions"
      : pageKey === "compliance"
        ? "complianceKyc"
        : pageKey === "assetManagement"
          ? "wealthManagement"
          : pageKey === "login"
            ? "home"
            : pageKey
  ].flatMap((group) => keywordGroups.en[group])
  const keywords = uniqueKeywords([...coreKeywords.en, ...groupedKeywords, ...entry.keywords])
  const url = getCanonicalCoreUrl(pageKey)

  return {
    title: {
      absolute: entry.title,
    },
    description: entry.description,
    keywords,
    alternates: {
      canonical: url,
      languages:
        pageKey === "login"
          ? {
              en: url,
              "x-default": url,
            }
          : {
              en: url,
              "zh-CN": getAbsoluteUrl(
                pageKey === "services"
                  ? "solutions"
                  : pageKey === "compliance"
                    ? "complianceKyc"
                    : pageKey === "assetManagement"
                      ? "wealthManagement"
                      : pageKey,
                "cn",
              ),
              "zh-Hant": getAbsoluteUrl(
                pageKey === "services"
                  ? "solutions"
                  : pageKey === "compliance"
                    ? "complianceKyc"
                    : pageKey === "assetManagement"
                      ? "wealthManagement"
                      : pageKey,
                "tc",
              ),
              ar: getAbsoluteUrl(
                pageKey === "services"
                  ? "solutions"
                  : pageKey === "compliance"
                    ? "complianceKyc"
                    : pageKey === "assetManagement"
                      ? "wealthManagement"
                      : pageKey,
                "ar",
              ),
              "x-default": url,
            },
    },
    openGraph: {
      title: entry.title,
      description: entry.description,
      url,
      siteName,
      locale: localizedLocaleNames.en,
      type: "website",
      images: [
        {
          url: "/hong-kong-financial-district.jpg",
          width: 1200,
          height: 630,
          alt: "FIDERE TRUST LIMITED Hong Kong trust services",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      images: ["/hong-kong-financial-district.jpg"],
    },
  }
}

export async function generatePageMetadata(
  pageKey: PageKey,
  params: Promise<{ locale: string }> | { locale: string },
) {
  const resolvedParams = await params
  return buildPageMetadata(pageKey, resolvedParams.locale)
}

export function getAllLocalizedRoutes() {
  return locales.flatMap((locale) =>
    (Object.keys(routePaths) as PageKey[]).map((pageKey) => ({
      pageKey,
      locale,
      path: getLocalizedPath(pageKey, locale),
      url: getAbsoluteUrl(pageKey, locale),
    })),
  )
}

export function getCanonicalCoreRoutes() {
  return canonicalCorePages.map((pageKey) => ({
    pageKey,
    path: getCanonicalCorePath(pageKey),
    url: getCanonicalCoreUrl(pageKey),
  }))
}

export function buildOrganizationJsonLd(locale?: string) {
  const normalizedLocale = normalizeLocale(locale)
  const homeUrl = getAbsoluteUrl("home", normalizedLocale)
  const groupedKeywords = Object.values(keywordGroups[normalizedLocale]).flat()
  const keywords = uniqueKeywords([...coreKeywords[normalizedLocale], ...groupedKeywords])
  const serviceTypes = uniqueKeywords([
    "Trust services",
    "Hong Kong trust",
    "Asset management",
    "Family trust",
    "信托服务",
    "香港信托",
    "资产管理",
    "家族信托",
    "خدمات ائتمانية",
    "ائتمان هونغ كونغ",
    "إدارة الأصول",
    "ائتمان عائلي",
  ])

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "FinancialService"],
        "@id": `${siteUrl}/#organization`,
        name: companyLegalName,
        alternateName: siteName,
        legalName: companyLegalName,
        url: siteUrl,
        logo: `${siteUrl}/icon.svg`,
        image: `${siteUrl}/hong-kong-financial-district.jpg`,
        description:
          "FIDERE TRUST LIMITED provides Hong Kong trust services, family trust structuring, compliance-led custody, fiduciary administration and trust-based asset management for private, family office and corporate clients.",
        email: "info@fideretrust.com",
        telephone: "+85251286593",
        address: {
          "@type": "PostalAddress",
          streetAddress: "RM 32, 1/F, Kaiser Estate Phase 3, KT Hok Yuen Street, Hung Hom",
          addressLocality: "Hong Kong",
          addressCountry: "HK",
        },
        areaServed: ["Hong Kong", "Singapore", "Global"],
        serviceType: serviceTypes,
        knowsAbout: keywords,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: homeUrl,
        name: siteName,
        inLanguage: localeLanguages[normalizedLocale],
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        keywords: keywords.join(", "),
      },
    ],
  }
}
