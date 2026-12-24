import { LINKS } from "@/config/routes";

/** The OmniVarsity roster, without MahAcharya Ji, who has his own place on every page. Photos in public/acharyas/. */
export const acharyas = [
  { name: "Dr Swapan", field: "Health", photo: "/acharyas/acharya-swapan.webp", bg: "#ecc04a", fg: "#15201a" },
  { name: "Neeranjan", field: "Farming", photo: "/acharyas/acharya-neeranjan.webp", bg: "#4a5f3d", fg: "#ffffff" },
  { name: "Subhas", field: "Business", photo: "/acharyas/acharya-subhas.webp", bg: "#6b2c3a", fg: "#ffffff" },
  { name: "Vivek", field: "Finance", photo: "/acharyas/acharya-vivek.webp", bg: "#b04d27", fg: "#ffffff" },
  { name: "Lakshman", field: "Sales", photo: "/acharyas/acharya-lakshman.webp", bg: "#24402f", fg: "#ffffff" },
  { name: "Soumyajit", field: "Focus", photo: "/acharyas/acharya-soumyajit.webp", bg: "#f1d384", fg: "#15201a" },
];

/**
 * The Acharya page (/acharya). Hero, "Listen to Acharya Ji" voice clips, what an
 * Acharya can do, app screens and the other Acharyas.
 *
 * Portrait: MahAcharya Ji's photo from the OmniVarsity app. Set `portrait` to
 * null to fall back to the "M" monogram; swap in a transparent cut-out later.
 */
