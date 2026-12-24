"use client";

import { useEffect, useState } from "react";
import type { Order } from "@/lib/order";
import type { Answers } from "./types";

const KEY = "od-sign-up";
const NOTHING: Answers = {
  phone: "",
  details: { ownerName: "", email: "", businessName: "", trade: "", city: "", state: "", teamSize: "", gstin: "" },
  prefix: null,
  modules: ["omnipulse"],
  billing: "monthly",
};

/** The answers so far. They stay in this browser tab until sign-up is finished, so a reload does not lose them. */
export function useAnswers(order: Omit<Order, "plan"> & { plan: string | null }) {
  const [answers, setAnswers] = useState<Answers>({ ...NOTHING, ...(order.plan ? { modules: [order.plan, ...order.addOns], billing: order.billing } : {}) });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const kept = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Answers | null;
      // What the pricing page just sent wins over what was kept.
      if (kept) setAnswers((now) => ({ ...now, ...kept, ...(order.plan ? { modules: now.modules, billing: now.billing } : {}) }));
    } catch { /* A private window may refuse; then nothing is kept. */ }
    setLoaded(true);
  }, [order.plan]);
  useEffect(() => {
    if (!loaded) return;
    try { sessionStorage.setItem(KEY, JSON.stringify(answers)); } catch { /* as above */ }
  }, [answers, loaded]);

  return { answers, change: (part: Partial<Answers>) => setAnswers((now) => ({ ...now, ...part })), forget: () => { try { sessionStorage.removeItem(KEY); } catch { /* as above */ } } };
}
