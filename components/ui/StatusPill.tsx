import type { Tone } from "@/types/ui";
import { Pill } from "./Pill";

/** What each status means, by colour: green is done, yellow is going on, lilac is planned, peach needs somebody. */
const MEANING: Record<string, Tone> = {
  Done: "leaf", Learned: "leaf", Opened: "leaf", On: "leaf", "Available now": "leaf",
  Doing: "sun", Reading: "sun", "Day 4": "sun",
  Planned: "lilac", Open: "lilac",
  "Due soon": "peach",
};

/** A status in the colour of its meaning. A word it does not know stays neutral. */
export function StatusPill({ children }: { children: string }) {
  return <Pill tone={MEANING[children] ?? "pale"}>{children}</Pill>;
}
