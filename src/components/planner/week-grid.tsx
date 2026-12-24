import { useState } from "react";
import { DayPicker } from "@/components/planner/day-picker";
import { MealSlot } from "@/components/planner/meal-slot";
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
	// Phones show one day at a time
	const [phoneDay, setPhoneDay] = useState(days[0]);

	function countOn(day: string) {
		return meals.filter((meal) => recipeIn(`${day} ${meal}`)).length;
	}
	return (
		<div className="grid gap-4 sm:gap-2">
			<DayPicker current={phoneDay} countOn={countOn} onPick={setPhoneDay} />
			{days.map((day) => (
				<div
					key={day}
					className={`items-center gap-2 sm:grid sm:grid-cols-[40px_1fr] ${day === phoneDay ? "grid" : "hidden"}`}
				>
					<h3 className="max-sm:sr-only">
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
