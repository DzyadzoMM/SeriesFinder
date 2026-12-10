import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { getCountry, getYears, stripHtml, type CastMember, type Show } from '../api/tvmaze'
import { useCast } from '../hooks/useCast'
import { LoadingSpinner } from './LoadingSpinner'
import { StarRating } from './StarRating'

type ShowDetailsModalProps = {
  show: Show
  onClose: () => void
}

// A custom overlay instead of <dialog>: the modal must close only by the × button
// or a click outside it, and Chrome may close a <dialog> on a repeated Escape.
export function ShowDetailsModal({ show, onClose }: ShowDetailsModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  // Read during the first render, before the page behind the modal becomes inert.
  const [opener] = useState(() => document.activeElement as HTMLElement | null)
  const pressStartedOnOverlay = useRef(false)
  const cast = useCast(show.id)

  const rating = show.rating?.average ?? null
  const country = getCountry(show)
  const years = getYears(show)
  const summary = stripHtml(show.summary)

  useEffect(() => {
    closeButtonRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      opener?.focus()
    }
  }, [opener])

  function handleOverlayMouseDown(event: MouseEvent<HTMLDivElement>) {
    pressStartedOnOverlay.current = event.target === event.currentTarget
  }

  // Close only when the press also started on the overlay. A text selection that starts
  // in the dialog and ends on the overlay fires a click on the overlay too.
  function handleOverlayClick(event: MouseEvent<HTMLDivElement>) {
    if (pressStartedOnOverlay.current && event.target === event.currentTarget) onClose()
    pressStartedOnOverlay.current = false
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onMouseDown={handleOverlayMouseDown}
      onClick={handleOverlayClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-border bg-surface shadow-xl"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Закрити"
          title="Закрити"
          className="absolute top-3 right-3 z-10 rounded-full border border-border bg-surface p-1.5 text-foreground hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="flex flex-col gap-6 p-6 sm:flex-row">
          {show.image && (
            <img
              src={show.image.original}
              alt={show.name}
              className="aspect-[210/295] w-full self-start rounded-md object-cover sm:w-56 sm:shrink-0"
            />
          )}
          <div className="flex min-w-0 flex-col gap-4">
            <h2 id={titleId} className="pr-10 text-2xl font-bold leading-tight">
              {show.name}
            </h2>
            <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 text-sm">
              {rating !== null && (
                <>
                  <dt className="text-muted">Рейтинг</dt>
                  <dd>
                    <StarRating rating={rating} />
                  </dd>
                </>
              )}
              {country && (
                <>
                  <dt className="text-muted">Країна</dt>
                  <dd>{country}</dd>
                </>
              )}
              {years && (
                <>
                  <dt className="text-muted">Роки випуску</dt>
                  <dd>{years}</dd>
                </>
              )}
            </dl>
            {summary && (
              <section>
                <h3 className="mb-1 font-semibold">Опис</h3>
                <p className="text-sm leading-relaxed">{summary}</p>
              </section>
            )}
          </div>
        </div>

        <CastSection state={cast} />
      </div>
    </div>
  )
}

function CastSection({ state }: { state: ReturnType<typeof useCast> }) {
  if (state.status === 'success' && state.cast.length === 0) return null

  return (
    <section className="border-t border-border p-6">
      <h3 className="mb-3 font-semibold">Головні актори</h3>
      {state.status === 'loading' && <LoadingSpinner />}
      {state.status === 'error' && (
        <p role="alert" className="text-sm text-muted">
          Не вдалося завантажити акторів
        </p>
      )}
      {state.status === 'success' && (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {state.cast.map((member) => (
            <CastItem key={member.person.id} member={member} />
          ))}
        </ul>
      )}
    </section>
  )
}

function CastItem({ member }: { member: CastMember }) {
  const { person, characters } = member

  return (
    <li className="flex items-center gap-3">
      {person.image ? (
        <img
          src={person.image.medium}
          alt={person.name}
          loading="lazy"
          className="size-12 shrink-0 rounded-full object-cover"
        />
      ) : (
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-background font-semibold text-muted"
          aria-hidden="true"
        >
          {person.name.charAt(0)}
        </span>
      )}
      <div className="min-w-0 text-sm">
        <p className="truncate font-medium">{person.name}</p>
        {characters.length > 0 && (
          <p className="truncate text-muted" title={characters.join(', ')}>
            as {characters.join(', ')}
          </p>
        )}
      </div>
    </li>
  )
}
