type Props = {
  query: string
  onQueryChange: (value: string) => void
}

export function SearchBar({ query, onQueryChange }: Props) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search by name or ingredient..."
      />
    </div>
  )
}