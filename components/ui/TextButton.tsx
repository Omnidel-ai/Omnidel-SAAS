import type { ComponentProps } from "react";
import { classes } from "@/lib/format";

/** A quiet button that looks like text: Back, Send again. `strong` is green and underlined. */
export function TextButton({ strong, className, ...rest }: ComponentProps<"button"> & { strong?: boolean }) {
  return <button type="button" {...rest} className={classes("od-textbtn", strong && "od-textbtn--strong", className)} />;
}
