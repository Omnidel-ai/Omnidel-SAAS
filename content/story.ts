import type { Tone } from "@/types/ui";

export type Person = "giver" | "contractor" | "karigar" | "mahacharya";
/** The people in the story, in the order a message passes along, and where each of them is. */
export const line: { id: Person; name: string; at: string; tone: Tone; face: string }[] = [
  { id: "giver", name: "Order giver", at: "Office", tone: "green", face: "/story/face-giver.webp" },
  { id: "contractor", name: "Contractor", at: "Site cabin", tone: "sun", face: "/story/face-contractor.webp" },
  { id: "karigar", name: "Karigar", at: "Meeting room", tone: "lilac", face: "/story/face-karigar.webp" },
  { id: "mahacharya", name: "MahAcharya", at: "On the phone", tone: "leaf", face: "/story/face-mahacharya.webp" },
];

/**
 * One job with nobody in the same place, told by scrolling (features/home/story). In each moment `from` says something to `to`.
 * The film, in its own seconds: `path` is [moment, second]; each phase plays `from` its first word and waits at `rest`;
 * `speed` is [second, speed] from there on: talking at 1, the way to the next person faster. The Hindi voices are in the film.
 * `place` is where the picture is. Without the film, the view moves sideways when it changes.
 * `focus` is the part of a widescreen picture to keep when the screen is narrower, 0 to 100 from the left.
 * `tags` name the people in the picture: [who, x, y], the point just above the head, 0 to 1 of the picture.
 * `card` is what somebody in another place says or hears. `beside` puts the picture next to the words, not under them.
 */
export const story: {
  title: string;
  room: string;
  done: number;
  saved: string[];
  sound: { on: string; off: string };
  next: string;
  film: { wide: string; phone: string; path: [number, number][]; from: number[]; rest: number[]; speed: [number, number][] };
  moments: { picture: string; place: string; focus: number; alt: string; from: Person; to: Person; say: string; note: string; tags: [Person, number, number][]; card?: [Person, string]; beside?: true; done?: true }[];
} = {
  title: "One job, from anywhere.",
  room: "Meeting room",
  done: 50,
  saved: ["Site visits", "Phone calls"],
  sound: { on: "Turn on sound", off: "Turn off sound" },
  film: {
    wide: "/story/story.mp4",
    phone: "/story/story-phone.mp4",
    path: [[0, 0.0], [0.8, 2.85], [1.02, 6.0], [1.8, 10.25], [2.02, 13.0], [2.8, 17.62], [3.04, 18.04], [3.8, 20.08], [4.06, 20.54], [4.8, 23.71], [5.04, 24.21], [5.4, 25.92], [5.82, 28.58], [6.02, 30.75], [6.7, 33.21]],
    from: [0.0, 5.92, 12.92, 18.04, 20.54, 24.21, 30.62],
    rest: [2.85, 10.25, 17.62, 20.08, 23.71, 28.58, 33.21],
    speed: [[0.0, 1], [2.85, 1.7], [6.0, 1], [10.25, 1.7], [13.0, 1], [17.62, 1.3], [18.04, 1], [20.08, 1.3], [21.21, 1], [23.71, 1.3], [26.17, 1], [28.58, 1.7], [30.75, 1.2]],
  },
  next: "Next",
  moments: [
    { picture: "office", place: "Order giver’s office", focus: 70, alt: "The order giver speaks an order into a phone at an office desk", from: "giver", to: "contractor", say: "“Refurbish the meeting room.”", note: "Assigned from the office desk.", tags: [["giver", 0.675, 0.35]] },
    { picture: "cabin", place: "Contractor’s site cabin", focus: 73, alt: "The contractor speaks the tasks into a phone in a site cabin", from: "contractor", to: "karigar", say: "“Measure the walls. Paint the walls.”", note: "The contractor says the tasks once, from the site cabin.", tags: [["contractor", 0.58, 0.155]] },
    { picture: "arrive", place: "Meeting room", focus: 62, alt: "The karigar arrives alone at the empty meeting room with a tool case, looking at a phone", from: "karigar", to: "mahacharya", say: "“How do I check the wall?”", note: "The karigar works alone, and asks the Acharya, not the contractor.", tags: [["karigar", 0.632, 0.24]] },
    { picture: "level", place: "Meeting room", focus: 62, alt: "The karigar holds a spirit level to the wall and follows guidance on a phone", from: "mahacharya", to: "karigar", say: "Guidance, right when it is needed.", note: "MahAcharya teaches in the karigar’s own language. Work does not stop.", tags: [["karigar", 0.63, 0.235]], card: ["mahacharya", "Hold the level flat. When the bubble sits in the middle, mark the wall."] },
    { picture: "measured", place: "Meeting room", focus: 62, alt: "The karigar, alone, measures the wall with a tape", from: "karigar", to: "contractor", say: "“I have finished measuring the walls.”", note: "The karigar reports by voice and goes on to the next task.", tags: [["karigar", 0.633, 0.25]], card: ["contractor", "Hears it in the site cabin, while planning the next job."] },
    { picture: "painted", place: "Meeting room", focus: 62, alt: "The karigar, alone, stands beside a wall that is half painted green", from: "karigar", to: "giver", say: "“Half of the wall is painted.”", note: "The project moves forward by itself.", tags: [["karigar", 0.758, 0.245]], done: true },
    { picture: "lounge", place: "Airport lounge", focus: 54, beside: true, alt: "The order giver smiles at a phone in an airport lounge", from: "karigar", to: "giver", say: "Project 50% complete.", note: "The order giver sees it before the flight. No follow-up call required.", tags: [["giver", 0.518, 0.2]] },
  ],
};
