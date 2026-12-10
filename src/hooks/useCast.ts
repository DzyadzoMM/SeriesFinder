import { useEffect, useState } from 'react'
import { fetchCast, type CastMember } from '../api/tvmaze'

type CastState =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; cast: CastMember[] }

type CastResult = { showId: number } & (
  | { status: 'error'; error: string }
  | { status: 'success'; cast: CastMember[] }
)

export function useCast(showId: number): CastState {
  const [result, setResult] = useState<CastResult | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchCast(showId, controller.signal)
      .then((cast) => setResult({ showId, status: 'success', cast }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setResult({
          showId,
          status: 'error',
          error: err instanceof Error ? err.message : String(err),
        })
      })
    return () => controller.abort()
  }, [showId])

  // Cast of a previously opened show is stale: show loading until the current one arrives.
  if (!result || result.showId !== showId) return { status: 'loading' }
  return result
}
