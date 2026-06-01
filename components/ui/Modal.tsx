"use client";
import { ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export default function Modal({ open, onClose, title, children }: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-2xl p-6 max-w-md w-full shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-inkBlack dark:text-white">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-inkBlack dark:hover:text-white text-2xl font-light leading-none">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}