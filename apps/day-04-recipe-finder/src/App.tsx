import { useState } from 'react'
import { SearchBar } from './components/SearchBar'
import { RecipeCard } from './components/SearchBar'
import './styles.css'

export type Recipe = {
  id: number
  name: string
  time: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  ingredients: string[]
}

const mockRecipes: Recipe[] = [
  {
    id: 1,
    name: 'Mysore Masala Dosa',
    time: '30 min',
    difficulty: 'Medium',
    ingredients: ['Dosa batter', 'Potato', 'Onion', 'Red chutney', 'Ghee']
  },
  {
    id: 2,
    name: 'Rava Upma',
    time: '15 min',
    difficulty: 'Easy',
    ingredients: ['Rava', 'Onion', 'Green chili', 'Mustard seeds', 'Curry leaves']
  },
  {
    id: 3,
    name: 'Bisi Bele Bath',
    time: '45 min',
    difficulty: 'Hard',
    ingredients: ['Rice', 'Toor dal', 'Vegetables', 'Bisi bele bath powder', 'Tamarind']
  },
  {
    id: 4,
    name: 'Filter Coffee',
    time: '10 min',
    difficulty: 'Easy',
    ingredients: ['Coffee powder', 'Milk', 'Sugar', 'Water']
  }
]

export default function App() {
  const [query, setQuery] = useState('')
  const [recipes, setRecipes] = useState<Recipe[]>(mockRecipes)

  const filtered = recipes.filter(r => 
    r.name.toLowerCase().includes(query.toLowerCase()) ||
    r.ingredients.some(i => i.toLowerCase().includes(query.toLowerCase()))
  )

  return (
    <div className="app">
      <h1>Day 04 - Recipe Finder</h1>
      <SearchBar query={query} onQueryChange={setQuery} />
      
      <div className="grid">
        {filtered.length? (
          filtered.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))
        ) : (
          <p className="empty">No recipes found. Try "dosa" or "rava"</p>
        )}
      </div>
    </div>
  )
}