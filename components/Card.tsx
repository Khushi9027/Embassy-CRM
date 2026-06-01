import React from "react";

export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-pureWhite shadow-md rounded-lg p-6 border border-coolGrey">
      {children}
    </div>
  );
}
