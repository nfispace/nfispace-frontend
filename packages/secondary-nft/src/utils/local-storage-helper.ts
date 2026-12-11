const RECENT_SEARCH_HISTORY = 'recent_search_history'

export const recentSearchHistory = {
    load: () => (typeof window !== 'undefined' ? localStorage.getItem(RECENT_SEARCH_HISTORY) : undefined),
    set: (newRecentSearch: string) => localStorage.setItem(RECENT_SEARCH_HISTORY, newRecentSearch),
    reset: () => localStorage.removeItem(RECENT_SEARCH_HISTORY)
}
