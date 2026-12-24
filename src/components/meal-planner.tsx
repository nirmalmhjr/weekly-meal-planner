"use client";

import { useState } from "react";
import { RecipeForm } from "@/components/recipe-form";
import { RecipeList } from "@/components/recipe-list";
import { SelectedMeal } from "@/components/selected-meal";
import { Button } from "@/components/shared/Button";
import { ShoppingList } from "@/components/shopping-list";
import { WeekGrid } from "@/components/week-grid";
import { useSavedState } from "@/hooks/use-saved-state";
import { clearSlot, type Plan, placeRecipe } from "@/lib/plan";
import type { Recipe } from "@/types/recipe";

// The recipe waiting to be put in a slot. When moving, `from` is its old slot.
type Picked = { recipe: Recipe; from: string | null };

// Takes keyboard and phone users to the part of the page they need next
function goTo(id: string) {
	document.getElementById(id)?.focus();
}

export function MealPlanner({ recipes }: { recipes: Recipe[] }) {
	const [plan, setPlan] = useSavedState<Plan>("plan", {});
	const [pastPlans, setPastPlans] = useState<Plan[]>([]);
	const [picked, setPicked] = useState<Picked | null>(null);
	const [slotToFill, setSlotToFill] = useState<string | null>(null);
	const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
	const [message, setMessage] = useState("");
	const [myRecipes, setMyRecipes] = useSavedState<Recipe[]>("my-recipes", []);
	const [formOpen, setFormOpen] = useState(false);

	const allRecipes = [...myRecipes, ...recipes];

	function recipeIn(slot: string) {
		return allRecipes.find((recipe) => recipe.id === plan[slot]);
	}

	const selectedRecipe = selectedSlot ? recipeIn(selectedSlot) : undefined;
	const activeSlot = picked
		? picked.from
		: (slotToFill ?? (selectedRecipe ? selectedSlot : null));
	const plannedCount = Object.keys(plan).length;
	const plannedRecipes = Object.keys(plan).flatMap(
		(slot) => recipeIn(slot) ?? [],
	);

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

	// The new recipe is picked straight away, so you can choose a meal for it
	function saveRecipe(recipe: Recipe) {
		setMyRecipes([recipe, ...myRecipes]);
		setMessage(`${recipe.title} saved`);
		setSlotToFill(null);
		setPicked({ recipe, from: null });
		goTo("week-heading");
	}

	// Dragging picks the recipe, the same as pressing + or Move
	function dragSlot(slot: string) {
		const recipe = recipeIn(slot);
		if (recipe) setPicked({ recipe, from: slot });
	}

	let heading = "Your week";
	let hint = message || `${plannedCount} of 21 meals planned`;
	if (picked) {
		heading = `${picked.from ? "Move" : "Add"} ${picked.recipe.title}`;
		hint = "Pick a meal";
	}

	return (
		<main className="mx-auto w-full max-w-7xl p-4 lg:p-7">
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
					<Button onClick={() => setFormOpen(true)}>Add a recipe</Button>
				</div>
			</header>

			<div className="grid gap-6 lg:grid-cols-[290px_1fr] xl:grid-cols-[290px_1fr_290px]">
				<RecipeList
					recipes={allRecipes}
					slotToFill={slotToFill}
					pickedId={picked && !picked.from ? picked.recipe.id : null}
					onAdd={addRecipe}
					onDragStart={(recipe) => setPicked({ recipe, from: null })}
					onDragEnd={cancel}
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

					<WeekGrid
						recipeIn={recipeIn}
						activeSlot={activeSlot}
						choosing={picked ? (picked.from ? "move" : "add") : null}
						onSlotClick={clickSlot}
						onDragStart={dragSlot}
						onDragEnd={cancel}
					/>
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
					<ShoppingList recipes={plannedRecipes} />
				</section>
			</div>

			{formOpen && (
				<RecipeForm
					usedTitles={allRecipes.map((recipe) => recipe.title)}
					onSave={saveRecipe}
					onClose={() => setFormOpen(false)}
				/>
			)}
		</main>
	);
}
