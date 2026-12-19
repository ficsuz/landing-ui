import { defineStore } from 'pinia'
import { ref } from 'vue'
import { newsService } from '../services/index.service'
import type { NewsItem, NewsPayload } from '../types'

export const useNewsStore = defineStore('news', () => {
    const items   = ref<NewsItem[]>([])
    const current = ref<NewsItem | null>(null)
    const total   = ref(0)
    const loading = ref(false)
    const error   = ref<string | null>(null)
    const page    = ref(1)
    const PAGE_SIZE = 9

    // News keyed by id, for pages that reference news items (cooperation dates).
    // Kept apart from `items`, so it never disturbs the news list and its paging.
    const lookup       = ref<Record<string, NewsItem>>({})
    const lookupLoaded = ref(false)
    const LOOKUP_SIZE  = 100

    async function fetchLookup() {
        try {
            const res = await newsService.getAll({ page: 1, limit: LOOKUP_SIZE })
            lookup.value = Object.fromEntries(res.data.map((item) => [item.id, item]))
        } catch (e: any) {
            error.value = e?.message ?? 'Error'
        } finally {
            lookupLoaded.value = true
        }
    }

    async function fetchItems(reset = false) {
        if (reset) {
            items.value = []
            page.value  = 1
        }
        loading.value = true
        error.value   = null
        try {
            const res = await newsService.getAll({ page: page.value, limit: PAGE_SIZE })
            items.value.push(...res.data)
            total.value = res.meta.pagination.total
            page.value++
        } catch (e: any) {
            error.value = e?.message ?? 'Error'
        } finally {
            loading.value = false
        }
    }

    async function fetchAll(params: { page?: number; limit?: number; search?: string } = {}) {
        loading.value = true
        error.value   = null
        try {
            const res = await newsService.getAll(params)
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

    async function fetchOne(id: string) {
        loading.value = true
        error.value   = null
        try {
            const res = await newsService.getOne(id)
            current.value = res.data ?? null
            return res.data
        } catch (e: any) {
            current.value = null
            error.value = e?.message ?? 'Error'
            throw e
        } finally {
            loading.value = false
        }
    }

    async function createItem(payload: NewsPayload) {
        const res = await newsService.create(payload)
        if (res.success && res.data) {
            items.value.unshift(res.data)
        }
        return res
    }

    async function updateItem(id: string, payload: Partial<NewsPayload>) {
        const res = await newsService.update(id, payload)
        if (res.success && res.data) {
            const idx = items.value.findIndex(i => i.id === id)
            if (idx !== -1) items.value[idx] = res.data
        }
        return res
    }

    async function deleteItem(id: string) {
        const res = await newsService.remove(id)
        if (res.success) {
            items.value = items.value.filter(i => i.id !== id)
        }
        return res
    }

    const hasMore = () => items.value.length < total.value

    return { items, current, total, loading, error, lookup, lookupLoaded, fetchItems, fetchAll, fetchOne, fetchLookup, createItem, updateItem, deleteItem, hasMore }
})
