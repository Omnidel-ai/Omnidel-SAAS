import type { ComponentProps } from "react";
import { classes } from "@/lib/format";

/** A text field. Give it a label: `aria-labelledby` or `aria-label`. */
export function Input({ className, ...rest }: ComponentProps<"input">) {
  return <input {...rest} className={classes("od-input", className)} />;
}
