"use client";

import type { Key } from "react";

/** A row of choices where one is always on. `className` sets how the row is laid out. In a row that swipes, the tapped one moves to the middle. */
export function Tabs<T extends Key | null>({ label, options, value, onChange, className }: { label: string; options: readonly { value: T; label: string }[]; value: T; onChange: (value: T) => void; className?: string }) {
  return (
    <div className={className} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value ?? "all"} type="button" className="od-tab" aria-pressed={o.value === value} onClick={(e) => { onChange(o.value); e.currentTarget.scrollIntoView({ block: "nearest", inline: "center" }); }}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
