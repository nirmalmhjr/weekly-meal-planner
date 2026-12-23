import { Recipe } from "@/types/recipe";

export type SortBy = 'name' | 'time' | 'ingredients';

interface filters{
    query: string;
    diets: string[];
    maxTime: number | null;
    sortBy: SortBy;
}

export function findRecipes(recipes: Recipe[], filters:filters){
    const query = filters.query.trim().toLowerCase();

    const found = recipes.filter( (recipe)=>{
        const nameMatches = recipe.title.toLowerCase().includes(query)
        const dietMatches = filters.diets.every(diet => recipe.diet.includes(diet))

        const timeMatches = filters.maxTime ===null || (recipe.cookingTimeMinutes !== null && recipe.cookingTimeMinutes <= filters.maxTime)

        return nameMatches && dietMatches && timeMatches
        
    })


    const sorted = found.sort((a,b) => {
        if(filters.sortBy ==="time"){
            return timeForSorting(a) - timeForSorting(b)
        }
        if (filters.sortBy === "ingredients"){
            return a.ingredients.length - b.ingredients.length
        }

        return a.title.localeCompare(b.title)
    })
    return sorted
}

//Recipes with no time goes last
function timeForSorting(recipe: Recipe){
    return recipe.cookingTimeMinutes ?? Number.MAX_SAFE_INTEGER
}