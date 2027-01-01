import type React from "react";

export default function Header({ text, children }: { text: string, children?: React.ReactNode }) {
  return (
    <div className="flex justify-between">
      <p className="text-2xl">{text}</p>
      {children}
    </div>
  )
}