import { Button } from '@/components/shared/Button'
import { RecipePhoto } from '@/components/recipe-photo'
import { formatTime } from '@/lib/format-time'
import type { Recipe } from '@/types/recipe'

type SelectedMealProps = {
  slot: string
  recipe: Recipe
  onMove: () => void
  onRemove: () => void
}

export function SelectedMeal({ slot, recipe, onMove, onRemove }: SelectedMealProps) {
  return (
    <div className="mb-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-on-accent">{slot}</p>
          <h2 className="line-clamp-3" title={recipe.title}>
            {recipe.title}
          </h2>
          <p className="text-sm text-on-accent">
            {formatTime(recipe.cookingTimeMinutes)}, serves {recipe.servings}
          </p>
        </div>
        <RecipePhoto recipe={recipe} large />
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" onClick={onMove}>
          Move
        </Button>
        <Button variant="secondary" onClick={onRemove}>
          Remove
        </Button>
      </div>
    </div>
  )
}