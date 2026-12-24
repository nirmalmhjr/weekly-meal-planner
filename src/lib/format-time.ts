export function formatTime(minutes: number | null) {
	if (minutes === null) return "Time not listed";
	if (minutes === 0) return "No Cooking";
	return `${minutes} min`;
}
