"use client";

import { useEffect, useState } from "react";
import { MealPlanner } from "@/components/planner/meal-planner";
import { Button } from "@/components/shared/button";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { getRecipes } from "@/lib/get-recipes";
import type { Recipe } from "@/types/recipe";

export function RecipeLoader() {
	const [recipes, setRecipes] = useState<Recipe[] | null>(null);
	const [failed, setFailed] = useState(false);

	function load() {
		getRecipes()
			.then(setRecipes)
			.catch(() => setFailed(true));
	}

	useEffect(load, []);

	function tryAgain() {
		setFailed(false);
		load();
	}

	if (failed) {
		return (
			<main className="grid min-h-screen place-items-center p-4">
				<div
					role="alert"
					className="max-w-md rounded-panel bg-card p-7 text-center"
				>
					<h1 className="text-lg">We couldn’t load the recipes</h1>
					<p className="mt-1 mb-5 text-text-muted">
						Check your internet connection and try again.
					</p>
					<Button onClick={tryAgain}>Try again</Button>
				</div>
			</main>
		);
	}

	if (!recipes) return <LoadingScreen />;

	return <MealPlanner recipes={recipes} />;
}
