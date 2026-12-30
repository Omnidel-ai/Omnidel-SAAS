/** Rupees, with paise only when there are any: ₹1,198 or ₹1,198.40. */
export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

/** Joins class names and leaves out the empty ones. */
export const classes = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");

/** `2027-01-12` as "12 January 2027". It is a day in India, not a moment, so no time zone may move it. */
export const dayInWords = (day: string) => new Date(`${day}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
