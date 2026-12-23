interface PillProps {
    label:string;
    pressed: boolean;
    onToggle:()=>void;
}

export function Pill({label, pressed, onToggle}: PillProps){
    return (
        <button 
            onClick={onToggle}
            type="button"
            aria-pressed={pressed}
            className="min-h-11 rounded-pill border border-border px-4 text-sm font-medium aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-on-primary"
        >
            {label}
        </button>
    )
}