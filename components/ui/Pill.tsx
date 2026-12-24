import type { ReactNode } from "react";
import type { Tone } from "@/types/ui";
import { classes } from "@/lib/format";

/** A small label, in a panel colour when it has a tone. */
export function Pill({ tone, children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={classes("od-pill", tone && `tone-${tone}`)}>
      {children}
    </span>
  );
}
