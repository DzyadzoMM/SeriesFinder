const API_URL = 'https://api.tvmaze.com/shows?page=0'
const SEARCH_URL = 'https://api.tvmaze.com/search/shows?q='
const SHOWS_LIMIT = 20

type Country = { name: string }

export type Show = {
  id: number
  name: string
  image: { medium: string; original: string } | null
  rating: { average: number | null } | null
  network: { country: Country | null } | null
  webChannel: { country: Country | null } | null
}

export async function fetchShows(signal: AbortSignal, query = ''): Promise<Show[]> {
  const trimmed = query.trim()
  const url = trimmed ? SEARCH_URL + encodeURIComponent(trimmed) : API_URL
  const res = await fetch(url, { signal })
  if (!res.ok) {
    throw new Error(`TVmaze request failed: ${res.status}`)
  }
  const data: unknown = await res.json()
  if (!Array.isArray(data)) {
    throw new Error('TVmaze returned an unexpected response')
  }
  if (trimmed) {
    return (data as { show: Show }[]).map((result) => result.show)
  }
  return (data as Show[]).slice(0, SHOWS_LIMIT)
}

export function getCountry(show: Show): string | null {
  return show.network?.country?.name ?? show.webChannel?.country?.name ?? null
}
