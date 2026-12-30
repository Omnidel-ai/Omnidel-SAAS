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

/** The last step of sign-up. Nothing is paid there; the platform ends the trial after so many days (its TRIAL_DAYS, decision 324). */
export const TRIAL = {
  days: 14,
  title: "Free for 14 days",
  /** `price` is the sum for one person and month. */
  text: (price: string) => `Nothing to pay now. After 14 days it is ${price} a month for each person, plus GST, and only if you decide to go on.`,
  after: "If you do not go on, you can still read everything. Nothing is deleted.",
  button: "Start free",
  until: (day: string) => `Free until ${day}. Nothing was charged.`,
} as const;

/** One free trial for each phone number (platform decision 332). Said right after the phone check, before the questions. */
export const HAD_TRIAL = {
  title: "This number has had its free trial",
  text: "You can still sign up. After you sign in, you buy the seats, and your OmniDEL opens at once. Nothing is charged today; the first bill comes after a month.",
  more: "Do you need more time to try it?",
  write: "Write to us",
  go: "Go on",
  startTitle: (price: string) => `${price} a month for each person`,
  startText: "Plus GST. You buy the seats after you sign in, and your OmniDEL opens at once. The first bill comes after a month.",
  button: "Sign up",
  done: "Sign in and buy the seats. Then your OmniDEL is open.",
} as const;

/**
 * What the owner accepts before starting (platform decision 262). `version` is the date of these words: the platform
 * keeps it only when it is the one in force there (CALL_RECORD_VERSION).
 */
export const TERMS = {
  version: "2026-12-29",
  calls: "When you call the acharya, a service called Sarvam hears you and may record the call. We keep no sound ourselves. Calls are not written down today. If we switch that on, they are written down as text and deleted after 90 days, and by ticking the box you say yes to that. You can turn it off.",
  missing: "Tick the box to accept the terms and the privacy policy.",
} as const;

/** Only who is 18 or older works with a business (platform decision 318). The platform takes nothing but a yes. */
export const ADULT = {
  label: "I am 18 or older.",
  missing: "Tick the box to say that you are 18 or older. Only adults can sign up a business.",
} as const;

/** The screens that take the place of a step. */
export const notices = {
  closed: { title: "Sign-up opens soon", text: "We are getting new instances ready. Write to us and we will tell you when you can start.", action: { children: "Write to us", href: LINKS.signup } },
  preview: "New instances cannot be created on this computer yet. The last step will stop before anything is made.",
  waiting: { title: "Our team is finishing your OmniDEL", text: "You are signed up, and you do not need to do it again. Your OmniDEL needs a little more time: our team will finish it and contact you on your mobile number.", action: { children: "Write to us", href: LINKS.signup } },
};
