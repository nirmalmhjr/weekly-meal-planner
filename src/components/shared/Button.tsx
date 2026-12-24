import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const buttonStyles = cva(
	"min-h-11 rounded-pill font-medium disabled:cursor-not-allowed disabled:opacity-60",
	{
		variants: {
			variant: {
				primary: "bg-primary text-on-primary",
				secondary: "bg-card text-text",
				quiet: "bg-background text-text",
			},
			size: {
				normal: "px-6",
				compact: "px-2",
				icon: "w-11 shrink-0 text-lg",
			},
		},

		defaultVariants: {
			variant: "primary",
			size: "normal",
		},
	},
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonStyles>;

export function Button({
	variant,
	className,
	size,
	type = "button",
	...rest
}: ButtonProps) {
	return (
		<button
			type={type}
			className={buttonStyles({ variant, size, className })}
			{...rest}
		/>
	);
}
