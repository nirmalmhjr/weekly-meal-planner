import { useEffect, useState } from "react";

// Works like useState, but also keeps the value in the browser's localStorage
export function useSavedState<T>(key: string, startValue: T) {
	const [value, setValue] = useState<T>(() => readSaved(key, startValue));

	useEffect(() => {
		try {
			localStorage.setItem(key, JSON.stringify(value));
		} catch {
			// The browser blocks storage or it is full. The app still works, it just won't remember.
		}
	}, [key, value]);

	return [value, setValue] as const;
}

function readSaved<T>(key: string, startValue: T): T {
	try {
		const saved = localStorage.getItem(key);
		return saved ? JSON.parse(saved) : startValue;
	} catch {
		return startValue;
	}
}
