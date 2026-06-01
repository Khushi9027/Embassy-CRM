import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
}

const variants: Record<Variant, string> = {
  primary:   "bg-heritageCrimson text-white hover:opacity-90 shadow-sm",
  secondary: "bg-ivoryParchment text-inkBlack border border-coolGrey hover:border-heritageCrimson dark:bg-white/5 dark:text-white dark:border-white/10",
  ghost:     "text-gray-500 hover:text-inkBlack hover:bg-ivoryParchment dark:hover:bg-white/5 dark:hover:text-white",
  danger:    "bg-red-600 text-white hover:bg-red-700",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs rounded-md",
  md: "px-4 py-2 text-sm rounded-lg",
  lg: "px-6 py-3 text-base rounded-xl",
};

export default function Button({
  children, variant = "primary", size = "md",
  onClick, disabled, className = "", type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}