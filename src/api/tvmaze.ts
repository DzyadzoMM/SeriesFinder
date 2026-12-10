const API_URL = 'https://api.tvmaze.com/shows?page=0'
const SEARCH_URL = 'https://api.tvmaze.com/search/shows?q='
const SHOWS_LIMIT = 20
const CAST_LIMIT = 6

type Country = { name: string }

export type Show = {
  id: number
  name: string
  image: { medium: string; original: string } | null
  rating: { average: number | null } | null
  network: { country: Country | null } | null
  webChannel: { country: Country | null } | null
  premiered: string | null
  ended: string | null
  summary: string | null
}

type CastPerson = {
  id: number
  name: string
  image: { medium: string; original: string } | null
}

type CastEntry = {
  person: CastPerson
  character: { name: string } | null
}

/** One actor with all the characters they play in the show. */
export type CastMember = {
  person: CastPerson
  characters: string[]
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

export async function fetchCast(showId: number, signal: AbortSignal): Promise<CastMember[]> {
  const res = await fetch(`https://api.tvmaze.com/shows/${showId}/cast`, { signal })
  if (!res.ok) {
    throw new Error(`TVmaze request failed: ${res.status}`)
  }
  const data: unknown = await res.json()
  if (!Array.isArray(data)) {
    throw new Error('TVmaze returned an unexpected response')
  }
  // TVmaze returns one entry per character, so an actor with several roles appears several times.
  const byPerson = new Map<number, CastMember>()
  for (const { person, character } of data as CastEntry[]) {
    let member = byPerson.get(person.id)
    if (!member) {
      member = { person, characters: [] }
      byPerson.set(person.id, member)
    }
    if (character) member.characters.push(character.name)
  }
  return [...byPerson.values()].slice(0, CAST_LIMIT)
}

/** Release years: "2013–2015", "2019–" for a running show, or null without a premiere date. */
export function getYears(show: Show): string | null {
  const start = show.premiered?.slice(0, 4)
  if (!start) return null
  const end = show.ended?.slice(0, 4)
  if (end === start) return start
  return `${start}–${end ?? ''}`
}

/** TVmaze summaries are HTML. Parse in a detached document and keep only the text. */
export function stripHtml(html: string | null): string | null {
  if (!html) return null
  const { body } = new DOMParser().parseFromString(html, 'text/html')
  // Keep paragraphs apart: "<p>a.</p><p>b.</p>" must read "a. b.", not "a.b.".
  body.querySelectorAll('p, br').forEach((el) => el.after(' '))
  const text = body.textContent?.replace(/\s+/g, ' ').trim()
  return text || null
}
