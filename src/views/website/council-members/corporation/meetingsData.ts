import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useNewsStore } from '@/features/news/store'
import { TASHKENT_TIME_ZONE, tashkentDay } from '@/utils/date'

import raic1 from '@/assets/images/corporation/raic-cac-session/1.jpg'
import raic2 from '@/assets/images/corporation/raic-cac-session/2.jpg'
import raic3 from '@/assets/images/corporation/raic-cac-session/3.jpg'
import raic4 from '@/assets/images/corporation/raic-cac-session/4.jpg'
import raic5 from '@/assets/images/corporation/raic-cac-session/5.jpg'
import raic6 from '@/assets/images/corporation/raic-cac-session/6.jpg'
import raic7 from '@/assets/images/corporation/raic-cac-session/7.jpg'
import raic8 from '@/assets/images/corporation/raic-cac-session/8.jpg'
import raic9 from '@/assets/images/corporation/raic-cac-session/9.jpg'
import raic10 from '@/assets/images/corporation/raic-cac-session/10.jpg'
import raic11 from '@/assets/images/corporation/raic-cac-session/11.jpg'

import amcham1 from '@/assets/images/corporation/amcham-memorandum/1.jpg'
import amcham2 from '@/assets/images/corporation/amcham-memorandum/2.jpg'
import amcham3 from '@/assets/images/corporation/amcham-memorandum/3.jpg'
import amcham4 from '@/assets/images/corporation/amcham-memorandum/4.jpg'
import amcham5 from '@/assets/images/corporation/amcham-memorandum/5.jpg'
import amcham6 from '@/assets/images/corporation/amcham-memorandum/6.jpg'
import amcham7 from '@/assets/images/corporation/amcham-memorandum/7.jpg'
import amcham8 from '@/assets/images/corporation/amcham-memorandum/8.jpg'
import amcham9 from '@/assets/images/corporation/amcham-memorandum/9.jpg'

import eurouz1 from '@/assets/images/corporation/eurouz-memorandum/1.jpg'
import eurouz2 from '@/assets/images/corporation/eurouz-memorandum/2.jpg'
import eurouz3 from '@/assets/images/corporation/eurouz-memorandum/3.jpg'
import eurouz4 from '@/assets/images/corporation/eurouz-memorandum/4.jpg'
import eurouz5 from '@/assets/images/corporation/eurouz-memorandum/5.jpg'

import cafa1 from '@/assets/images/corporation/cafa-memorandum/1.jpg'
import cafa2 from '@/assets/images/corporation/cafa-memorandum/2.jpg'
import cafa3 from '@/assets/images/corporation/cafa-memorandum/3.jpg'

export interface CorporationMeeting {
    /** URL segment: /council-members/corporation/<slug> */
    slug: string
    cover: string
    /** CSS object-position for the card cover — keeps the important part of a photo in the 3:2 frame */
    coverPosition: string
    gallery: string[]
    /** ISO date, used for machine-readable markup */
    date?: string
    /** Display date in the same `dd.mm.yyyy` format as the meetings detail page */
    dateLabel: string
    /** False until the linked news item has been checked, so a stale fallback date never flashes */
    dateReady: boolean
    eyebrow: string
    title: string
    paragraphs: string[]
}

interface MeetingSource {
    slug: string
    /** i18n namespace holding eyebrow / title / paragraphs */
    key: string
    /** The same event in "News" (admin): its date is shown here, so both pages always match */
    newsId?: string
    /** Fallback date, used only when the linked news item is unavailable */
    date?: string
    gallery: string[]
    /** Defaults to `center` */
    coverPosition?: string
}

// Static copies of meetings from "/events/meetings/<id>", kept independent of the CMS;
// only the dates come from the linked news items (`newsId`).
// Undated new entries appear first; dated cards follow in newest-first order.
// Slugs must match the `:slug(...)` pattern of the `council-members-corporation-meeting` route.
const MEETINGS: MeetingSource[] = [
    {
        slug: 'cafa-memorandum',
        key: 'corporationPage.cafaMemorandum',
        newsId: '01a206d8-30c5-73e9-a508-f47a3dcc6689',
        date: '2026-11-16',
        gallery: [cafa3, cafa1, cafa2],
    },
    {
        // /events/meetings/01a100f8-2491-7328-a44e-9c14180ca294 (+ an extra cover photo prepended)
        slug: 'raic-cac-strategic-session',
        key: 'corporationPage.raicCacSession',
        newsId: '01a1a49d-d249-740a-ab0d-941752a1e844',
        date: '2026-06-18',
        // 4:3 photo: anchor to the top so the emblem, captions and all signatories stay in the 3:2 card
        // frame — only the empty front edge of the table falls outside.
        coverPosition: 'center top',
        gallery: [raic1, raic2, raic3, raic4, raic5, raic6, raic7, raic8, raic9, raic10, raic11],
    },
    {
        // /events/meetings/01a17bea-e03a-73fa-8c89-e2bf57503dbe
        slug: 'amcham-memorandum',
        key: 'corporationPage.amchamMemorandum',
        newsId: '01a1a49a-5c0b-70fa-a3b8-bc95e12a6c80',
        date: '2026-10-27',
        gallery: [amcham1, amcham2, amcham3, amcham4, amcham5, amcham6, amcham7, amcham8, amcham9],
    },
    {
        // EUROUZ × FIC memorandum — content and photos provided directly (no CMS source)
        slug: 'eurouz-memorandum',
        key: 'corporationPage.eurouzMemorandum',
        newsId: '01a1a497-2a24-758a-8485-4c55bc93fe51',
        date: '2026-11-03',
        gallery: [eurouz1, eurouz2, eurouz3, eurouz4, eurouz5],
    },
]

export function useCorporationMeetings() {
    const { t, tm, rt } = useI18n()
    const newsStore = useNewsStore()

    // Dates are taken from the linked news items, as in "News" and on the home page.
    newsStore.fetchLookup()

    return computed<CorporationMeeting[]>(() =>
        MEETINGS.map(({ slug, key, newsId, date: fallbackDate, gallery, coverPosition = 'center' }) => {
            const paragraphs = tm(`${key}.paragraphs`)
            const newsDate = newsId ? newsStore.lookup[newsId]?.date : null
            const date = newsDate ? tashkentDay(newsDate) : fallbackDate

            return {
                slug,
                cover: gallery[0],
                coverPosition,
                gallery,
                date,
                dateLabel: date ? new Date(date).toLocaleDateString('en-GB', { timeZone: TASHKENT_TIME_ZONE }).replace(/\//g, '.') : '',
                dateReady: !newsId || newsStore.lookupLoaded,
                eyebrow: t(`${key}.eyebrow`),
                title: t(`${key}.title`),
                paragraphs: Array.isArray(paragraphs) ? paragraphs.map((item) => rt(item as string)) : [],
            }
        }).sort((a, b) => {
            if (!a.date) return b.date ? -1 : 0
            if (!b.date) return 1
            return b.date.localeCompare(a.date)
        })
    )
}
