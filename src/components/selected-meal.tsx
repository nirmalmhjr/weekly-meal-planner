import { formatTime } from "@/lib/format-time";
import type { Recipe } from "@/types/recipe";
import { Button } from "./shared/Button";

interface SelectedMealProps {
	slot: string;
	recipe: Recipe;
	onMove: () => void;
	onRemove: () => void;
}

export function SelectedMeal({
	slot,
	recipe,
	onMove,
	onRemove,
}: SelectedMealProps) {
	return (
		<div className="mb-5">
			<p className="text-sm text-on-accent">{slot}</p>
			<h1>{recipe.title}</h1>
			<p>
				{formatTime(recipe.cookingTimeMinutes)}, {recipe.servings} servings
			</p>

			<div className="flex gap-2">
				<Button variant={"secondary"} onClick={onMove}>
					Move
				</Button>
				<Button variant={"secondary"} onClick={onRemove}></Button>
			</div>
		</div>
	);
}
