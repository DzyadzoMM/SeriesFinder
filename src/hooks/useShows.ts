import { useEffect, useState } from 'react'
import { fetchShows, type Show } from '../api/tvmaze'

type ShowsState =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; shows: Show[] }

export function useShows(): ShowsState {
  const [state, setState] = useState<ShowsState>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    fetchShows(controller.signal)
      .then((shows) => setState({ status: 'success', shows }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setState({
          status: 'error',
          error: err instanceof Error ? err.message : String(err),
        })
      })
    return () => controller.abort()
  }, [])

  return state
}
