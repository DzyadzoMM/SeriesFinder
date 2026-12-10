import { getCountry, type Show } from '../api/tvmaze'
import { StarRating } from './StarRating'

export function ShowCard({ show }: { show: Show }) {
  const country = getCountry(show)

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-sm">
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
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h2 className="font-semibold leading-tight">{show.name}</h2>
        <p className="text-sm text-muted">{country ?? 'Країна невідома'}</p>
        <div className="mt-auto pt-1">
          <StarRating rating={show.rating?.average ?? null} />
        </div>
      </div>
    </article>
  )
}
