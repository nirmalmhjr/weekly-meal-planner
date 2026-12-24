import type { Recipe } from "@/types/recipe";

export const categories = [
	"Vegetables",
	"Fruit",
	"Meat & fish",
	"Dairy & eggs",
	"Bakery",
	"Pantry",
	"Spices",
];

export type ShoppingItem = { name: string; category: string; amount: string };

// Change each unit to a small one, so amounts can be added together
const smallUnits: Partial<Record<string, { unit: string; times: number }>> = {
	kg: { unit: "g", times: 1000 },
	l: { unit: "ml", times: 1000 },
	tbsp: { unit: "tsp", times: 3 },
};

export function buildShoppingList(recipes: Recipe[]): ShoppingItem[] {
	const items = new Map<
		string,
		{
			name: string;
			category: string;
			totals: Record<string, number>;
			toTaste: boolean;
		}
	>();

	for (const ingredient of recipes.flatMap((recipe) => recipe.ingredients)) {
		console.log(ingredient);
		const key = ingredient.name.trim().toLowerCase();
		const item = items.get(key) ?? {
			name: ingredient.name.trim(),
			category: ingredient.category,
			totals: {},
			toTaste: false,
		};
		items.set(key, item);

		if (ingredient.quantity === null || ingredient.unit === null) {
			item.toTaste = true;
			continue;
		}

		const small = smallUnits[ingredient.unit] ?? {
			unit: ingredient.unit,
			times: 1,
		};
		item.totals[small.unit] =
			(item.totals[small.unit] ?? 0) + ingredient.quantity * small.times;
	}

	return [...items.values()]
		.map((item) => {
			const amounts = Object.entries(item.totals).map(([unit, total]) =>
				formatAmount(total, unit),
			);
			if (item.toTaste) amounts.push("to taste");
			return {
				name: item.name,
				category: item.category,
				amount: amounts.join(" + "),
			};
		})
		.sort((a, b) => a.name.localeCompare(b.name));
}

export function formatAmount(total: number, unit: string) {
	if (unit === "g" && total >= 1000) return `${round(total / 1000)} kg`;
	if (unit === "ml" && total >= 1000) return `${round(total / 1000)} l`;

	if (unit === "tsp" && total >= 3) {
		const spoons = `${Math.floor(total / 3)} tbsp`;
		const rest = round(total % 3);
		return rest > 0 ? `${spoons} + ${rest} tsp` : spoons;
	}

	const canBePlural = ["piece", "slice", "clove"].includes(unit);
	return `${round(total)} ${unit}${canBePlural && total > 1 ? "s" : ""}`;
}

// Keeps two decimals at most, so 0.1 + 0.2 shows as 0.3
function round(value: number) {
	return Math.round(value * 100) / 100;
}
