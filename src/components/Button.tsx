import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline";
    size?: "sm" | "md" | "lg";
}

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center tracking-widest uppercase transition-all duration-300 font-light border-[0.5px] leading-normal";

    const variants = {
        primary: "bg-foreground text-background border-foreground hover:bg-background hover:text-foreground",
        secondary: "bg-background text-foreground border-transparent hover:border-border",
        outline: "bg-transparent text-foreground border-border hover:border-foreground hover:bg-foreground hover:text-background",
    };

    const sizes = {
        sm: "px-6 pt-2.5 pb-3 text-xs",
        md: "px-10 pt-3.5 pb-4 text-xs md:text-sm",
        lg: "px-12 pt-4 pb-5 text-xs md:text-sm w-full sm:w-auto",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        />
    );
}
