import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'
import { meetingsService } from '../services/index.service'
import type { Meeting, MeetingPayload, MeetingListParams } from '../types'

export const useMeetingsStore = defineStore('meetings', () => {
    const items   = ref<Meeting[]>([])
    const current = ref<Meeting | null>(null)
    const total   = ref(0)
    const loading = ref(false)
    const error   = ref<string | null>(null)

    async function fetchAll(params: MeetingListParams = {}) {
        loading.value = true
        error.value   = null
        try {
            const res = await meetingsService.getAll(params)
            items.value = res.data
            total.value = res.meta.pagination.total
            return res
        } catch (e: any) {
            error.value = e?.message ?? 'Error'
            throw e
        } finally {
            loading.value = false
        }
    }

    // --- Public feed (website infinite scroll) ---
    // Kept in the store so "back" from a meeting detail page shows the same
    // already-loaded list instead of starting again from page 1.
    const FEED_PAGE_SIZE = 12
    const feed = reactive({
        items: [] as Meeting[],
        page: 0,
        hasNext: true,
        loading: false,
        failed: false,
        scrollY: 0,
    })
    let feedGeneration = 0

    function resetFeed() {
        feedGeneration++ // drop any in-flight page of the previous feed
        Object.assign(feed, { items: [], page: 0, hasNext: true, loading: false, failed: false, scrollY: 0 })
    }

    async function loadFeedNext() {
        if (feed.loading || !feed.hasNext) return
        const generation = feedGeneration
        feed.loading = true
        feed.failed = false
        try {
            const res = await meetingsService.getAll({ page: feed.page + 1, limit: FEED_PAGE_SIZE, status: 1 })
            if (generation !== feedGeneration) return
            // Order is stable server-side (date, createdAt, id); the id check only
            // guards against a meeting added between two page requests.
            const seen = new Set(feed.items.map((m) => m.id))
            feed.items.push(...res.data.filter((m) => !seen.has(m.id)))
            feed.page = res.meta.pagination.page
            feed.hasNext = res.meta.pagination.hasNext
        } catch {
            if (generation === feedGeneration) feed.failed = true
        } finally {
            if (generation === feedGeneration) feed.loading = false
        }
    }

    async function fetchOne(id: string) {
        loading.value = true
        error.value   = null
        try {
            const res = await meetingsService.getOne(id)
            current.value = res.data ?? null
            return res.data
        } catch (e: any) {
            error.value = e?.message ?? 'Error'
            throw e
        } finally {
            loading.value = false
        }
    }

    async function createItem(payload: MeetingPayload) {
        const res = await meetingsService.create(payload)
        if (res.success && res.data) {
            items.value.unshift(res.data)
        }
        return res
    }

    async function updateItem(id: string, payload: Partial<MeetingPayload>) {
        const res = await meetingsService.update(id, payload)
        if (res.success && res.data) {
            const idx = items.value.findIndex(i => i.id === id)
            if (idx !== -1) items.value[idx] = res.data
        }
        return res
    }

    async function deleteItem(id: string) {
        const res = await meetingsService.remove(id)
        if (res.success) {
            items.value = items.value.filter(i => i.id !== id)
        }
        return res
    }

    return { items, current, total, loading, error, feed, fetchAll, fetchOne, resetFeed, loadFeedNext, createItem, updateItem, deleteItem }
})
