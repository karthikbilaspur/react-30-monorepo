import type { Recipe } from '../App'

type Props = {
  recipe: Recipe
}

export function RecipeCard({ recipe }: Props) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{recipe.name}</h3>
        <span className={`badge ${recipe.difficulty.toLowerCase()}`}>
          {recipe.difficulty}
        </span>
      </div>
      
      <div className="meta">
        <span>⏱ {recipe.time}</span>
      </div>

      <div className="ingredients">
        <strong>Ingredients:</strong>
        <ul>
          {recipe.ingredients.slice(0, 3).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
          {recipe.ingredients.length > 3 && (
            <li>+{recipe.ingredients.length - 3} more</li>
          )}
        </ul>
      </div>
    </div>
  )
}