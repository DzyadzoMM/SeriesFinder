const STAR_COUNT = 5
const STAR_PATH =
  'M12 2l2.9 6.26 6.85.74-5.1 4.63 1.42 6.75L12 16.9l-6.07 3.48 1.42-6.75-5.1-4.63 6.85-.74L12 2z'

function Star({ fill }: { fill: number }) {
  return (
    <span className="relative inline-block size-4">
      <svg viewBox="0 0 24 24" className="absolute inset-0 size-4 fill-border" aria-hidden="true">
        <path d={STAR_PATH} />
      </svg>
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
        <svg viewBox="0 0 24 24" className="size-4 fill-star" aria-hidden="true">
          <path d={STAR_PATH} />
        </svg>
      </span>
    </span>
  )
}

export function StarRating({ rating }: { rating: number | null }) {
  if (rating === null) {
    return <p className="text-sm text-muted">Без рейтингу</p>
  }

  const stars = rating / 2
  return (
    <div className="flex items-center gap-1.5" role="img" aria-label={`Рейтинг ${rating} з 10`}>
      <div className="flex">
        {Array.from({ length: STAR_COUNT }, (_, i) => (
          <Star key={i} fill={Math.min(Math.max(stars - i, 0), 1)} />
        ))}
      </div>
      <span className="text-sm font-medium text-muted">{rating.toFixed(1)}</span>
    </div>
  )
}