export const acharyaPage = {
  hello: "Hello,",
  name: "I’m Acharya Ji",
  lead: "A mentor who knows your company, speaks your crew’s language, and is awake whenever the work is.",
  /** Full-length cut-out (transparent) shown and animated in the hero. */
  figure: "/acharyas/mahacharya-full.webp",
  /**
   * MahAcharya Ji introducing himself, in his own words (from his persona in
   * OmniVarsity), spoken in his OmniVarsity voice (Gemini Live "Charon").
   * `cues` are the start times (seconds) of each line, for the captions.
   */
  intro: {
    /**
     * Lip-synced video of the same intro (MoDA talking-head, made from the
     * full-length image's head and shoulders). It is laid over the figure in
     * the hero while he speaks, and carries the sound.
     */
    video: "/acharyas/mahacharya-talking.mp4",
    cues: [0.15, 4.84, 10.63, 14.74, 22.16, 26.5],
    lines: [
      "Namaste. I am MahAcharya Ji,",
      "the founding Acharya of KarmYog for the 21st Century.",
      "Every Acharya here teaches in my line.",
      "My work is simple: to remove the friction between your intention and your next useful action.",
      "Speak to me in Hindi, Bengali or English.",
      "I will meet you where you are, and give you one clear next step at a time.",
    ],
  },
  cta: { children: "Book a demo", href: LINKS.acharyaDemo },
  closing: "MahAcharya comes with every plan",

  listen: {
    title: "Listen to Acharya Ji",
    lead: "Real conversations, in the voice your crew hears.",
    clips: [
      {
        title: "Leave Policy Query",
        note: "A Karyakarta asks about leave in Hindi. Acharya Ji checks the company policy and files the request.",
        lang: "हिन्दी",
        src: "/audio/acharya-leave-query.mp3",
        duration: 22,
        peaks: [0.69, 0.67, 0.33, 0.67, 0.7, 0.17, 0.69, 0.36, 0.23, 0.27, 0.77, 0.33, 0.08, 0.08, 0.37, 0.8, 0.47, 0.35, 0.57, 0.38, 0.59, 0.5, 0.08, 0.68, 0.53, 0.69, 0.26, 0.49, 0.57, 0.51, 0.42, 0.74, 0.31, 0.11, 0.08, 0.73, 0.78, 0.63, 0.68, 0.78, 0.14, 0.68, 0.7, 0.13, 0.65, 0.51, 0.76, 0.17, 0.22, 1.0, 0.49, 0.24, 0.4, 0.59, 0.08, 0.08, 0.64, 0.56, 0.52, 0.67, 0.51, 0.54, 0.48, 0.08],
      },
      {
        title: "Daily Task Planning",
        note: "A Karyakarta asks what’s on today. Acharya Ji puts the most urgent task first and opens it.",
        lang: "English",
        src: "/audio/acharya-daily-tasks.mp3",
        duration: 23,
        peaks: [0.79, 0.55, 0.19, 0.08, 0.92, 0.58, 0.08, 0.19, 0.88, 0.98, 0.43, 0.09, 0.08, 0.81, 0.65, 0.08, 0.69, 0.35, 0.08, 0.08, 0.43, 0.92, 0.95, 0.77, 0.52, 0.98, 0.9, 0.93, 0.28, 0.08, 0.71, 0.89, 0.51, 0.08, 1.0, 0.85, 0.75, 0.94, 0.86, 0.18, 0.08, 0.92, 0.78, 0.13, 0.77, 0.76, 0.4, 0.08, 0.53, 0.96, 0.49, 0.08, 0.5, 0.53, 0.08, 0.08, 0.71, 0.49, 0.73, 0.55, 0.63, 0.68, 0.35, 0.09],
      },
    ],
  },

  roster: {
    title: "A mentor for every kind of work",
    lead: "Start with these, then create your own.",
    own: { title: "Your own Acharya", text: "Share your policies, SOPs and FAQs, and it learns how your company works." },
  },

  app: {
    title: "Everything runs through an Acharya",
    text: "Tasks, chat and scores all live with the mentor your crew already talks to.",
    points: ["Pick your Acharya", "Talk to MahAcharya Ji", "Do your tasks with an Acharya"],
  },

  capabilities: {
    title: "One mentor, many kinds of help",
    items: [
      {
        key: "knowledge",
        nav: "Company knowledge",
        title: "Knows your company",
        lead: "Upload your policies, SOPs and FAQs once. Acharya Ji answers from them, not from guesswork.",
        mock: {
          head: "Knowledge base",
          rows: [
            { tag: "Policy", text: "Leave policy 2026", status: "Learned" },
            { tag: "SOP", text: "Tile work quality checklist", status: "Learned" },
            { tag: "FAQ", text: "Pay and advance questions", status: "Learned" },
            { tag: "Upload", text: "Safety rules, Tower C.pdf", status: "Reading" },
          ],
        },
      },
      {
        key: "references",
        nav: "References",
        title: "Shows where the answer came from",
        lead: "Every answer points back to the page it came from, so a captain can check it in one tap.",
        mock: {
          head: "“How many casual leaves do I get?”",
          rows: [
            { tag: "Answer", text: "12 per year, you have 7 left", status: "" },
            { tag: "Source", text: "Leave policy 2026, section 3.1", status: "Open" },
            { tag: "Source", text: "Your leave record, Sept", status: "Open" },
          ],
        },
      },
      {
        key: "tasks",
        nav: "Everyday tasks",
        title: "Helps with the day’s work",
        lead: "What’s due, what’s next, what’s blocked. Acharya Ji sorts the day and nudges at the right time.",
        mock: {
          head: "Today, Raju K.",
          rows: [
            { tag: "2 PM", text: "Client follow-up call", status: "Due soon" },
            { tag: "5 PM", text: "Weekly site report", status: "Planned" },
            { tag: "Done", text: "Kitchen wall tiling, photo scored 9.2", status: "Done" },
          ],
        },
      },
      {
        key: "navigate",
        nav: "App guide",
        title: "Finds the way around the app",
        lead: "“Where do I upload my photo?” Acharya Ji explains the steps and opens the right screen.",
        mock: {
          head: "“How do I submit my task report?”",
          rows: [
            { tag: "1", text: "Open ‘My tasks’", status: "Opened" },
            { tag: "2", text: "Pick the finished task, add a photo or note", status: "" },
            { tag: "3", text: "Tap ‘Submit’. It goes straight to your captain.", status: "" },
          ],
        },
      },
      {
        key: "personal",
        nav: "Personalization",
        title: "Shaped to your company",
        lead: "Your names, your sites, your rules. Each crew member gets answers that fit their role and history.",
        mock: {
          head: "Meena S., tiling crew",
          rows: [
            { tag: "Role", text: "Tiler, 3 years", status: "" },
            { tag: "Prefers", text: "Voice replies in Hindi", status: "On" },
            { tag: "Teaching", text: "Grout spacing, one tip a day", status: "Day 4" },
          ],
        },
      },
      {
        key: "languages",
        nav: "Indian languages",
        title: "Speaks your crew’s language",
        lead: "Voice and text in the languages India works in. Ask in one, get the answer in the same one.",
        langs: ["हिन्दी", "বাংলা", "मराठी", "தமிழ்", "తెలుగు", "ಕನ್ನಡ", "മലയാളം", "ગુજરાતી", "ਪੰਜਾਬੀ", "اردو", "English"],
      },
    ],
  },
};
