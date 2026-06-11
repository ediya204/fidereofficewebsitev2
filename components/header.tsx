"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "@/components/ui/app-icon"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useLanguage } from "@/contexts/language-context"
import type { Language } from "@/lib/translations"
import { corePath, type CorePage } from "@/lib/paths"

interface HeaderProps {
  forceDarkText?: boolean
}

const languageOptions: { label: string; language: Language; locale: string }[] = [
  { label: "English", language: "en", locale: "en" },
  { label: "繁體", language: "zh-TW", locale: "tc" },
  { label: "简体", language: "zh-CN", locale: "cn" },
  { label: "العربية", language: "ar", locale: "ar" },
]

type NavLabelKey = "solutions" | "about" | "compliance" | "wealth" | "contact" | "login"

const navLabels: Record<Language, Record<NavLabelKey, string>> = {
  en: {
    solutions: "Solutions",
    about: "About",
    compliance: "Compliance",
    wealth: "Wealth Governance",
    contact: "Contact",
    login: "Client Login",
  },
  "zh-CN": {
    solutions: "解决方案",
    about: "关于我们",
    compliance: "合规",
    wealth: "财富治理",
    contact: "联系我们",
    login: "客户登录",
  },
  "zh-TW": {
    solutions: "解決方案",
    about: "關於我們",
    compliance: "合規",
    wealth: "財富治理",
    contact: "聯繫我們",
    login: "客戶登入",
  },
  ar: {
    solutions: "الحلول",
    about: "من نحن",
    compliance: "الامتثال",
    wealth: "حوكمة الثروات",
    contact: "اتصل بنا",
    login: "دخول العملاء",
  },
}

export function Header({ forceDarkText: _forceDarkText }: HeaderProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { language, locale, setLanguage } = useLanguage()
  const pathname = usePathname()
  const labels = navLabels[language] ?? navLabels.en

  const isLocalizedPath = ["en", "cn", "tc", "ar"].includes(pathname.split("/")[1] || "")
  const href = (page: CorePage) => corePath(page, isLocalizedPath ? locale : undefined)

  const navItems: { page: CorePage; label: string }[] = [
    { page: "solutions", label: labels.solutions },
    { page: "about", label: labels.about },
    { page: "compliance", label: labels.compliance },
    { page: "wealth", label: labels.wealth },
    { page: "contact", label: labels.contact },
  ]

  const currentLanguageOption = languageOptions.find((option) => option.locale === locale) ?? languageOptions[0]

  const handleLanguageSelect = (nextLocale: string, closeMobileMenu = false) => {
    const nextLanguage = languageOptions.find((option) => option.locale === nextLocale)?.language
    if (!nextLanguage) return
    setLanguage(nextLanguage)
    if (closeMobileMenu) setMobileMenuOpen(false)
  }

  const renderLanguageSwitcher = (variant: "desktop" | "mobile") => {
    const isMobile = variant === "mobile"
    const triggerClass = isMobile
      ? "flex w-full items-center justify-between rounded-md border border-line bg-white px-4 py-3 text-base font-medium text-navy"
      : "flex h-9 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-body transition-colors hover:text-navy"

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className={triggerClass} aria-label="Select language">
            <span>{currentLanguageOption.label}</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-60" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align={isMobile ? "start" : "end"}
          sideOffset={8}
          className="min-w-36 rounded-md border-line bg-white p-1.5 text-navy shadow-lg"
        >
          <DropdownMenuRadioGroup
            value={locale}
            onValueChange={(nextLocale) => handleLanguageSelect(nextLocale, isMobile)}
          >
            {languageOptions.map((option) => (
              <DropdownMenuRadioItem
                key={option.locale}
                value={option.locale}
                className="cursor-pointer rounded px-3 py-2 pl-8 text-sm text-body focus:bg-paper focus:text-navy data-[state=checked]:font-semibold"
              >
                {option.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-white">
      <div className="container-page flex h-[72px] items-center justify-between">
        {/* Logo */}
        <Link href={href("home")} className="flex items-baseline gap-2" aria-label="FIDERE TRUST LIMITED home">
          <span className="text-[22px] font-bold tracking-[0.08em] text-navy">FIDERE</span>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-gold sm:inline">
            Trust Limited
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.page}
              href={href(item.page)}
              className="text-sm font-medium text-body transition-colors hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop right side */}
        <div className="hidden items-center gap-4 lg:flex">
          {renderLanguageSwitcher("desktop")}
          <Link
            href={href("login")}
            className="inline-flex items-center rounded-md border border-navy px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
          >
            {labels.login}
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="text-navy lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay fixed inset-x-0 top-[72px] z-40 flex h-[calc(100vh-72px)] flex-col overflow-y-auto border-t border-line bg-white lg:hidden">
          <nav className="container-page flex flex-col py-6" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.page}
                href={href(item.page)}
                className="border-b border-line py-4 text-lg font-medium text-navy"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={href("login")}
              className="mt-6 inline-flex items-center justify-center rounded-md bg-navy px-4 py-3 text-base font-semibold text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              {labels.login}
            </Link>
            <div className="mt-6">{renderLanguageSwitcher("mobile")}</div>
          </nav>
        </div>
      )}
    </header>
  )
}
