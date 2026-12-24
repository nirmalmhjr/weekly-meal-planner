export function LetterTile({ title }: { title: string }) {
	return (
		<span
			aria-hidden="true"
			className="grid size-13 shrink-0 place-items-center rounded-photo bg-accent text-lg font-medium text-on-accent"
		>
			{title.charAt(0)}
		</span>
	);
}
