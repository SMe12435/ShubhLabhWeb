"use client";

import { type ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gold";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-saffron text-white hover:bg-saffron-dark shadow-lg shadow-saffron/20 active:scale-[0.98]",
  secondary:
    "bg-transparent text-saffron-dark border-2 border-saffron hover:bg-saffron-surface",
  ghost:
    "text-text-muted hover:text-text hover:bg-cream-dark",
  gold:
    "bg-gradient-to-r from-gold-light to-gold-bright text-ink hover:from-gold to-gold-light shadow-lg shadow-gold/25 active:scale-[0.98]",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-base",
  lg: "px-9 py-4 text-lg",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", href, children, ...props }, ref) => {
    const classes = `inline-flex items-center justify-center font-bold rounded-full cursor-pointer transition-all duration-200 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

    if (href) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
