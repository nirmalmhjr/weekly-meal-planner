import { cva, type VariantProps } from "class-variance-authority";
import type {  ComponentProps } from "react";

const buttonStyles = cva(
    'min-h-11 rounded-pill px-6 font-medium disabled: cursor-not-allowed disabled:opacity-60',
    {
        variants: {
            variant: {
                primary:'bg-primary text-on-primary',
                secondary:'bg-card text-text'
        },
    },

        defaultVariants: {
            variant:'primary'
    }
}
)

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonStyles>

export function Button({variant, className, type="button", ...rest} : ButtonProps){
    return (
        <button type={type} className={buttonStyles({variant, className})} {...rest}/>
    )
}