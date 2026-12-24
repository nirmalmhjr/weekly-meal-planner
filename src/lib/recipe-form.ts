import { meals } from "@/lib/plan";
import type { Recipe } from "@/types/recipe";

export const units = [
	"g",
	"kg",
	"ml",
	"l",
	"tsp",
	"tbsp",
	"piece",
	"slice",
	"clove",
];

// Inputs hold text, so numbers stay as text until the form is saved
export type IngredientRow = {
	id: number;
	name: string;
	quantity: string;
	unit: string;
	category: string;
};

export type FormValues = {
	title: string;
	time: string;
	servings: string;
	mealTypes: string[];
	diet: string[];
	rows: IngredientRow[];
};

let nextRowId = 1;

export function emptyRow(): IngredientRow {
	return {
		id: nextRowId++,
		name: "",
		quantity: "",
		unit: "g",
		category: "Vegetables",
	};
}

export function emptyForm(): FormValues {
	return {
		title: "",
		time: "",
		servings: "2",
		mealTypes: [],
		diet: [],
		rows: [emptyRow()],
	};
}

// Returns one message for each field with a problem. The key is the id of the input.
export function validate(form: FormValues, usedTitles: string[]) {
	const errors: Partial<Record<string, string>> = {};
	const title = form.title.trim().toLowerCase();

	if (!title) errors.title = "Give your recipe a name.";
	else if (usedTitles.some((used) => used.toLowerCase() === title))
		errors.title = "You already have a recipe with this name.";

	if (form.time.trim() && !isWholeNumber(form.time))
		errors.time = "Use whole minutes, like 25.";

	if (!isWholeNumber(form.servings) || Number(form.servings) === 0)
		errors.servings = "Use a whole number, like 2.";

	for (const row of form.rows) {
		const quantity = row.quantity.trim();
		if (quantity && !row.name.trim())
			errors[`name-${row.id}`] = "Name this ingredient.";
		else if (quantity && !(Number(quantity) > 0))
			errors[`amount-${row.id}`] =
				"Use a number above 0, or leave it blank for “to taste”.";
	}

	const hasIngredient = form.rows.some((row) => row.name.trim());
	if (!hasIngredient)
		errors[`name-${form.rows[0].id}`] = "Add at least one ingredient.";

	return errors;
}

function isWholeNumber(text: string) {
	return /^\d+$/.test(text.trim());
}

// Turns the form values from the form into the same shape as the recipes in the JSON
export function toRecipe(form: FormValues): Recipe {
	return {
		id: `my-${Date.now()}`,
		title: form.title.trim(),
		description: null,
		mealTypes: form.mealTypes.length > 0 ? form.mealTypes : meals,
		diet: form.diet,
		cookingTimeMinutes: form.time.trim() ? Number(form.time) : null,
		difficulty: "easy",
		servings: Number(form.servings),
		ingredients: form.rows
			.filter((row) => row.name.trim())
			.map((row) => {
				const hasQuantity = row.quantity.trim() !== "";
				return {
					name: row.name.trim(),
					quantity: hasQuantity ? Number(row.quantity) : null,
					unit: hasQuantity ? row.unit : null,
					category: row.category,
				};
			}),
	};
}
