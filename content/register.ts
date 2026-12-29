import { LINKS } from "@/config/routes";
import type { QuestionId } from "@/features/register/types";

/** The lists people choose from in sign-up. */
export const TRADES = ["Construction", "Interiors", "Electrical", "Plumbing", "Painting", "Fabrication", "Facility services", "Other"] as const;
export const TEAM_SIZES = ["1–10", "11–25", "26–50", "51–100", "100+"] as const;
export const STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
] as const;

/** Every question of sign-up, in order. Each one is a screen of its own. */
export const QUESTIONS: { id: QuestionId; part: string; title: string; text?: string }[] = [
  { id: "modules", part: "Your plan", title: "What do you need?", text: "The price is for each person. You can change this any month." },
  { id: "ownerName", part: "About you", title: "What is your name?" },
  { id: "businessName", part: "Your business", title: "What is your business called?" },
  { id: "trade", part: "Your business", title: "What kind of work do you do?" },
  { id: "teamSize", part: "Your business", title: "How many people work with you?" },
  { id: "city", part: "Your business", title: "Which city are you in?" },
  { id: "state", part: "Your business", title: "And which state?" },
  { id: "email", part: "About you", title: "What is your email?", text: "We send your bills here." },
  { id: "gstin", part: "Your business", title: "Do you have a GST number?", text: "It goes on your bills. You can add it later." },
  { id: "prefix", part: "Your address", title: "Choose your address", text: "Your team signs in here." },
];

/** The ways to pay that the demo gateway shows. Nothing is typed and no money moves. */
export const PAY_WAYS = [
  { id: "upi", name: "UPI", about: "Google Pay, PhonePe, Paytm" },
  { id: "card", name: "Card", about: "Credit or debit card" },
  { id: "bank", name: "Net banking", about: "All major banks" },
] as const;

/**
 * What the owner accepts before paying (platform decision 262). `version` is the date of these words: the platform
 * keeps it only when it is the one in force there (CALL_RECORD_VERSION).
 */
export const TERMS = {
  version: "2026-12-29",
  calls: "When you call the acharya, a service called Sarvam hears you and may record the call. We keep no sound ourselves. Calls are not written down today. If we switch that on, they are written down as text and deleted after 90 days, and by ticking the box you say yes to that. You can turn it off.",
  missing: "Tick the box to accept the terms and the privacy policy.",
} as const;

/** The screens that take the place of a step. */
export const notices = {
  closed: { title: "Sign-up opens soon", text: "We are getting new instances ready. Write to us and we will tell you when you can start.", action: { children: "Write to us", href: LINKS.signup } },
  preview: "New instances cannot be created on this computer yet. The last step will stop before paying.",
  waiting: { title: "Your order is with our team", text: "Your payment is recorded, and you do not need to pay again. Your instance needs a little more time: our team will finish it and contact you on your mobile number.", action: { children: "Write to us", href: LINKS.signup } },
};
