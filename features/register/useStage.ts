"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Stage } from "./types";

/**
 * Which screen is open. Each screen is a step in the browser's history, so the phone's Back gesture goes to the question
 * before and does not leave sign-up. `back` says which way the last move went, for the motion.
 */
export function useStage(first: Stage, mayOpen: (stage: Stage) => boolean) {
  const [stage, setStage] = useState<Stage>(first);
  const [back, setBack] = useState(false);
  const may = useRef(mayOpen);
  may.current = mayOpen;

  const go = useCallback((to: Stage, options: { replace?: boolean } = {}) => {
    const address = `${window.location.pathname}${window.location.search}#${to}`;
    if (options.replace) window.history.replaceState(null, "", address);
    else window.history.pushState(null, "", address);
    setBack(false);
    setStage(to);
  }, []);

  useEffect(() => {
    const moved = () => {
      const to = (window.location.hash.slice(1) || "phone") as Stage;
      if (!may.current(to)) return;
      setBack(true);
      setStage(to);
    };
    window.addEventListener("popstate", moved);
    return () => window.removeEventListener("popstate", moved);
  }, []);

  return { stage, back, go, goBack: () => window.history.back() };
}
