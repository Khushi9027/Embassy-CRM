import React from "react";

type InputProps = {
  label: string;
  placeholder?: string;
};

export default function Input({ label, placeholder }: InputProps) {
  return (
    <div className="mb-4">
      <label className="block text-inkBlack font-semibold mb-2">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full border border-coolGrey rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-heritageCrimson"
      />
    </div>
  );
}
