import { cva } from "class-variance-authority";
import { useState } from "react";
import { RecipePhoto } from "@/components/recipes/recipe-photo";
import type { Recipe } from "@/types/recipe";

const slotStyles = cva(
	"flex min-h-20 w-full min-w-0 items-center gap-2 rounded-card border p-2 text-left text-sm",
	{
		variants: {
			look: {
				empty: "border-dashed border-border-input",
				full: "border-transparent bg-card",
				choosing: "border-secondary-line bg-card",
				active: "border-secondary-line bg-secondary",
			},
		},
	},
);

interface MealSlotProps {
	slot: string;
	meal: string;
	recipe: Recipe | undefined;
	active: boolean;
	choosing: "add" | "move" | null;
	onClick: () => void;
	onDragStart: () => void;
	onDragEnd: () => void;
}

export function MealSlot({
	slot,
	meal,
	recipe,
	active,
	choosing,
	onClick,
	onDragStart,
	onDragEnd,
}: MealSlotProps) {
	const [draggedOver, setDraggedOver] = useState(false);
	const look =
		active || draggedOver
			? "active"
			: choosing
				? "choosing"
				: recipe
					? "full"
					: "empty";

	//what a click does to a full slot while choosing
	let action = "";
	if (choosing && !active)
		action = choosing === "move" ? "Swap with" : "Replace";

	return (
		<button
			className={slotStyles({ look })}
			onClick={onClick}
			type="button"
			aria-pressed={active}
			aria-label={`${slot}, ${recipe ? `${action} ${recipe.title}` : "empty"}`}
			draggable={!!recipe}
			onDragStart={(event) => {
				event.dataTransfer.setData("text/plain", slot); // some browsers need this to start a drag
				onDragStart();
			}}
			onDragEnd={onDragEnd}
			onDragOver={(event) => {
				if (!choosing) return;
				event.preventDefault(); // the browser blocks drops unless we do this
				setDraggedOver(true);
			}}
			onDragLeave={() => setDraggedOver(false)}
			onDrop={(event) => {
				event.preventDefault();
				setDraggedOver(false);
				onClick(); // dropping does the same as clicking the slot
			}}
		>
			{recipe ? (
				<>
					<RecipePhoto recipe={recipe} />
					<span className="min-w-0">
						<span className="block text-text-muted first-letter:uppercase">
							{action || meal}
						</span>
						<span className="line-clamp-2 font-medium" title={recipe.title}>
							{recipe.title}
						</span>
					</span>
				</>
			) : (
				<span className="w-full text-center">
					{choosing ? "Put here" : `Add ${meal}`}
				</span>
			)}
		</button>
	);
}
