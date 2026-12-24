import { LINKS, ROUTES } from "@/config/routes";
import { modules } from "./modules";

export const brand = {
  name: "OmniDEL.ai",
  tagline: "AI-native gamification of work. A KarmYog Education Network venture.",
  legal: "© 2026 JVL Management and Services Pvt. Ltd. · New Town, Kolkata",
  trademark: "The “OmniDEL” trademark is used under licence.",
};

export const nav = [
  { label: "Products", href: ROUTES.products },
  { label: "How it works", href: ROUTES.howItWorks },
  { label: "Acharyas", href: ROUTES.acharyas },
  { label: "Pricing", href: ROUTES.pricing },
];

/** The buttons that appear on more than one page. Use them as <Button {...actions.demo} />. */
export const actions = {
  start: { children: "Get started", href: ROUTES.pricing },
  signUp: { children: "Get started", href: ROUTES.register },
  tryAgent: { children: "Try the agent", href: ROUTES.pricing },
  plans: { children: "See plans & pricing", href: ROUTES.pricing },
  howItWorks: { children: "See how it works", href: ROUTES.howItWorks },
  acharyas: { children: "Meet the Acharyas", href: ROUTES.acharyas },
  demo: { children: "Book a demo", href: LINKS.demo },
  home: { children: "Go to the home page", href: ROUTES.home },
};

/** A line without an address is plain text until its page exists. */
export const footer: { title: string; links: { label: string; href?: string }[] }[] = [
  { title: "Products", links: modules.map((m) => ({ label: m.name, href: ROUTES.products })) },
  { title: "Company", links: ["About", "Heritage", "Careers", "Contact"].map((label) => ({ label })) },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: LINKS.privacy },
      { label: "Terms of use", href: LINKS.terms },
      { label: "Disclaimer", href: LINKS.disclaimer },
    ],
  },
];

/** Shown when a page does not exist, or breaks. */
export const messages = {
  notFound: { title: "This page does not exist", lead: "The link may be old, or the address may have a typing mistake." },
  failed: { title: "This page did not load", lead: "Something went wrong on our side. Please try again.", retry: "Try again" },
};
