import { type FormEvent, useEffect, useRef, useState } from "react";
import { IngredientFields } from "@/components/ingredient-fields";
import { Button } from "@/components/shared/Button";
import { Pill } from "@/components/shared/PIlls";
import { TextField } from "@/components/shared/TextField";
import { dietOptions } from "@/lib/diet";
import { meals } from "@/lib/plan";
import {
	emptyForm,
	emptyRow,
	type FormValues,
	type IngredientRow,
	toRecipe,
	validate,
} from "@/lib/recipe-form";
import type { Recipe } from "@/types/recipe";

type RecipeFormProps = {
	usedTitles: string[];
	onSave: (recipe: Recipe) => void;
	onClose: () => void;
};

function toggleItem(list: string[], item: string) {
	return list.includes(item)
		? list.filter((other) => other !== item)
		: [...list, item];
}

export function RecipeForm({ usedTitles, onSave, onClose }: RecipeFormProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const [form, setForm] = useState<FormValues>(emptyForm);
	const [triedToSave, setTriedToSave] = useState(false);

	// Errors show only after the first try, then update while you type
	const errors = triedToSave ? validate(form, usedTitles) : {};

	useEffect(() => {
		if (!dialogRef.current?.open) dialogRef.current?.showModal();
	}, []);

	function change(changes: Partial<FormValues>) {
		setForm({ ...form, ...changes });
	}

	function changeRow(id: number, changes: Partial<IngredientRow>) {
		change({
			rows: form.rows.map((row) =>
				row.id === id ? { ...row, ...changes } : row,
			),
		});
	}

	function removeRow(id: number) {
		change({ rows: form.rows.filter((row) => row.id !== id) });
		document.getElementById("add-ingredient")?.focus();
	}

	function save(event: FormEvent) {
		event.preventDefault();
		const [firstProblem] = Object.keys(validate(form, usedTitles));

		if (firstProblem) {
			setTriedToSave(true);
			document.getElementById(firstProblem)?.focus();
			return;
		}

		dialogRef.current?.close();
		onSave(toRecipe(form));
	}

	return (
		<dialog
			ref={dialogRef}
			aria-labelledby="form-heading"
			onClose={onClose}
			className="m-auto w-[min(720px,100vw-2rem)] rounded-panel bg-card p-5 text-text backdrop:bg-black/50 sm:p-7"
		>
			<form noValidate onSubmit={save} className="grid gap-5">
				<h2 id="form-heading">Add a recipe</h2>

				<TextField
					id="title"
					label="Recipe name"
					value={form.title}
					error={errors.title}
					onChange={(event) => change({ title: event.target.value })}
				/>

				<div className="grid grid-cols-2 items-start gap-3">
					<TextField
						id="time"
						label="Minutes to cook"
						placeholder="Optional"
						inputMode="numeric"
						value={form.time}
						error={errors.time}
						onChange={(event) => change({ time: event.target.value })}
					/>
					<TextField
						id="servings"
						label="Servings"
						inputMode="numeric"
						value={form.servings}
						error={errors.servings}
						onChange={(event) => change({ servings: event.target.value })}
					/>
				</div>

				<fieldset
					id="mealTypes"
					tabIndex={-1}
					aria-describedby={errors.mealTypes ? "mealTypes-error" : undefined}
				>
					<legend className="mb-1 text-sm font-medium">Good for</legend>
					<div className="flex flex-wrap gap-2">
						{meals.map((meal) => (
							<Pill
								key={meal}
								label={meal.charAt(0).toUpperCase() + meal.slice(1)}
								pressed={form.mealTypes.includes(meal)}
								onToggle={() =>
									change({ mealTypes: toggleItem(form.mealTypes, meal) })
								}
							/>
						))}
					</div>
					{errors.mealTypes && (
						<p id="mealTypes-error" className="mt-1 text-sm text-error">
							{errors.mealTypes}
						</p>
					)}
				</fieldset>

				<fieldset
					id="diet"
					tabIndex={-1}
					aria-describedby={errors.diet ? "diet-error" : undefined}
				>
					<legend className="mb-1 text-sm font-medium">Diet</legend>
					<div className="flex flex-wrap gap-2">
						{dietOptions.map((diet) => (
							<Pill
								key={diet.value}
								label={diet.label}
								pressed={form.diet.includes(diet.value)}
								onToggle={() =>
									change({ diet: toggleItem(form.diet, diet.value) })
								}
							/>
						))}
					</div>
					{errors.diet && (
						<p id="diet-error" className="mt-1 text-sm text-error">
							{errors.diet}
						</p>
					)}
				</fieldset>

				<fieldset>
					<legend className="mb-1 text-sm font-medium">Ingredients</legend>
					<div className="grid gap-4 sm:gap-2">
						{form.rows.map((row, index) => (
							<IngredientFields
								key={row.id}
								row={row}
								number={index + 1}
								nameError={errors[`name-${row.id}`]}
								amountError={errors[`amount-${row.id}`]}
								canRemove={form.rows.length > 1}
								onChange={(changes) => changeRow(row.id, changes)}
								onRemove={() => removeRow(row.id)}
							/>
						))}
					</div>
					<Button
						id="add-ingredient"
						variant="quiet"
						className="mt-3"
						onClick={() => change({ rows: [...form.rows, emptyRow()] })}
					>
						Add ingredient
					</Button>
				</fieldset>

				<div className="flex justify-end gap-2">
					<Button variant="quiet" onClick={() => dialogRef.current?.close()}>
						Cancel
					</Button>
					<Button type="submit">Save recipe</Button>
				</div>
			</form>
		</dialog>
	);
}
