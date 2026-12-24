"use client";

import { useState } from "react";
import { MealSlot } from "@/components/meal-slot";
import { RecipeList } from "@/components/recipe-list";
import { SelectedMeal } from "@/components/selected-meal";
import { Button } from "@/components/shared/Button";
import { clearSlot, days, meals, type Plan, placeRecipe } from "@/lib/plan";
import type { Recipe } from "@/types/recipe";

// The recipe waiting to be put in a slot. When moving, `from` is its old slot.
type Picked = { recipe: Recipe; from: string | null };

// Takes keyboard and phone users to the part of the page they need next
function goTo(id: string) {
	document.getElementById(id)?.focus();
}

export function MealPlanner({ recipes }: { recipes: Recipe[] }) {
	const [plan, setPlan] = useState<Plan>({});
	const [pastPlans, setPastPlans] = useState<Plan[]>([]);
	const [picked, setPicked] = useState<Picked | null>(null);
	const [slotToFill, setSlotToFill] = useState<string | null>(null);
	const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
	const [message, setMessage] = useState("");

	function recipeIn(slot: string) {
		return recipes.find((recipe) => recipe.id === plan[slot]);
	}

	const selectedRecipe = selectedSlot ? recipeIn(selectedSlot) : undefined;
	const activeSlot = picked
		? picked.from
		: (slotToFill ?? (selectedRecipe ? selectedSlot : null));
	const plannedCount = Object.keys(plan).length;

	function cancel() {
		setPicked(null);
		setSlotToFill(null);
	}

	// Every change to the plan goes through here, so undo always works
	function changePlan(newPlan: Plan, newMessage: string) {
		setPastPlans([...pastPlans, plan]);
		setPlan(newPlan);
		setMessage(newMessage);
		cancel();
	}

	function undo() {
		setPlan(pastPlans[pastPlans.length - 1]);
		setPastPlans(pastPlans.slice(0, -1));
		setMessage("Last change undone");
		cancel();
	}

	function putInSlot({ recipe, from }: Picked, slot: string) {
		if (slot === from) return cancel();
		const newPlan = placeRecipe(plan, recipe.id, slot, from);
		changePlan(
			newPlan,
			`${recipe.title} ${from ? "moved" : "added"} to ${slot}`,
		);
		setSelectedSlot(slot);
	}

	function addRecipe(recipe: Recipe) {
		if (slotToFill) putInSlot({ recipe, from: null }, slotToFill);
		else setPicked({ recipe, from: null });
		goTo("week-heading");
	}

	function clickSlot(slot: string) {
		if (picked) return putInSlot(picked, slot);

		setMessage("");
		if (recipeIn(slot)) {
			setSelectedSlot(slot);
			setSlotToFill(null);
		} else {
			setSlotToFill(slot);
			goTo("recipes-heading");
		}
	}

	function moveSelected(slot: string, recipe: Recipe) {
		setPicked({ recipe, from: slot });
		setSlotToFill(null);
		goTo("week-heading");
	}

	function removeSelected(slot: string, recipe: Recipe) {
		changePlan(clearSlot(plan, slot), `${recipe.title} removed from ${slot}`);
		goTo("week-heading");
	}

	let heading = "Your week";
	let hint = message || `${plannedCount} of 21 meals planned`;
	if (picked) {
		heading = `${picked.from ? "Move" : "Add"} ${picked.recipe.title}`;
		hint = "Pick a meal";
	}

	return (
		<main className="mx-auto max-w-[1560px] p-4 lg:p-7">
			<header className="mb-6 flex flex-wrap items-center justify-between gap-3">
				<h1>Plan your meals this week</h1>
				<div className="flex gap-2">
					<Button
						variant="secondary"
						onClick={undo}
						disabled={pastPlans.length === 0}
					>
						Undo
					</Button>
					<Button>Add a recipe</Button>
				</div>
			</header>

			<div className="grid gap-6 lg:grid-cols-[290px_1fr] xl:grid-cols-[290px_1fr_290px]">
				<RecipeList
					recipes={recipes}
					slotToFill={slotToFill}
					pickedId={picked && !picked.from ? picked.recipe.id : null}
					onAdd={addRecipe}
				/>

				<section aria-labelledby="week-heading" className="min-w-0">
					<div className="mb-3 flex min-h-11 flex-wrap items-center gap-x-3">
						<h2 id="week-heading" tabIndex={-1}>
							{heading}
						</h2>
						<p role="status" className="flex-1 text-sm text-text-muted">
							{hint}
						</p>
						{(picked || slotToFill) && (
							<Button variant="secondary" onClick={cancel}>
								Cancel
							</Button>
						)}
					</div>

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
												choosing={
													picked ? (picked.from ? "move" : "add") : null
												}
												onClick={() => clickSlot(slot)}
											/>
										);
									})}
								</div>
							</div>
						))}
					</div>
				</section>

				<section
					aria-label="Selected meal and shopping list"
					className="self-start rounded-panel bg-accent p-5 lg:col-span-2 xl:col-span-1"
				>
					{selectedSlot && selectedRecipe && (
						<SelectedMeal
							slot={selectedSlot}
							recipe={selectedRecipe}
							onMove={() => moveSelected(selectedSlot, selectedRecipe)}
							onRemove={() => removeSelected(selectedSlot, selectedRecipe)}
						/>
					)}
					<h2>Shopping list</h2>
				</section>
			</div>
		</main>
	);
}
