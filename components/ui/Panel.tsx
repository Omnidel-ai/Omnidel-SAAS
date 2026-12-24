import type { ComponentProps } from "react";
import { classes } from "@/lib/format";
import type { Tone } from "@/types/ui";

/** The large rounded colour panel. Data attributes for motion (see components/motion) can be added to it. */
export function Panel({ tone, as: As = "div", className, ...rest }: ComponentProps<"div"> & { tone?: Tone; as?: "div" | "article" | "section" }) {
  return <As {...rest} className={classes("od-panel", className, tone && `tone-${tone}`)} />;
}
