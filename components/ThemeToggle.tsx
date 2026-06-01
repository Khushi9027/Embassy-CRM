"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="bg-heritageCrimson text-pureWhite px-3 py-2 rounded hover:bg-estateGold transition"
    >
      {dark ? "Switch to Light" : "Switch to Dark"}
    </button>
  );
}
