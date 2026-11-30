import { createI18n } from 'vue-i18n'
import messages from '@intlify/unplugin-vue-i18n/messages'
import type { Translation } from '@/types/server/api.types'
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type AppLocale } from '@/constants/seo.constants'

export type { AppLocale }
export { DEFAULT_LOCALE, SUPPORTED_LOCALES }

const LOCALE_KEY = 'locale'

export function isAppLocale(value: unknown): value is AppLocale {
    return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

/** Russian plural forms: `one | few | many` (21 член | 22 члена | 25 членов). */
function ruPluralRule(choice: number, choicesLength: number): number {
    const mod10 = choice % 10
    const mod100 = choice % 100
    if (mod10 === 1 && mod100 !== 11) return 0
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 1
    return Math.min(2, choicesLength - 1)
}

/** The language the visitor last picked explicitly (null on first visit / for crawlers). */
export function getSavedLocale(): AppLocale | null {
    try {
        const saved = localStorage.getItem(LOCALE_KEY)
        return isAppLocale(saved) ? saved : null
    } catch {
        return null
    }
}

/**
 * The URL is the source of truth for the language (`/uz/...`, `/ru/...`, `/en/...`),
 * so the initial locale is read from the path — that way every language has its own
 * indexable URL and a shared link always opens in the language it was shared in.
 */
function getInitialLocale(): AppLocale {
    const path = window.location.pathname
    // The admin panel has no locale in its URLs — it keeps the saved preference.
    if (path === '/admin' || path.startsWith('/admin/')) return getSavedLocale() ?? DEFAULT_LOCALE
    return localeFromPath(path)
}

export const i18n = createI18n({
    legacy: false,
    locale: getInitialLocale(),
    fallbackLocale: DEFAULT_LOCALE,
    globalInjection: true,
    messages,
    pluralRules: { ru: ruPluralRule },
})

/** Applies a locale to i18n + <html lang>. `remember` stores it as the visitor's preference. */
export function setLocale(locale: AppLocale, remember = true) {
    i18n.global.locale.value = locale
    document.documentElement.lang = locale
    if (remember) {
        try {
            localStorage.setItem(LOCALE_KEY, locale)
        } catch {
            /* storage unavailable (private mode) — URL still carries the locale */
        }
    }
}

/** The language segment of a path: `/ru/media` → `ru`, `/media` → null */
function pathLocale(path: string): AppLocale | null {
    const first = path.split(/[/?#]/)[1]
    return isAppLocale(first) ? first : null
}

/** Whether the path already starts with a language segment (`/uz`, `/ru/...`, `/en#x`). */
export function hasLocalePrefix(path: string): boolean {
    return pathLocale(path) !== null
}

/** `/ru/media` → `ru`; paths without a language segment → `uz` */
export function localeFromPath(path: string): AppLocale {
    return pathLocale(path) ?? DEFAULT_LOCALE
}

/** `/ru/media` → `/media`, `/en` → `/` */
export function stripLocale(path: string): string {
    const locale = pathLocale(path)
    return locale ? path.slice(locale.length + 1) || '/' : path
}

/** `/media` + `ru` → `/ru/media`, `/` + `uz` → `/uz`. Every language has a prefix. Hash/query are kept. */
export function localizePath(path: string, locale: AppLocale): string {
    if (!path.startsWith('/')) return path
    const clean = stripLocale(path)
    // `/`, `/#hash`, `/?q` → `/ru`, `/ru#hash`, `/ru?q` (no trailing slash on the locale root)
    return /^\/(?=[#?]|$)/.test(clean) ? `/${locale}${clean.slice(1)}` : `/${locale}${clean}`
}

export function resolveTranslation(t: Translation | null | undefined, locale: string): string {
    if (!t) return ''
    return t[locale as keyof Translation] || t.uz || ''
}
