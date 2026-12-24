export const days = [
	"Sunday",
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday",
];
export const meals = ["breakfast", "lunch", "dinner"];

// A slot is a day and a meal, such as 'Sunday breakfast'
// the plan stores which recipe id is in each slot. Empty slots are left out.

export type Plan = Partial<Record<string, string>>;

export function placeRecipe(
	plan: Plan,
	recipeId: string,
	to: string,
	from: string | null,
) {
	const newPlan = { ...plan, [to]: recipeId };

	if (from) {
		const oldRecipeId = plan[to];
		if (oldRecipeId) {
			newPlan[from] = oldRecipeId; //both slots were full, so swap them
		} else {
			delete newPlan[from]; //from slot was empty, so remove it
		}
	}
	return newPlan;
}

export function clearSlot(plan: Plan, slot: string) {
	const newPlan = { ...plan };
	delete newPlan[slot];
	return newPlan;
}
