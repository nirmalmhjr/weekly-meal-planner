export function LoadingScreen() {
	return (
		<main className="mx-auto w-full max-w-7xl p-4 lg:p-7">
			<h1 className="mb-6 min-h-11">Plan your meals this week</h1>
			<p role="status" className="sr-only">
				Loading recipes
			</p>
			<div
				aria-hidden="true"
				className="grid animate-pulse gap-6 lg:grid-cols-[290px_1fr] xl:grid-cols-[290px_1fr_290px]"
			>
				<div className="hidden rounded-card bg-card lg:block lg:h-[660px]" />
				<div className="h-96 rounded-card bg-card lg:h-[660px]" />
				<div className="hidden h-48 rounded-panel bg-accent lg:col-span-2 lg:block xl:col-span-1" />
			</div>
		</main>
	);
}
