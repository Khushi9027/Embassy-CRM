import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: boolean;
}

export default function Card({ children, className = "", padding = true }: CardProps) {
  return (
    <div className={`bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 shadow-sm ${padding ? "p-6" : ""} ${className}`}>
      {children}
    </div>
  );
}