import { getCountry, type Show } from '../api/tvmaze'
import { StarRating } from './StarRating'

type ShowCardProps = {
  show: Show
  onSelect: (show: Show) => void
}

export function ShowCard({ show, onSelect }: ShowCardProps) {
  const country = getCountry(show)

  return (
    <article className="overflow-hidden rounded-lg border border-border bg-surface shadow-sm transition-colors hover:border-accent">
      <button
        type="button"
        onClick={() => onSelect(show)}
        className="flex h-full w-full cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
      >
        {show.image ? (
          <img
            src={show.image.medium}
            alt={show.name}
            loading="lazy"
            className="aspect-[210/295] w-full object-cover"
          />
        ) : (
          <div className="flex aspect-[210/295] w-full items-center justify-center bg-background text-sm text-muted">
            Немає зображення
          </div>
        )}
        <div className="flex w-full flex-1 flex-col gap-1 p-3">
          <h2 className="font-semibold leading-tight">{show.name}</h2>
          <p className="text-sm text-muted">{country ?? 'Країна невідома'}</p>
          <div className="mt-auto pt-1">
            <StarRating rating={show.rating?.average ?? null} />
          </div>
        </div>
      </button>
    </article>
  )
}
