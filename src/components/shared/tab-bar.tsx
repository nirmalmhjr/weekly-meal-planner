import { Button } from "@/components/shared/button";

const tabs = [
	{ value: "plan", label: "Plan" },
	{ value: "recipes", label: "Recipes" },
	{ value: "shopping", label: "Shopping" },
] as const;

export type Tab = (typeof tabs)[number]["value"];

type TabBarProps = {
	current: Tab;
	onChange: (tab: Tab) => void;
};

export function TabBar({ current, onChange }: TabBarProps) {
	return (
		<nav
			aria-label="Sections"
			className="fixed inset-x-3 bottom-3 z-10 mx-auto grid max-w-md grid-cols-3 gap-1 rounded-pill border border-border bg-card p-1 lg:hidden"
		>
			{tabs.map((tab) => (
				<Button
					key={tab.value}
					variant={tab.value === current ? "primary" : "secondary"}
					size="compact"
					aria-current={tab.value === current}
					onClick={() => onChange(tab.value)}
				>
					{tab.label}
				</Button>
			))}
		</nav>
	);
}
