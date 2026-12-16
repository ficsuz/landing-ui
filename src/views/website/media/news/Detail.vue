<template>
    <div v-loading="newsStore.loading && !item" class="bg-white min-h-[50vh]">
        <div v-if="item" class="py-12 md:py-20">
            <div class="page-container">
                <!-- Back button -->
                <button
                    type="button"
                    class="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1a1e2e] border border-[#d0d5dd] px-4 py-2 rounded-full mb-10 hover:bg-[#1a1e2e] hover:text-white hover:border-[#1a1e2e] transition-all duration-200"
                    @click="goBack"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    {{ $t('common.back') }}
                </button>

                <article class="max-w-4xl mx-auto">
                    <!-- Title -->
                    <h1 class="font-black text-[clamp(26px,4vw,46px)] text-[#1a1e2e] leading-tight mb-6">
                        {{ title }}
                    </h1>

                    <!-- Date -->
                    <div v-if="date" class="flex items-center gap-1.5 text-[13px] text-[#8a94a6] pb-8 border-b border-[#eef0f4]">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        <time :datetime="item.date || item.createdAt">{{ date }}</time>
                    </div>

                    <!-- Cover image (natural aspect — news images come in different formats) -->
                    <div v-if="imageUrl" class="mt-8 rounded-2xl overflow-hidden bg-[#f7f8fa]">
                        <img :src="imageUrl" :alt="title" class="w-full h-auto max-h-[640px] object-contain mx-auto block" />
                    </div>

                    <!-- Text -->
                    <div v-if="htmlContent" class="news-body mt-10 md:mt-12" v-html="htmlContent" />

                    <!-- Original post (LinkedIn…) -->
                    <div v-if="item.otherLink" class="mt-10 md:mt-12">
                        <a
                            :href="item.otherLink"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 border border-[#d0d5dd] text-[#1a1e2e] font-semibold text-[15px] px-7 py-3 rounded-full transition-all duration-200 hover:bg-[#1a1e2e] hover:text-white hover:border-[#1a1e2e]"
                        >
                            {{ isLinkedIn ? $t('mediaPage.newsLinkedIn') : $t('mediaPage.newsSource') }}
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M7 17L17 7M8 7h9v9" />
                            </svg>
                        </a>
                    </div>
                </article>
            </div>
        </div>

        <div v-else-if="!newsStore.loading" class="py-24 text-center text-[#8a94a6]">
            {{ $t('common.noData') }}
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { useNewsStore } from '@/features/news/store'
import { resolveTranslation } from '@/utils/i18n'
import { getMediaUrl } from '@/utils/media'
import { TASHKENT_TIME_ZONE } from '@/utils/date'
import { renderRichText } from '@/utils/richText'
import { useSeo } from '@/composables/useSeo'
import { truncateDescription, SITE_URL } from '@/constants/seo.constants'

const { locale } = useI18n()
const route = useRoute()
const router = useRouter()
const newsStore = useNewsStore()

// Only show the loaded item if it is the one in the URL (the store keeps the previous one meanwhile)
const item = computed(() => {
    const current = newsStore.current
    return current && String(current.id) === String(route.params.id) && current.status === 1 ? current : null
})

const title = computed(() => resolveTranslation(item.value?.title, locale.value))
const imageUrl = computed(() => getMediaUrl(item.value?.imageId))
const htmlContent = computed(() => {
    const text = resolveTranslation(item.value?.content, locale.value)
    return text.trim() ? renderRichText(text) : ''
})
const isLinkedIn = computed(() => /(^|\.)linkedin\.com$/i.test(hostOf(item.value?.otherLink)))

const date = computed(() => {
    const iso = item.value?.date || item.value?.createdAt
    if (!iso) return ''
    const d = new Date(iso)
    return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { timeZone: TASHKENT_TIME_ZONE }).replace(/\//g, '.')
})

function hostOf(url?: string | null): string {
    if (!url) return ''
    try {
        return new URL(url).hostname
    } catch {
        return ''
    }
}

/** Back to where the visitor came from, or to the news list when the page was opened directly. */
function goBack() {
    if (window.history.state?.back) router.back()
    else router.push({ name: 'media' })
}

useSeo(() => {
    const n = item.value
    if (!n) return null
    const description = truncateDescription(htmlContent.value || title.value)
    const image = imageUrl.value || undefined
    const published = n.date || n.createdAt
    return {
        title: title.value,
        description,
        image,
        type: 'article',
        publishedTime: published || undefined,
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            headline: title.value,
            description,
            image: image ? [image.startsWith('http') ? image : `${SITE_URL}${image}`] : undefined,
            datePublished: published || undefined,
            inLanguage: locale.value,
            publisher: { '@id': `${SITE_URL}/#organization` },
        },
    }
})

watch(
    () => route.params.id,
    (id) => {
        if (id) newsStore.fetchOne(String(id)).catch(() => undefined)
    },
    { immediate: true }
)
</script>

<style scoped>
.news-body {
    font-size: clamp(15px, 1.3vw, 18px);
    color: #444;
    line-height: 1.8;
    word-break: break-word;
}

.news-body :deep(p) {
    margin-bottom: 1.1em;
}

.news-body :deep(p:last-child) {
    margin-bottom: 0;
}

.news-body :deep(a) {
    color: #2563eb;
    text-decoration: underline;
}

.news-body :deep(ul),
.news-body :deep(ol) {
    padding-left: 1.4em;
    margin-bottom: 1.1em;
}

.news-body :deep(ul) {
    list-style: disc;
}

.news-body :deep(ol) {
    list-style: decimal;
}

.news-body :deep(strong),
.news-body :deep(b) {
    color: #1a1e2e;
    font-weight: 700;
}
</style>
