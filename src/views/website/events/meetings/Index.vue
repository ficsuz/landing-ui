<template>
    <div class="meetings-page">
        <section class="bg-[#f7f8fa] py-12 md:py-16">
            <div class="page-container">
                <div v-loading="feed.loading && feed.items.length === 0" :aria-busy="feed.loading" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 min-h-[120px]">
                    <router-link
                        v-for="m in feed.items"
                        :key="m.id"
                        :to="{ name: 'events-meetings-detail', params: { id: m.id } }"
                        class="group flex flex-col rounded-2xl overflow-hidden bg-white border border-[#eef0f4] shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.11)] hover:-translate-y-1 transition-all duration-300"
                    >
                        <!-- Image slider -->
                        <div class="relative overflow-hidden aspect-[16/10] shrink-0 transition-transform duration-1500 group-hover:scale-105">
                            <CardImageSlider :image-ids="m.imageIds" :alt="resolveTranslation(m.title, locale)" />
                        </div>

                        <!-- Body -->
                        <div class="flex flex-col flex-1 p-5 md:p-6">
                            <p
                                v-if="resolveTranslation(m.subject, locale)"
                                class="text-[11px] font-bold tracking-widest uppercase text-[#4361ee] mb-2"
                            >
                                {{ resolveTranslation(m.subject, locale) }}
                            </p>

                            <h3 class="font-bold text-[16px] md:text-[17px] text-[#1a1e2e] leading-snug line-clamp-3 flex-1">
                                {{ resolveTranslation(m.title, locale) }}
                            </h3>

                            <!-- Footer: date + arrow -->
                            <div class="mt-4 pt-4 border-t border-[#eef0f4] flex items-center justify-between">
                                <span class="text-[14px] text-[#8a94a6] flex items-center gap-1.5">
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    >
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                        <line x1="16" y1="2" x2="16" y2="6" />
                                        <line x1="8" y1="2" x2="8" y2="6" />
                                        <line x1="3" y1="10" x2="21" y2="10" />
                                    </svg>
                                    {{ formatDate(m.date || m.createdAt) }}
                                </span>
                                <span
                                    class="w-8 h-8 rounded-full flex items-center justify-center bg-[#f7f8fa] group-hover:bg-[#1a1e2e] transition-colors duration-300"
                                >
                                    <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2.5"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        class="text-[#8a94a6] group-hover:text-white transition-colors duration-300"
                                    >
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </router-link>
                </div>

                <div v-if="feed.failed" role="alert" class="py-12 text-center">
                    <p class="text-[#505a63] mb-5">{{ $t('eventsPage.meetingsPage.loadError') }}</p>
                    <button type="button" :disabled="feed.loading" class="inline-flex rounded-full border border-[#d0d5dd] px-7 py-3 font-semibold text-[#1a1e2e] disabled:opacity-50" @click="meetingsStore.loadFeedNext()">
                        {{ $t('eventsPage.meetingsPage.retry') }}
                    </button>
                </div>

                <WebEmptyState
                    v-if="!feed.loading && !feed.failed && !feed.hasNext && feed.items.length === 0"
                    :title="$t('eventsPage.meetingsPage.emptyTitle')"
                    :text="$t('eventsPage.meetingsPage.emptyText')"
                >
                    <template #icon>
                        <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="3" y="8" width="20" height="20" rx="5" stroke="currentColor" stroke-width="2" />
                            <path d="M13 14v8M9 18h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                            <path d="M25 12h2a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-2" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                            <path d="M29 16v4" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                        </svg>
                    </template>
                </WebEmptyState>

                <!-- Infinite scroll: the next page loads as this marker nears the viewport.
                     The button is the keyboard / assistive-tech fallback. -->
                <div v-if="feed.items.length > 0 && !feed.failed" class="meetings-more">
                    <div ref="sentinelRef" aria-hidden="true" class="meetings-more__sentinel" />
                    <span v-if="feed.loading" class="meetings-more__spinner" role="status" :aria-label="$t('eventsPage.meetingsPage.loading')" />
                    <button
                        v-else-if="feed.hasNext"
                        type="button"
                        class="inline-flex items-center gap-2 border border-[#d0d5dd] text-[#1a1e2e] font-semibold text-[15px] px-7 py-3 rounded-full transition-all duration-200 hover:bg-[#1a1e2e] hover:text-white hover:border-[#1a1e2e]"
                        @click="meetingsStore.loadFeedNext()"
                    >
                        {{ $t('eventsPage.meetingsPage.loadMore') }}
                    </button>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { onBeforeRouteLeave } from 'vue-router'
import WebEmptyState from '@/components/website/WebEmptyState.vue'
import CardImageSlider from '@/components/website/CardImageSlider.vue'
import { useMeetingsStore } from '@/features/meetings/store'
import { resolveTranslation } from '@/utils/i18n'
import { TASHKENT_TIME_ZONE } from '@/utils/date'

const { locale } = useI18n()
const meetingsStore = useMeetingsStore()
const feed = meetingsStore.feed
const sentinelRef = ref<HTMLElement | null>(null)

// WebsiteLayout is the scroll container (not window): distance to the list end
// is measured against it, and scroll is saved/restored on it.
const scroller = () => document.querySelector<HTMLElement>('.website-layout')

// Start loading the next page this far before the list end comes into view.
const PREFETCH_PX = 800

// Coming "back" from a meeting detail page: keep the loaded list and scroll
// position. Any other visit starts a fresh feed so new meetings show up.
const DETAIL_PATH = /\/events\/meetings\/[^/?#]+/
const isBackFromDetail = () => {
    const forward = window.history.state?.forward
    return typeof forward === 'string' && DETAIL_PATH.test(forward)
}

// A scroll check rather than an IntersectionObserver: dragging the scrollbar or
// pressing End jumps past the list end within one frame, which an observer never
// reports, and the feed would stall. "Is the end above the fold + margin?" can't
// be skipped over. A failed page waits for "Try again" instead of looping.
let frame = 0
function checkNearEnd() {
    frame = 0
    const el = sentinelRef.value
    const root = scroller()
    if (!el || !root || feed.loading || feed.failed || !feed.hasNext) return
    if (el.getBoundingClientRect().top - root.getBoundingClientRect().bottom < PREFETCH_PX) {
        meetingsStore.loadFeedNext()
    }
}
const scheduleCheck = () => {
    if (!frame) frame = requestAnimationFrame(checkNearEnd)
}

let scrollRoot: HTMLElement | null = null

onMounted(async () => {
    const restoring = isBackFromDetail() && feed.items.length > 0
    if (!restoring) meetingsStore.resetFeed()

    scrollRoot = scroller()
    scrollRoot?.addEventListener('scroll', scheduleCheck, { passive: true })
    window.addEventListener('resize', scheduleCheck, { passive: true })

    if (restoring) {
        const y = feed.scrollY
        await nextTick()
        // After WebsiteLayout's own scroll-to-top on route change.
        requestAnimationFrame(() => {
            scroller()?.scrollTo({ top: y, behavior: 'instant' })
            scheduleCheck()
        })
    } else {
        await meetingsStore.loadFeedNext()
    }
})

// After every page (and when the list first renders) re-check: on a tall screen
// the end may still be in view, so keep loading until it is pushed below.
watch(
    () => [sentinelRef.value, feed.loading] as const,
    ([el, busy]) => {
        if (el && !busy) scheduleCheck()
    },
    { flush: 'post' },
)

onBeforeRouteLeave(() => {
    feed.scrollY = scroller()?.scrollTop ?? 0
})

onBeforeUnmount(() => {
    scrollRoot?.removeEventListener('scroll', scheduleCheck)
    window.removeEventListener('resize', scheduleCheck)
    if (frame) cancelAnimationFrame(frame)
})

function formatDate(iso?: string | null) {
    if (!iso) return ''
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return ''
    return d.toLocaleDateString('en-GB', { timeZone: TASHKENT_TIME_ZONE }).replace(/\//g, '.')
}

</script>

<style scoped lang="scss">
.meetings-more {
    position: relative;
    display: flex;
    justify-content: center;
    min-height: 48px;
    margin-top: 32px;

    &__sentinel {
        position: absolute;
        top: 0;
        left: 0;
        width: 1px;
        height: 1px;
    }

    &__spinner {
        width: 32px;
        height: 32px;
        border: 3px solid #eef0f4;
        border-top-color: #1a1e2e;
        border-radius: 999px;
        animation: meetings-spin 0.8s linear infinite;
    }
}

@keyframes meetings-spin {
    to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
    .meetings-more__spinner { animation-duration: 2.4s; }
}

</style>
