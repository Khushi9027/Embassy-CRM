import React from "react";

export default function Badge({ text }: { text: string }) {
  return (
    <span className="bg-estateGold text-pureWhite px-2 py-1 rounded text-sm font-medium">
      {text}
    </span>
  );
}
