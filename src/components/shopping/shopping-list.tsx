import { useSavedState } from "@/hooks/use-saved-state";
import {
	buildShoppingList,
	categories,
	type ShoppingItem,
} from "@/lib/shopping-list";
import type { Recipe } from "@/types/recipe";

// The amount is part of the key, so an item is unticked if you need more of it later
function keyOf(item: ShoppingItem) {
	return `${item.name} ${item.amount}`;
}

export function ShoppingList({ recipes }: { recipes: Recipe[] }) {
	const [ticked, setTicked] = useSavedState<string[]>("ticked-items", []);

	const items = buildShoppingList(recipes);
	const left = items.filter((item) => !ticked.includes(keyOf(item))).length;

	function toggle(key: string) {
		setTicked(
			ticked.includes(key)
				? ticked.filter((item) => item !== key)
				: [...ticked, key],
		);
	}
	return (
		<div className="-mx-3 -mb-3 rounded-card bg-card p-4">
			<h2>Shopping list</h2>

			{items.length === 0 ? (
				<p className="py-6 text-center text-sm text-text-muted">
					Add a recipe to your week and its ingredients appear here.
				</p>
			) : (
				<>
					<p className="text-sm text-text-muted">
						{left} of {items.length} items left to buy
					</p>
					<div className="xl:max-h-[480px] xl:overflow-y-auto">
						{categories.map((category) => {
							const group = items.filter((item) => item.category === category);
							if (group.length === 0) return null;

							return (
								<div key={category} className="mt-3">
									<h3 className="text-sm">{category}</h3>
									<ul>
										{group.map((item) => {
											const key = keyOf(item);
											const isTicked = ticked.includes(key);
											return (
												<li key={item.name}>
													<label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
														<input
															type="checkbox"
															checked={isTicked}
															onChange={() => toggle(key)}
															className="size-5 shrink-0 accent-primary"
														/>
														<span
															className={
																isTicked ? "text-text-muted line-through" : ""
															}
														>
															{item.name}
														</span>
														<span className="ml-auto text-right text-text-muted">
															{item.amount}
														</span>
													</label>
												</li>
											);
										})}
									</ul>
								</div>
							);
						})}
					</div>
				</>
			)}
		</div>
	);
}
