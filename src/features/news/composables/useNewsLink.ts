import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { resolveTranslation } from '@/utils/i18n'
import type { NewsItem } from '../types'

/** Where a news card leads: its own page when it has text, otherwise the external post (LinkedIn…). */
export function useNewsLink() {
    const { locale } = useI18n()
    const router = useRouter()

    /** Whether the item has body text in the current language (empty editor markup doesn't count). */
    function hasText(item: NewsItem): boolean {
        return resolveTranslation(item.content, locale.value).replace(/<[^>]*>|&nbsp;/g, '').trim().length > 0
    }

    /** Opens the news item; returns false when there is nowhere to go. */
    function openItem(item: NewsItem): boolean {
        if (hasText(item)) {
            router.push({ name: 'media-news-detail', params: { id: item.id } })
            return true
        }
        if (item.otherLink) {
            window.open(item.otherLink, '_blank', 'noopener')
            return true
        }
        return false
    }

    return { hasText, openItem }
}
