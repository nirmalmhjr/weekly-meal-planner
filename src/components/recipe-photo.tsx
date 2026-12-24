import { Recipe } from '@/types/recipe'
import Image from 'next/image'
import credits from '@/data/photo-credits.json'

interface RecipePhotoProps {
  recipe: Recipe
  large?: boolean
}

export function RecipePhoto({recipe, large}: RecipePhotoProps) {
    const size = large ? 'zie-32 rounded-pill border-6 border-card' : 'size-13 rounded-photo'
    const hasPhoto = recipe.id in credits
    
   if (!hasPhoto) {
    return (
      <span
        aria-hidden="true"
        className={`grid shrink-0 place-items-center bg-accent text-lg font-medium text-on-accent ${size}`}
      >
        {recipe.title.charAt(0)}
      </span>
    )
  }

  return (
    <Image
      src={`/photos/${recipe.id}.jpg`}
      alt=""
      width={128}
      height={128}
      draggable={false}
      className={`shrink-0 object-cover ${size}`}
    />
  )
}

