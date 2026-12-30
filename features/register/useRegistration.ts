"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { QUESTIONS, TERMS } from "@/content/register";
import { useCountdown } from "@/hooks/useCountdown";
import { useTask } from "@/hooks/useTask";
import { ApiError } from "@/lib/api-client";
import { forSale } from "@/lib/for-sale";
import { orderFromQuery } from "@/lib/order";
import { isCode, isMobile } from "@/lib/validation";
import { ERROR, REFUSAL } from "@/types/api";
import { basketOf } from "./basket";
import { problemWith, suggestPrefix } from "./rules";
import { registerService } from "./service";
import type { Answers, Details, Instance, QuestionId, Stage } from "./types";
import { useAnswers } from "./useAnswers";
import { useCatalog } from "./useCatalog";
import { useStage } from "./useStage";

const ORDER = QUESTIONS.map((q) => q.id);
const failedWith = (e: unknown, code: string) => e instanceof ApiError && e.code === code;
const refusedFor = (e: unknown, reason: string) => e instanceof ApiError && e.reason === reason;

/** Everything sign-up knows and can do. The screens only show it. */
export function useRegistration() {
  const query = useSearchParams();
  const [order] = useState(() => orderFromQuery(query));
  const { answers, change, forget } = useAnswers(order);
  const catalog = useCatalog();
  const [code, setCode] = useState("");
  const [codeRight, setCodeRight] = useState(false);
  const [verified, setVerified] = useState(false);
  /** False when this number has had its free trial. */
  const [freeTrial, setFreeTrial] = useState(true);
  /** The questions somebody has passed. From the last screen, changing one answer goes straight back to it. */
  const [passed, setPassed] = useState<QuestionId[]>([]);
  const [instance, setInstance] = useState<Instance | null>(null);
  const [resendIn, startResend] = useCountdown();
  const { busy, error, setError, run } = useTask();

  const prefix = answers.prefix ?? suggestPrefix(answers.details.businessName);
  const sale = catalog.catalog && forSale(catalog.catalog);
  const sold = sale && [sale.plan.slug, ...sale.addOns.map((a) => a.module)];
  /** The module a link asked for that is not for sale. */
  const missing = sold && order.plan && !sold.includes(order.plan) ? order.plan : null;
  /** What was chosen beside the plan. */
  const modules = answers.modules.filter((m) => m !== sale?.plan.slug && (!sold || sold.includes(m)));
  const basket = basketOf(catalog.catalog, modules);
  // Somebody who comes from the pricing page has already chosen.
  const chosenBefore = order.plan !== null && !missing;
  const questions = ORDER.filter((id) => !chosenBefore || id !== "modules");

  const { stage, back, go: open, goBack } = useStage("phone", (to) => instance === null && !busy && (to === "phone" || to === "otp" || verified));
  function go(to: Stage, options?: { replace?: boolean }) {
    setError(null);
    open(to, options);
  }
  /** The first question without a good answer that has not been passed yet, or the last step. */
  const firstOpen = (done: QuestionId[], a: Answers): Stage => questions.find((id) => !done.includes(id) || problemWith(id, a) !== null) ?? "start";

  const sendCode = () => run(async () => {
    if (!isMobile(answers.phone)) throw new Error("Enter your 10-digit mobile number.");
    const { resendAfter } = await registerService.sendCode(answers.phone);
    startResend(typeof resendAfter === "number" ? Math.min(Math.max(resendAfter, 0), 120) : 30);
    setCode("");
    if (stage !== "otp") open("otp");
  });

  const verify = (typed: string) => run(async () => {
    if (!isCode(typed)) throw new Error("Enter the 6-digit code.");
    let free = true;
    try {
      free = (await registerService.verifyCode(answers.phone, typed)).freeTrial !== false;
    } catch (e) {
      setCode("");
      throw failedWith(e, ERROR.expired) ? new Error("That code is not right. Try again.") : e;
    }
    setVerified(true);
    setFreeTrial(free);
    // Long enough to see the field turn green.
    setCodeRight(true);
    await new Promise((done) => setTimeout(done, 500));
    setCodeRight(false);
    // The code is used up, so Back goes to the number.
    open(free ? firstOpen(passed, answers) : "again", { replace: true });
  });
  /** From "this number has had its free trial" to the questions. */
  const goOn = () => go(firstOpen(passed, answers));

  /** Keeps an answer and opens the next question. `part` is for answers given with one tap. */
  function answer(id: QuestionId, part: Partial<Answers> = {}) {
    const next = { ...answers, ...part };
    change(part);
    const problem = problemWith(id, next);
    if (problem) return setError(problem);
    const done = passed.includes(id) ? passed : [...passed, id];
    setPassed(done);
    go(firstOpen(done, next));
  }

  const start = () => run(async () => {
    const { details: d } = answers, { plan, addOns, total } = basket;
    if (!plan) throw new Error("Choose a module first.");
    try {
      const made = await registerService.submit({
        phone: answers.phone,
        ...d,
        ownerName: d.ownerName.trim(),
        email: d.email.trim(),
        businessName: d.businessName.trim(),
        city: d.city.trim(),
        teamSize: d.teamSize.replace("–", "-"),
        gstin: d.gstin || null,
        prefix,
        planSlug: plan.slug,
        billing: "monthly",
        seenAmountInr: total,
        addons: addOns.map((a) => a.module),
        // The button goes on only with both boxes ticked.
        adult: true,
        ...(freeTrial ? {} : { withoutTrial: true as const }),
        termsVersion: TERMS.version,
      });
      setInstance(made);
      forget();
      open("done", { replace: true });
    } catch (e) {
      if (refusedFor(e, REFUSAL.setupPending)) { forget(); return open("waiting", { replace: true }); }
      if (failedWith(e, ERROR.expired)) {
        setVerified(false);
        open("phone");
        throw new Error("Your number check has expired. Verify your number again to continue.");
      }
      // Another business of this number was made since the phone check.
      if (refusedFor(e, REFUSAL.trialUsed)) { setFreeTrial(false); return open("again"); }
      if (refusedFor(e, REFUSAL.priceChanged)) { catalog.reload(); throw e; }
      if (failedWith(e, ERROR.taken)) open("prefix");
      throw e;
    }
  });

  const at = questions.indexOf(stage as QuestionId);
  return {
    stage, back, go, goBack, busy, error, setError,
    answers, change, setDetail: (key: keyof Details, value: string) => { change({ details: { ...answers.details, [key]: value } }); setError(null); },
    answer, code, setCode, codeRight, resendIn, sendCode, verify,
    prefix, modules, catalog, sale, basket, missing, start, instance, freeTrial, goOn,
    /** How far they are, 0 to 1. */
    progress: stage === "phone" ? 0.04 : stage === "otp" || stage === "again" ? 0.08 : stage === "start" ? 0.96 : stage === "done" || stage === "waiting" ? 1 : 0.1 + (0.84 * Math.max(0, at)) / questions.length,
  };
}

export type RegistrationFlow = ReturnType<typeof useRegistration>;
