type SearchInputProps = {
  value: string
  onChange: (value: string) => void
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="mb-6">
      <label htmlFor="show-search" className="sr-only">
        Пошук за назвою
      </label>
      <input
        id="show-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Пошук серіалу за назвою…"
        className="w-full rounded-lg border border-border bg-surface px-4 py-2 shadow-sm outline-none focus:ring-2 focus:ring-accent"
      />
    </div>
  )
}
