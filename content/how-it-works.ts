export const howPage = {
  title: "You say it. It gets done.",
  lead: "Say a task out loud, in any language. It lands on the board with an owner and a deadline.",
  closing: "Put your first crew on OmniPulse this week",
};

/** Each run is one voice command and what the agent did with it, step by step. */
export const runs = [
  {
    lang: "Hinglish",
    speaker: "Captain Bikram",
    site: "Flat 4B, New Town",
    text: "Kal tak kitchen aur bathroom ki tiling khatam karni hai. Raju aur Meena lagao.",
    reply: "7 tasks set for Raju and Meena, due tomorrow 6 pm.",
    steps: [
      { label: "Understood", detail: "Hinglish voice note", time: "09:02" },
      { label: "Planned", detail: "7 tasks for Raju and Meena", time: "09:02" },
      { label: "Checked", detail: "3 photos, tiles level", time: "16:31" },
      { label: "Scored", detail: "Kitchen tiling, 9.2 / 10", time: "16:31" },
      { label: "Paid", detail: "₹640 added to Raju’s pay", time: "16:32" },
    ],
  },
  {
    lang: "বাংলা",
    speaker: "Captain Sunita",
    site: "Tower C, New Town",
    text: "আজ টাওয়ার সি-তে দেয়ালে পুট্টি শেষ করতে হবে।",
    reply: "4 tasks set for your crew at Tower C, due today 5 pm.",
    steps: [
      { label: "Understood", detail: "Bengali voice note", time: "08:15" },
      { label: "Planned", detail: "4 tasks for Sunita’s crew", time: "08:15" },
      { label: "Checked", detail: "8 photos, 1 wall needs a 2nd coat", time: "15:40" },
      { label: "Scored", detail: "Wall putty, 8.4 / 10", time: "15:41" },
      { label: "Paid", detail: "₹1,920 across 4 workers", time: "15:42" },
    ],
  },
  {
    lang: "English",
    speaker: "Captain Bikram",
    site: "Flat 4B, New Town",
    text: "Who hasn’t sent photos for Flat 4B yet?",
    reply: "Arif K. owes 2 photos. I’ve sent him a voice reminder in Hindi.",
    steps: [
      { label: "Understood", detail: "Question in English", time: "17:05" },
      { label: "Searched", detail: "Flat 4B board, 12 tasks today", time: "17:05" },
      { label: "Found", detail: "Arif K., 2 tasks without photos", time: "17:05" },
      { label: "Reminded", detail: "Voice note to Arif, in Hindi", time: "17:06" },
    ],
  },
];

export const beforeAfter = {
  title: "What changes on day one",
  lead: "Same crew, same site. Now the work is seen.",
  before: { tag: "Before", title: "Hard work nobody sees" },
  after: { tag: "With OmniPulse", title: "Every effort counted" },
  rows: [
    { before: "Work is forgotten by evening", after: "Every task is on the board, with photos" },
    { before: "Pay is settled by argument", after: "Pay adds up from scores, on its own" },
    { before: "Captains chase calls all day", after: "One captain, one calm board" },
  ],
};

/** "From sign-up to a working crew": the onboarding steps, in order. */
export const journey = {
  title: "From sign-up to a working crew",
  lead: "Five steps, and most teams are done in a week.",
  steps: [
    { title: "Sign up", text: "Create your OmniDEL ID with your mobile number and pick a plan for your team." },
    { title: "Upload knowledge", text: "Share your policies, SOPs and FAQs so your Acharyas learn how your company works." },
    { title: "Sync your system", text: "Add your crew and sites. Acharyas keep their knowledge up to date as things change." },
    { title: "Assign tasks", text: "Say a task out loud, in any language. It lands on the board with an owner and a deadline." },
    { title: "Crew gets to work", text: "Karyakartas use the Acharya app to do the day’s tasks, send photo proof and learn as they go." },
  ],
};
