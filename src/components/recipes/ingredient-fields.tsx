import { Button } from "@/components/shared/button";
import { fieldStyles } from "@/components/shared/text-field";
import { type IngredientRow, units } from "@/lib/recipe-form";
import { categories } from "@/lib/shopping-list";

type IngredientFieldsProps = {
	row: IngredientRow;
	number: number;
	nameError?: string;
	amountError?: string;
	canRemove: boolean;
	onChange: (changes: Partial<IngredientRow>) => void;
	onRemove: () => void;
};

export function IngredientFields({
	row,
	number,
	nameError,
	amountError,
	canRemove,
	onChange,
	onRemove,
}: IngredientFieldsProps) {
	const errorId = `error-${row.id}`;
	const error = nameError ?? amountError;

	return (
		<div>
			<div className="grid grid-cols-2 gap-2 sm:grid-cols-[2fr_1fr_1fr_1.5fr_44px]">
				<input
					id={`name-${row.id}`}
					aria-label={`Ingredient ${number} name`}
					aria-invalid={!!nameError}
					aria-describedby={nameError ? errorId : undefined}
					placeholder="Ingredient"
					value={row.name}
					onChange={(event) => onChange({ name: event.target.value })}
					className={`${fieldStyles} col-span-2 sm:col-span-1`}
				/>
				<input
					id={`amount-${row.id}`}
					aria-label={`Ingredient ${number} amount`}
					aria-invalid={!!amountError}
					aria-describedby={amountError ? errorId : undefined}
					placeholder="Amount"
					inputMode="decimal"
					value={row.quantity}
					onChange={(event) => onChange({ quantity: event.target.value })}
					className={fieldStyles}
					required
				/>
				<select
					aria-label={`Ingredient ${number} unit`}
					value={row.unit}
					onChange={(event) => onChange({ unit: event.target.value })}
					className={fieldStyles}
				>
					{units.map((unit) => (
						<option key={unit}>{unit}</option>
					))}
				</select>
				<select
					aria-label={`Ingredient ${number} category`}
					value={row.category}
					onChange={(event) => onChange({ category: event.target.value })}
					className={fieldStyles}
				>
					{categories.map((category) => (
						<option key={category}>{category}</option>
					))}
				</select>
				<Button
					variant="quiet"
					size="icon"
					aria-label={`Remove ingredient ${number}`}
					disabled={!canRemove}
					onClick={onRemove}
				>
					×
				</Button>
			</div>
			{error && (
				<p id={errorId} className="mt-1 text-sm text-error">
					{error}
				</p>
			)}
		</div>
	);
}
