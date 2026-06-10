import type { Image } from '../App'

type Filter = 'all' | Image['category']

type Props = {
  activeFilter: Filter
  onFilterChange: (filter: Filter) => void
}

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'nature', label: 'Nature' },
  { key: 'city', label: 'City' },
  { key: 'animals', label: 'Animals' },
]

export function FilterBar({ activeFilter, onFilterChange }: Props) {
  return (
    <div className="filter-bar">
      {filters.map(f => (
        <button
          key={f.key}
          className={activeFilter === f.key? 'active' : ''}
          onClick={() => onFilterChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}