export type CorePage =
  | "home"
  | "solutions"
  | "about"
  | "compliance"
  | "wealth"
  | "contact"
  | "login"

const canonicalPaths: Record<CorePage, string> = {
  home: "/",
  solutions: "/services",
  about: "/about",
  compliance: "/compliance",
  wealth: "/asset-management",
  contact: "/contact",
  login: "/login",
}

const localizedPaths: Record<CorePage, string> = {
  home: "",
  solutions: "/solutions",
  about: "/about",
  compliance: "/compliance-kyc",
  wealth: "/wealth-management",
  contact: "/contact",
  login: "/login",
}

/**
 * Resolve a core page path. Without a locale the canonical English path is
 * returned; with a locale the localized prefix path is returned. Login is
 * always served from the canonical path.
 */
export function corePath(page: CorePage, locale?: string) {
  if (!locale || page === "login") return canonicalPaths[page]
  return `/${locale}${localizedPaths[page]}`
}
