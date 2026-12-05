/** The legal pages and their URLs. Kept out of Legal.tsx so that file only exports components (fast refresh). */
export type LegalPage = 'impressum' | 'privacy'

export const LEGAL_PATHS: Record<LegalPage, string> = { impressum: '/impressum', privacy: '/datenschutz' }

/** Which legal page a URL path shows, or null for the portfolio. */
export function legalPageFor(pathname: string): LegalPage | null {
  const path = pathname.replace(/\/+$/, '').toLowerCase()
  if (path === LEGAL_PATHS.impressum) return 'impressum'
  if (path === LEGAL_PATHS.privacy) return 'privacy'
  return null
}
