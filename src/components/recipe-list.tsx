'use client'

import { findRecipes, SortBy } from '@/app/lib/find-recipes'
import { Recipe } from '@/types/recipe'
import React, { useState } from 'react'
import { Pill } from './shared/PIlls'
import RecipeCard from './receipe-card'
import { Button } from './shared/Button'


const dietOptions = [
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
  { value: 'gluten-free', label: 'Gluten-free' },
  { value: 'dairy-free', label: 'Dairy-free' },
]

const cookingTimeOptions = [
    { value: "", label: 'Any time' },
    { value: 15, label: 'Up to 15 min' },
    { value: 30, label: 'Up to 30 min' },
   { value: 60, label: 'Up to 1 hour' },
]

const sortByOptions = [
    { value: 'name', label: 'By Name' },
    { value: 'time', label: 'Quickest First' },
    { value: 'ingredients', label: 'Fewest Items' },
]

export default function RecipeList({recipes}: {recipes: Recipe[]}) {
    const [query,setQuery] = useState<string>('')
    const [diets, setDiets] = useState<string[]>([])
    const [maxTime, setMaxTime]= useState<number | null>(null)
    const [sortBy, setSortBy] = useState<SortBy>('name')

    const found = findRecipes(recipes, {query, diets, maxTime, sortBy})

    function toggleDiet(diet: string){
        setDiets(diets.includes(diet)! ? diets.filter(item => item != diet) : [...diets, diet])
    }

    function clearFilters(){
        setQuery('')
        setDiets([])
        setMaxTime(null)
        setSortBy('name')
    }
  return (
    <section aria-label="Recipes" className="grid content-start gap-3">
        <h2 aria-live="polite">
            {found.length} {found.length === 1 ? 'recipe' : 'recipes'} found
        </h2>

        <input
            type="search"
            aria-label ="Search recipes by name"
            placeholder='Search recipes'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-h-12 w-full rounded-pill border border-border-input bg-card px-4 placeholder:text-text-muted"
        />

        <div aria-label="Diet filters" role='group' className="flex flex-wrap gap-2">
        {dietOptions.map((diet) => (
              <Pill
            key={diet.value}
            label={diet.label}
            pressed={diets.includes(diet.value)}
            onToggle={() => toggleDiet(diet.value)}
          />
        ))}
        </div>

         <div className="grid grid-cols-2 gap-2">
            <select 
            aria-label="Cooking time"
            value={maxTime ?? ''}
            onChange={(e) => setMaxTime(e.target.value ? Number(e.target.value) : null)}
            >
            {cookingTimeOptions.map((option)=>(
                <option key={option.value} value={option.value}>{option.label}</option>
            ))}
            </select>

            <select
                aria-label="Sort by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
            >
                {sortByOptions.map((option)=>(
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
         </div>

         {found.length > 0 ? (
        <ul className="grid gap-2">
          {found.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </ul>
      ) : (
        <div className="rounded-card bg-card px-4 py-8 text-center">
          <p className="font-medium">No recipes match</p>
          <p className="mb-4 text-sm text-text-muted">Try another name or fewer filters.</p>
          <Button onClick={clearFilters}>Clear filters</Button>
        </div>
      )}
    </section>
)
}
