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
  { id: "modules", part: "Your plan", title: "What do you need?", text: "Pick one or more. You can change this any month." },
  { id: "billing", part: "Your plan", title: "Pay every month, or once a year?" },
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

/** The screens that take the place of a step. */
export const notices = {
  closed: { title: "Sign-up opens soon", text: "We are getting new instances ready. Write to us and we will tell you when you can start.", action: { children: "Write to us", href: LINKS.signup } },
  preview: "New instances cannot be created on this computer yet. The last step will stop before paying.",
  waiting: { title: "Your order is with our team", text: "Your payment is recorded, and you do not need to pay again. Your instance needs a little more time: our team will finish it and contact you on your mobile number.", action: { children: "Write to us", href: LINKS.signup } },
};
