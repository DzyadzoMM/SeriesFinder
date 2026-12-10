import { useState } from 'react'
import type { Show } from './api/tvmaze'
import { LoadingSpinner } from './components/LoadingSpinner'
import { SearchInput } from './components/SearchInput'
import { ShowCard } from './components/ShowCard'
import { ShowDetailsModal } from './components/ShowDetailsModal'
import { ThemeToggle } from './components/ThemeToggle'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import { useShows } from './hooks/useShows'

function App() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, 300)
  const state = useShows(debouncedQuery)
  const [selectedShow, setSelectedShow] = useState<Show | null>(null)

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-surface" inert={selectedShow !== null}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Series<span className="text-accent">Finder</span>
          </h1>
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8" inert={selectedShow !== null}>
        <SearchInput value={query} onChange={setQuery} />
        {state.status === 'loading' && <LoadingSpinner />}
        {state.status === 'error' && (
          <p role="alert" className="py-24 text-center text-muted">
            Не вдалося завантажити серіали: {state.error}
          </p>
        )}
        {state.status === 'success' && state.shows.length === 0 && (
          <p className="py-24 text-center text-muted">За вашим пошуком нічого не знайдено</p>
        )}
        {state.status === 'success' && state.shows.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {state.shows.map((show) => (
              <ShowCard key={show.id} show={show} onSelect={setSelectedShow} />
            ))}
          </div>
        )}
      </main>
      {selectedShow && (
        <ShowDetailsModal show={selectedShow} onClose={() => setSelectedShow(null)} />
      )}
    </div>
  )
}

export default App
