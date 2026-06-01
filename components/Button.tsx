import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

export default function Button({
  children,
  onClick,
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-heritageCrimson text-pureWhite px-4 py-2 rounded font-semibold shadow-md hover:bg-estateGold transition-colors duration-300"
    >
      {children}
    </button>
  );
}
