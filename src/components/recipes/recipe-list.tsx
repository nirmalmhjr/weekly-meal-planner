"use client";

import { useState } from "react";
import RecipeCard from "@/components/recipes/recipe-card";
import { Button } from "@/components/shared/button";
import { Pill } from "@/components/shared/pill";
import { dietOptions } from "@/lib/diet";
import { findRecipes, type SortBy } from "@/lib/find-recipes";
import type { Recipe } from "@/types/recipe";

const cookingTimeOptions = [
	{ value: "", label: "Any time" },
	{ value: 15, label: "Up to 15 min" },
	{ value: 30, label: "Up to 30 min" },
	{ value: 60, label: "Up to 1 hour" },
];

const sortByOptions = [
	{ value: "name", label: "By Name" },
	{ value: "time", label: "Quickest First" },
	{ value: "ingredients", label: "Fewest Items" },
];

const selectStyles =
	"min-h-11 min-w-0 rounded-pill border border-border-input px-3 text-sm";

interface RecipeListProps {
	recipes: Recipe[];
	slotToFill: string | null;
	pickedId: string | null;
	onAdd: (recipe: Recipe) => void;
	onDragStart: (recipe: Recipe) => void;
	onDragEnd: () => void;
	onCancel: () => void;
}

export function RecipeList({
	recipes,
	slotToFill,
	pickedId,
	onAdd,
	onDragStart,
	onDragEnd,
	onCancel,
}: RecipeListProps) {
	const [query, setQuery] = useState<string>("");
	const [diets, setDiets] = useState<string[]>([]);
	const [maxTime, setMaxTime] = useState<number | null>(null);
	const [sortBy, setSortBy] = useState<SortBy>("name");

	// sunday breakfast  only offers breakfast recipes
	const mealType = slotToFill ? slotToFill.split(" ")[1] : null;
	const found = findRecipes(recipes, {
		query,
		diets,
		maxTime,
		sortBy,
		mealType,
	});

	function toggleDiet(diet: string) {
		setDiets(
			diets.includes(diet)
				? diets.filter((item) => item !== diet)
				: [...diets, diet],
		);
	}

	function clearFilters() {
		setQuery("");
		setDiets([]);
		setMaxTime(null);
		setSortBy("name");
	}
	return (
		<section
			aria-label="Recipes"
			className="flex flex-col gap-3 lg:sticky lg:top-7 lg:max-h-[calc(100dvh-3.5rem)] lg:self-start"
		>
			<h2 id="recipes-heading" tabIndex={-1}>
				{slotToFill ? `Choose for ${slotToFill}` : "Recipes"}
			</h2>
			<p className="text-sm text-text-muted" role="status" aria-live="polite">
				{found.length} {found.length === 1 ? "recipe" : "recipes"} found
			</p>

			{slotToFill && (
				<Button
					variant="secondary"
					className="ml-auto lg:hidden"
					onClick={onCancel}
				>
					Cancel
				</Button>
			)}

			<input
				type="search"
				aria-label="Search recipes by name"
				placeholder="Search recipes"
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				className="min-h-12 w-full rounded-pill border border-border-input bg-card px-4 placeholder:text-text-muted"
			/>

			<div className="flex flex-wrap gap-2">
				{dietOptions.map((diet) => (
					<Pill
						key={diet.value}
						label={diet.label}
						pressed={diets.includes(diet.value)}
						onToggle={() => toggleDiet(diet.value)}
					/>
				))}
			</div>

			<div className="grid grid-cols-2 gap-2">
				<select
					aria-label="Cooking time"
					value={maxTime ?? ""}
					onChange={(e) =>
						setMaxTime(e.target.value ? Number(e.target.value) : null)
					}
					className={selectStyles}
				>
					{cookingTimeOptions.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</select>

				<select
					aria-label="Sort by"
					value={sortBy}
					onChange={(e) => setSortBy(e.target.value as SortBy)}
					className={selectStyles}
				>
					{sortByOptions.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</select>
			</div>

			{recipes.length === 0 && (
				<div className="rounded-card bg-card px-4 py-8 text-center">
					<p className="font-medium">No recipes yet</p>
					<p className="text-sm text-text-muted">
						Press “Add a recipe” to make your first one.
					</p>
				</div>
			)}

			{recipes.length > 0 && found.length === 0 && (
				<div className="rounded-card bg-card px-4 py-8 text-center">
					<p className="font-medium">No recipes match</p>
					<p className="mb-4 text-sm text-text-muted">
						Try another name or fewer filters.
					</p>
					<Button onClick={clearFilters}>Clear filters</Button>
				</div>
			)}

			{found.length > 0 && (
				<ul className="grid content-start gap-2 lg:min-h-0 lg:overflow-y-auto">
					{found.map((recipe) => (
						<RecipeCard
							key={recipe.id}
							recipe={recipe}
							picked={pickedId === recipe.id}
							onAdd={() => onAdd(recipe)}
							onDragStart={() => onDragStart(recipe)}
							onDragEnd={onDragEnd}
						/>
					))}
				</ul>
			)}
		</section>
	);
}
