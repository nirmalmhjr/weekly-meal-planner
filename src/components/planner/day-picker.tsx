import { days, meals } from "@/lib/plan";

type DayPickerProps = {
	current: string;
	countOn: (day: string) => number;
	onPick: (day: string) => void;
};

export function DayPicker({ current, countOn, onPick }: DayPickerProps) {
	return (
		<fieldset
			aria-label="Day"
			className="grid min-w-0 grid-cols-7 gap-1 sm:hidden"
		>
			{days.map((day) => (
				<button
					key={day}
					type="button"
					aria-pressed={day === current}
					aria-label={`${day}, ${countOn(day)} of ${meals.length} meals planned`}
					onClick={() => onPick(day)}
					className="min-h-16 rounded-photo border border-transparent bg-card text-sm aria-pressed:border-secondary-line aria-pressed:bg-secondary"
				>
					<span className="block font-medium">{day.slice(0, 3)}</span>
					<span className="text-text-muted">
						{countOn(day)}/{meals.length}
					</span>
				</button>
			))}
		</fieldset>
	);
}
