interface Ingredient {
    name: string;
    quantity: number | null;
    unit: string | null;
    category: string;
}

export interface Recipe {
    id: string;
    title:string;
    description:string | null;
    mealTypes: string[];
    diet: string[];
    cookingTimeMinutes: number | null;
    difficulty: string;
    servings: number | null;
    ingredients: Ingredient[]
}