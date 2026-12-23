import { Recipe } from '@/types/recipe'
import React from 'react'

function formatTime(minutes: number | null){
    if(minutes === null) return 'Time not listed'
    if(minutes === 0) return 'No Cooking'
    return `${minutes} min`
}

export default function RecipeCard({recipe}: {recipe: Recipe}) {
    return (
       <li className="flex items-center gap-3 rounded-card bg-card p-2">
        <span
        aria-hidden="true"
        className="grid size-15 shrink-0 place-items-center rounded-photo bg-accent text-lg font-medium text-on-accent"
        >
            {recipe.title.charAt(0)}
        </span>
        <div>
            <h3 className='line-clamp-2 font-medium' title={recipe.title}>
                {recipe.title}
            </h3>
            <p className='text-sm text-text-muted'>
                {formatTime(recipe.cookingTimeMinutes)}
            </p>
        </div>
       </li>
    )
}