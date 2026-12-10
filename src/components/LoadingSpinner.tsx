export function LoadingSpinner() {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-3 py-24 text-muted">
      <span className="size-10 animate-spin rounded-full border-4 border-border border-t-accent" />
      <span>Завантаження…</span>
    </div>
  )
}
