import { MealSlot } from "@/components/meal-slot";
import { days, meals } from "@/lib/plan";
import type { Recipe } from "@/types/recipe";

type WeekGridProps = {
	recipeIn: (slot: string) => Recipe | undefined;
	activeSlot: string | null;
	choosing: "add" | "move" | null;
	onSlotClick: (slot: string) => void;
	onDragStart: (slot: string) => void;
	onDragEnd: () => void;
};

export function WeekGrid({
	recipeIn,
	activeSlot,
	choosing,
	onSlotClick,
	onDragStart,
	onDragEnd,
}: WeekGridProps) {
	return (
		<div className="grid gap-4 sm:gap-2">
			{days.map((day) => (
				<div
					key={day}
					className="grid items-center gap-2 sm:grid-cols-[40px_1fr]"
				>
					<h3>
						<abbr title={day} className="no-underline">
							{day.slice(0, 3)}
						</abbr>
					</h3>
					<div className="grid gap-2 sm:grid-cols-3">
						{meals.map((meal) => {
							const slot = `${day} ${meal}`;
							return (
								<MealSlot
									key={slot}
									slot={slot}
									meal={meal}
									recipe={recipeIn(slot)}
									active={slot === activeSlot}
									choosing={choosing}
									onClick={() => onSlotClick(slot)}
									onDragStart={() => onDragStart(slot)}
									onDragEnd={onDragEnd}
								/>
							);
						})}
					</div>
				</div>
			))}
		</div>
	);
}
