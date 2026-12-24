import type { Module, ModuleId } from "@/types/catalog";
import type { Tone } from "@/types/ui";

/** The words for each module. Prices, seats and what is for sale come from the platform (lib/server/catalog.ts), never from here. */
export const modules: Module[] = [
  {
    id: "omnipulse",
    name: "OmniPulse",
    for: "For crews that want every day of work seen and scored.",
    soon: false,
    features: [
      "Teams, projects and a live board — kanban, table, calendar",
      "Voice and photo task updates, in any language",
      "AI scoring and a review queue for captains",
      "A daily scoreboard for every worker",
    ],
  },
  {
    id: "omnimart",
    name: "OmniMart",
    for: "For businesses that sell and deliver.",
    soon: true,
    features: ["Lead pipeline, from new lead to final approval", "Missions with a pace to hit", "Schedule and site visits", "Store dashboard with sales numbers"],
  },
  {
    id: "omnistudio",
    name: "OmniStudio",
    for: "For businesses that show their work to win more.",
    soon: false,
    features: ["Make images for your brand from a few words", "Change one part of an image with a brush", "Your logo and brand pictures as a guide", "One shared library, ready to add to a task"],
  },
  {
    id: "inventory",
    name: "Inventory",
    for: "For businesses that keep stock on shelves and sites.",
    soon: true,
    features: ["Stock counts for every store and site", "Low-stock alerts", "Stock in and out, with who moved it"],
  },
  {
    id: "storefront",
    name: "Storefront",
    for: "For businesses that want customers to order online.",
    soon: true,
    features: ["Your own page with your products", "Customers order from their phone", "Orders go straight to your team"],
  },
  {
    id: "omnimoney",
    name: "OmniMoney",
    for: "For businesses that want money in and out in one place.",
    soon: true,
    features: ["Payments you receive and payments you owe", "Worker pay worked out from scores", "A simple monthly summary"],
  },
];

/** Each module keeps one colour on the products and pricing pages. */
export const MODULE_TONE: Record<ModuleId, Tone> = { omnipulse: "green", omnimart: "sun", omnistudio: "lilac", inventory: "leaf", storefront: "peach", omnimoney: "green" };

export const statusOf = (m: Module) => (m.soon ? "Coming soon" : "Available now");
