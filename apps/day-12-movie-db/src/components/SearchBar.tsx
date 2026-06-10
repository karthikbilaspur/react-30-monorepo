type Props = {
  query: string
  onSearch: (q: string) => void
}

export function SearchBar({ query, onSearch }: Props) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search movies..."
        autoFocus
      />
    </div>
  )
}