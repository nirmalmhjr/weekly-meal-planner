import { MealPlanner } from "@/components/meal-planner";
import recipes from "@/data/recipes.json";

export default function Page() {
	return <MealPlanner recipes={recipes} />;
}
