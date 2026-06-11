"use client"

import { useLanguage } from "@/contexts/language-context"
import { Building2, Landmark, Building } from "@/components/ui/app-icon"

const translations = {
  en: {
    topBanner:
      "FIDERE assists with the administration and coordination of client accounts and asset holding structures across major financial centres, subject to onboarding, compliance review and the requirements of the relevant financial institutions.",
    title: "Coordinated account arrangements across key financial centres",
    description:
      "We support clients with the coordination of approved accounts in Hong Kong, Singapore, the United States and other relevant jurisdictions. Account, custody and payment services may be provided by regulated third-party institutions.",
    accounts: [
      { id: "hk", title: "Hong Kong Account", icon: Building2 },
      { id: "us", title: "US Account", icon: Landmark },
      { id: "sg", title: "Singapore Account", icon: Building },
    ],
  },
  "zh-CN": {
    topBanner:
      "FIDERE 协助客户在主要金融中心进行账户与资产持有架构的行政管理与协调，须经客户准入、合规审查及相关金融机构的要求。",
    title: "覆盖主要金融中心的账户协调安排",
    description:
      "我们支持客户协调位于香港、新加坡、美国及其他相关司法管辖区的获批账户。账户、托管及支付服务可能由受监管的第三方机构提供。",
    accounts: [
      { id: "hk", title: "香港账户", icon: Building2 },
      { id: "us", title: "美国账户", icon: Landmark },
      { id: "sg", title: "新加坡账户", icon: Building },
    ],
  },
  "zh-TW": {
    topBanner:
      "FIDERE 協助客戶在主要金融中心進行帳戶與資產持有架構的行政管理與協調，須經客戶准入、合規審查及相關金融機構的要求。",
    title: "覆蓋主要金融中心的帳戶協調安排",
    description:
      "我們支持客戶協調位於香港、新加坡、美國及其他相關司法管轄區的獲批帳戶。帳戶、託管及支付服務可能由受監管的第三方機構提供。",
    accounts: [
      { id: "hk", title: "香港帳戶", icon: Building2 },
      { id: "us", title: "美國帳戶", icon: Landmark },
      { id: "sg", title: "新加坡帳戶", icon: Building },
    ],
  },
  ar: {
    topBanner:
      "تساعد FIDERE في إدارة وتنسيق حسابات العملاء وهياكل حيازة الأصول عبر المراكز المالية الرئيسية، رهناً بإجراءات القبول والمراجعة الامتثالية ومتطلبات المؤسسات المالية المعنية.",
    title: "ترتيبات حسابات منسقة عبر المراكز المالية الرئيسية",
    description:
      "ندعم عملاءنا في تنسيق الحسابات المعتمدة في هونغ كونغ وسنغافورة والولايات المتحدة وولايات قضائية أخرى ذات صلة. قد تُقدَّم خدمات الحسابات والحفظ والمدفوعات من قبل مؤسسات خارجية خاضعة للتنظيم.",
    accounts: [
      { id: "hk", title: "حساب هونغ كونغ", icon: Building2 },
      { id: "us", title: "حساب الولايات المتحدة", icon: Landmark },
      { id: "sg", title: "حساب سنغافورة", icon: Building },
    ],
  },
}

export function OffshoreOverview() {
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations] || translations.en

  return (
    <section className="pt-12 pb-16 md:pb-20 bg-[#f8f9fa]">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto text-center mb-10">
          <p className="text-[#1a1a2e] text-lg md:text-xl leading-relaxed">{t.topBanner}</p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-16">
          {/* Left Side - Title and Description */}
          <div className="flex-1 max-w-xl">
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-semibold text-[#0b1f33] leading-tight mb-6">
              {t.title}
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">{t.description}</p>
          </div>

          {/* Right Side - Hub and Spoke Diagram */}
          <div className="flex-1 flex items-start justify-center pt-1">
            <div className="relative flex items-center gap-4">
              {/* Central Hub - FIDERE Logo */}
              <div className="relative z-10 w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#0b1f33] flex items-center justify-center shadow-lg">
                <span className="text-white text-2xl md:text-3xl font-semibold tracking-wide">FIDERE</span>
              </div>

              {/* Arrow */}
              <div className="flex items-center">
                <div className="w-16 md:w-24 h-[2px] bg-gray-400"></div>
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-gray-400"></div>
              </div>

              {/* Account Types List */}
              <div className="flex flex-col gap-5">
                {t.accounts.map((account) => {
                  const IconComponent = account.icon
                  return (
                    <div key={account.id} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                        <IconComponent className="w-6 h-6 text-[#1a1a2e]" strokeWidth={1.5} />
                      </div>
                      <span className="text-[#1a1a2e] text-lg md:text-xl font-semibold whitespace-nowrap">
                        {account.title}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
