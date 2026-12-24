import { formatTime } from "@/lib/format-time";
import type { Recipe } from "@/types/recipe";
import { LetterTile } from "./letter-tile";
import { Button } from "./shared/Button";
import { RecipePhoto } from "./recipe-photo";

interface RecipeCardProps {
	recipe: Recipe;
	picked: boolean;
	onAdd: () => void;
	onDragStart: () => void;
	onDragEnd: () => void;
}

export default function RecipeCard({
	recipe,
	picked,
	onAdd,
	onDragStart,
	onDragEnd,
}: RecipeCardProps) {
	return (
		<li
			className={`flex items-center gap-3 rounded-card  p-2 ${picked ? "bg-primary" : "bg-card"}`}
			draggable
			onDragStart={(e) => {
				e.dataTransfer.setData("text/plain", recipe.title);
				onDragStart();
			}}
			onDragEnd={onDragEnd}
		>
			<RecipePhoto recipe={recipe} />
			<div className="min-w-0 flex-1">
				<h3 className="line-clamp-2 font-medium" title={recipe.title}>
					{recipe.title}
				</h3>
				<p className="text-sm text-text-muted">
					{formatTime(recipe.cookingTimeMinutes)}
				</p>
			</div>
			<Button
				size="icon"
				variant="quiet"
				aria-label={`Add ${recipe.title} to your week`}
				onClick={onAdd}
			>
				+
			</Button>
		</li>
	);
}
