"use client";

import { useEffect, useState } from "react";
import { prefixProblem } from "./rules";
import { registerService } from "./service";

type Check = { state: "idle" | "checking" | "ok" | "bad" | "failed"; text?: string; suggestion?: string | null };

/** Asks whether an address is free, 400 ms after the last keystroke. */
export function useAddressCheck(prefix: string): Check {
  const [check, setCheck] = useState<Check>({ state: "idle" });
  const problem = prefixProblem(prefix);

  useEffect(() => {
    if (problem) { setCheck(prefix ? { state: "bad", text: problem } : { state: "idle" }); return; }
    setCheck({ state: "checking" });
    let current = true;
    const id = setTimeout(() => {
      registerService.checkAddress(prefix).then(
        (a) => { if (current) setCheck(a.available ? { state: "ok" } : { state: "bad", text: a.reason ?? "That address is taken.", suggestion: a.suggestion }); },
        (e: Error) => { if (current) setCheck({ state: "failed", text: e.message }); },
      );
    }, 400);
    return () => { current = false; clearTimeout(id); };
  }, [prefix, problem]);
  return check;
}
