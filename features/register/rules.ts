import { ADDRESS_MAX, isEmail, isGstin } from "@/lib/validation";
import type { Answers, QuestionId } from "./types";

/** The first word of the business name, lowercased, letters and digits only, starting with a letter, as the platform wants it: "Sharma Builders" → "sharma". */
export function suggestPrefix(businessName: string): string {
  const first = businessName.trim().split(/\s+/)[0] ?? "";
  return first.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^[0-9]+/, "").slice(0, ADDRESS_MAX);
}

/** Why a prefix cannot be used, before asking the API; null when it looks fine. */
export function prefixProblem(prefix: string): string | null {
  if (!/^[a-z]/.test(prefix)) return "Start with a letter.";
  if (!/^[a-z0-9]+$/.test(prefix)) return "Use only lowercase letters and numbers.";
  if (prefix.length < 3) return "Use at least 3 characters.";
  if (prefix.length > ADDRESS_MAX) return `Use ${ADDRESS_MAX} characters or fewer.`;
  return null;
}

/** What is wrong with one answer, in words for the person; null when it is fine. The address has its own check. */
export function problemWith(id: QuestionId, { details: d, modules }: Answers): string | null {
  if (id === "modules") return modules.length ? null : "Pick at least one.";
  if (id === "billing" || id === "prefix") return null;
  if (id === "gstin") return d.gstin === "" || isGstin(d.gstin) ? null : "A GST number has 15 characters and starts with 2 digits.";
  if (id === "email") return isEmail(d.email.trim()) ? null : "Check the email address.";
  return d[id].trim() ? null : "Please fill this in.";
}
