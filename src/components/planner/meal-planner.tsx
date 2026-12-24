"use client";

import Link from "next/link";
import { useState } from "react";
import { flushSync } from "react-dom";
import { SelectedMeal } from "@/components/planner/selected-meal";
import { WeekGrid } from "@/components/planner/week-grid";
import { RecipeForm } from "@/components/recipes/recipe-form";
import { RecipeList } from "@/components/recipes/recipe-list";
import { Button } from "@/components/shared/button";
import { type Tab, TabBar } from "@/components/shared/tab-bar";
import { ShoppingList } from "@/components/shopping/shopping-list";
import { useSavedState } from "@/hooks/use-saved-state";
import { clearSlot, type Plan, placeRecipe } from "@/lib/plan";
import type { Recipe } from "@/types/recipe";

// The recipe waiting to be put in a slot. When moving, `from` is its old slot.
type Picked = { recipe: Recipe; from: string | null };

export function MealPlanner({ recipes }: { recipes: Recipe[] }) {
	const [plan, setPlan] = useSavedState<Plan>("plan", {});
	const [pastPlans, setPastPlans] = useState<Plan[]>([]);
	const [picked, setPicked] = useState<Picked | null>(null);
	const [slotToFill, setSlotToFill] = useState<string | null>(null);
	const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
	const [message, setMessage] = useState("");
	const [myRecipes, setMyRecipes] = useSavedState<Recipe[]>("my-recipes", []);
	const [formOpen, setFormOpen] = useState(false);
	const [tab, setTab] = useState<Tab>("plan");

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

	// Phones and tablets show one tab at a time. Desktops show everything.
	function showOn(name: Tab) {
		return tab === name ? "contents" : "hidden lg:contents";
	}

	// Opens a tab and moves keyboard focus to its heading
	function goTo(name: "plan" | "recipes") {
		flushSync(() => setTab(name)); // show the tab first, because hidden things can't take focus
		document.getElementById(`${name}-heading`)?.focus();
	}

	function changeTab(name: Tab) {
		setTab(name);
		window.scrollTo(0, 0);
	}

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
		goTo("plan");
	}

	function clickSlot(slot: string) {
		if (picked) return putInSlot(picked, slot);

		setMessage("");
		if (recipeIn(slot)) {
			setSelectedSlot(slot);
			setSlotToFill(null);
		} else {
			setSlotToFill(slot);
			goTo("recipes");
		}
	}

	function moveSelected(slot: string, recipe: Recipe) {
		setPicked({ recipe, from: slot });
		setSlotToFill(null);
		goTo("plan");
	}

	function removeSelected(slot: string, recipe: Recipe) {
		changePlan(clearSlot(plan, slot), `${recipe.title} removed from ${slot}`);
		goTo("plan");
	}

	// The new recipe is picked straight away, so you can choose a meal for it
	function saveRecipe(recipe: Recipe) {
		setMyRecipes([recipe, ...myRecipes]);
		setMessage(`${recipe.title} saved`);
		setSlotToFill(null);
		setPicked({ recipe, from: null });
		goTo("plan");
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
		<main className="mx-auto w-full max-w-7xl p-4 pb-24 lg:p-7">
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
				<div className={showOn("recipes")}>
					<RecipeList
						recipes={allRecipes}
						slotToFill={slotToFill}
						pickedId={picked && !picked.from ? picked.recipe.id : null}
						onAdd={addRecipe}
						onDragStart={(recipe) => setPicked({ recipe, from: null })}
						onDragEnd={cancel}
						onCancel={cancel}
					/>
				</div>
				<div className={showOn("plan")}>
					<section aria-labelledby="plan-heading" className="min-w-0">
						<div className="mb-3 flex min-h-11 flex-wrap items-center gap-x-3">
							<h2 id="plan-heading" tabIndex={-1}>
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
				</div>

				<div
					className={showOn(
						selectedRecipe && tab === "plan" ? "plan" : "shopping",
					)}
				>
					<section
						aria-label="Selected meal and shopping list"
						className="self-start rounded-panel bg-accent p-5 lg:col-span-2 xl:col-span-1"
					>
						<div className={showOn("plan")}>
							{selectedSlot && selectedRecipe && (
								<SelectedMeal
									slot={selectedSlot}
									recipe={selectedRecipe}
									onMove={() => moveSelected(selectedSlot, selectedRecipe)}
									onRemove={() => removeSelected(selectedSlot, selectedRecipe)}
								/>
							)}
						</div>
						<div className={showOn("shopping")}>
							<ShoppingList recipes={plannedRecipes} />
						</div>
					</section>
				</div>
			</div>

			<TabBar current={tab} onChange={changeTab} />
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
