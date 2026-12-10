import { LoadingSpinner } from './components/LoadingSpinner'
import { ShowCard } from './components/ShowCard'
import { useShows } from './hooks/useShows'

function App() {
  const state = useShows()

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Series<span className="text-accent">Finder</span>
          </h1>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        {state.status === 'loading' && <LoadingSpinner />}
        {state.status === 'error' && (
          <p role="alert" className="py-24 text-center text-muted">
            Не вдалося завантажити серіали: {state.error}
          </p>
        )}
        {state.status === 'success' && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {state.shows.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
