const API_URL = 'https://api.tvmaze.com/shows?page=0'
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

export async function fetchShows(signal: AbortSignal): Promise<Show[]> {
  const res = await fetch(API_URL, { signal })
  if (!res.ok) {
    throw new Error(`TVmaze request failed: ${res.status}`)
  }
  const shows: unknown = await res.json()
  if (!Array.isArray(shows)) {
    throw new Error('TVmaze returned an unexpected response')
  }
  return (shows as Show[]).slice(0, SHOWS_LIMIT)
}

export function getCountry(show: Show): string | null {
  return show.network?.country?.name ?? show.webChannel?.country?.name ?? null
}
