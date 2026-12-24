import type { ComponentProps } from "react";

export const fieldStyles =
	"min-h-11 w-full min-w-0 rounded-photo border border-border-input bg-card px-3 placeholder:text-text-muted aria-[invalid=true]:border-error";

type TextFieldProps = ComponentProps<"input"> & {
	id: string;
	label: string;
	error?: string;
};

export function TextField({ id, label, error, ...rest }: TextFieldProps) {
	return (
		<div>
			<label htmlFor={id} className="mb-1 block text-sm font-medium">
				{label}
			</label>
			<input
				id={id}
				aria-invalid={!!error}
				aria-describedby={error ? `${id}-error` : undefined}
				className={fieldStyles}
				{...rest}
			/>
			{error && (
				<p id={`${id}-error`} className="mt-1 text-sm text-error">
					{error}
				</p>
			)}
		</div>
	);
}
