/**
 * The Council works in Tashkent (UTC+5): news and cooperation dates are shown on the Tashkent
 * calendar day for every visitor, so the same item has the same date on every page.
 */
export const TASHKENT_TIME_ZONE = 'Asia/Tashkent'

/** The Tashkent calendar day of a stored date as `YYYY-MM-DD` (`2026-11-16T00:00:00.000Z` → `2026-11-16`). */
export function tashkentDay(value: string | Date): string {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: TASHKENT_TIME_ZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).formatToParts(new Date(value))
    const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? ''
    return `${part('year')}-${part('month')}-${part('day')}`
}

/**
 * Admin date pickers return local midnight of the picked day; `toISOString()` of that turns
 * 27.10 picked in Tashkent into 2026-10-26T19:00Z, which the API stores as 26.10.
 * Send the picked calendar day as UTC midnight instead (2026-10-27T00:00:00.000Z).
 */
export function calendarDayToISO(value: Date | string): string {
    const d = new Date(value)
    return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString()
}

/** Inverse of `calendarDayToISO`: the stored calendar day as a local Date for a date picker. */
export function calendarDayFromISO(iso: string): Date {
    const [year, month, day] = iso.slice(0, 10).split('-').map(Number)
    return new Date(year, month - 1, day)
}
