import { useEffect, useState } from 'react'
import { fetchShows, type Show } from '../api/tvmaze'

type ShowsState =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; shows: Show[] }

type ShowsResult = { query: string } & (
  | { status: 'error'; error: string }
  | { status: 'success'; shows: Show[] }
)

export function useShows(rawQuery: string): ShowsState {
  // fetchShows ignores surrounding spaces, so "girls" and "girls " are the same request.
  const query = rawQuery.trim()
  const [result, setResult] = useState<ShowsResult | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchShows(controller.signal, query)
      .then((shows) => setResult({ query, status: 'success', shows }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setResult({
          query,
          status: 'error',
          error: err instanceof Error ? err.message : String(err),
        })
      })
    return () => controller.abort()
  }, [query])

  // Results for an older query are stale: show loading until the current one arrives.
  if (!result || result.query !== query) return { status: 'loading' }
  return result
}
