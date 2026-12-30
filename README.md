# OmniDEL.ai — customer website

The website customers use to see what OmniDEL offers, compare plans and buy.
It is for customers. The investor story stays on omnidel.ai.

**Pages**

| Route | What it is |
|---|---|
| `/` | Home: the three people and their screens, "One job, from anywhere." told by scrolling, scoring, the Acharya mentor, what customers can do |
| `/products` | OmniPulse with its real screens, OmniStudio, then the modules that are coming |
| `/how-it-works` | The agent demo in three languages, the five steps to a working crew, before and after |
| `/acharya` | Acharya Ji introduces himself (talking video), two recorded conversations, what an Acharya can do, the roster |
| `/pricing` | Choose modules on one side, one price and one button on the other; then questions that open on hover |
| `/register` | Sign-up, one question on a screen: number and code, modules, business, address, the free 14 days with two boxes to tick, the new address. |
| `/login`, `/checkout` | Redirect to `/register`. |

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Node 20 or newer. Every page is static except pricing, which reads the prices from the platform.

## How the code is organised

| Folder | What belongs there |
|---|---|
| `app/` | Pages, layouts and API routes. A page only puts features in order. `(site)` pages have the full frame; `(signup)` pages have the header only. |
| `components/ui/` | The shared parts: `Button`, `Panel`, `Section`, `Title`, `Tabs`, `Pill`, `TextField`, `SelectField`, `ErrorText`, `Loading` and more. Import them from `@/components/ui`. **Look here before making a new one.** |
| `components/layout/` | `SiteShell`, the frame around every page, with `Header` and `Footer`. |
| `components/motion/` | All scroll and cursor motion, in one frame loop. A section opts in with a data attribute; the list is in `MotionRoot.tsx`, and each kind of motion is one object in `effects.ts`. |
| `features/` | One folder for each part of the site: `home`, `products`, `how-it-works`, `acharya`, `pricing`, `register`. |
| `content/` | All text, prices and lists, one file for each feature. Labels of the sign-up form are in the form itself. |
| `config/` | `routes.ts` (pages, links, API addresses), `site.ts`, `screens.ts` (screen widths), `env.ts` (the only place that reads environment variables). |
| `lib/` | Rules without any screen: `pricing.ts` (the one place a price is worked out), `order.ts` (the basket in the address), `validation.ts`, `format.ts`, `api-client.ts`. |
| `lib/server/` | Server only: `omnidel.ts` (the door to the platform API), `http.ts` (answers), `ticket.ts` (the sign-up cookie). |
| `hooks/`, `types/` | Hooks and types that more than one feature can use. |
| `styles/` | `tokens.css` is the design system: colours, type, space, corners, shadows, speeds. `ui.css` has the shared parts, then one file for each feature. No colours outside `tokens.css`. |

**A feature** keeps its layers apart. `features/register` is the example: `screens/` shows things, `useRegistration.ts` holds the state, `rules.ts` checks what people type, `service.ts` calls the API, `types.ts` has the data.

## How a call to the backend goes

`screens/…` → `useRegistration` → `service.ts` → `lib/api-client.ts` → `app/api/…/route.ts` → `lib/server/omnidel.ts` → platform API

- The browser never calls the platform itself, and never sees the app secret or the ticket.
- Every answer is `{ item }` or `{ error: { code, message } }`. A failed call throws an `ApiError`; its message can be shown as it is.
- For a new call: add the addresses to `config/routes.ts`, a small route in `app/api/`, and one line in the feature's `service.ts`.
- Sign-in is not built. When it is, the visitor's token goes into `headers()` in `lib/server/omnidel.ts`, and its cookie is handled like `ticket.ts`.
- Set `OMNIDEL_API_URL` and `OMNIDEL_WEBSITE_APP_SECRET`; see `.env.example`.

## Plans and prices

**The platform decides what is for sale and what it costs** (`GET /v1/contractor/catalog`). The website only adds the words, in `content/modules.ts`.

- Pricing (`lib/server/catalog.ts`) keeps the answer for five minutes. If the platform is down it shows the last prices; with none kept it says so.
- Sign-up asks for the plans each time.
- A module with `soon: true` is shown as "Coming soon" on Products and is never for sale. When the platform starts to sell one, it appears on Pricing by itself; then set `soon` to `false`.
- **One question on a screen.** The questions, their order and words are `QUESTIONS` in `content/register.ts`; `features/register/screens/` draws them, `useRegistration.ts` decides which comes next, and `useStage.ts` makes the phone's Back gesture go one question back. Answers stay in the browser tab, so a reload keeps them. Somebody who comes from Pricing is not asked for modules again. A field turns green with a tick when the answer is right (`AnswerField`). What the business calls things is asked in the app after the first login, not here. On wide screens `Preview.tsx` shows their OmniDEL taking shape.
- **Nothing is paid at sign-up:** it is free for 14 days, once for each mobile number. Whoever had the free days signs up all the same and buys the seats after signing in, in the OmniDel app.
- When the platform cannot create new instances (`open: false`), the deployed site shows "Sign-up opens soon". On a computer in development it shows a note and lets you walk through the steps.
- If somebody is signed up but the instance fails, sign-up shows "Our team is finishing your OmniDEL" and never signs them up again.
- An old link to a module that is not for sale opens sign-up with OmniPulse and says so.

## Phones and tablets

Three layouts: a phone (760px and below), a tablet (900px and below) and a computer. The phone and tablet rules are at the end of each file in `styles/`, so a change there never touches the computer layout.

- **Menu** (`components/layout/Menu.tsx`): a button in the header of phones opens a sheet with the pages and the two main buttons.
- **`od-rail`**: a class that turns a group of cards into a row to swipe on phones. On wider screens it does nothing.
- **Pictures**: `<Picture small={640} …>` also needs a `name-small.webp` next to `name.webp`; phones load the small one. Pictures load when they come near; use `first` for the first screen.
- **Motion**: the frame loop rests two seconds after the last scroll or touch. Cursor effects do nothing on touch screens; the sound wave and the before/after slider follow a finger.
- **The story film** is fetched on phones only after the first scroll. On a phone held sideways, or with less motion, the story is a list of pictures with their words.
- Tap targets are at least 44px on phones and tablets.

## Colours of tags

A status shows its meaning by colour (`StatusPill`): green is done, yellow is going on, lilac is planned, peach needs somebody. A group of tags without a status (languages, kinds of work) takes our panel colours in turn: put `od-tints` on the group and use `var(--tint)` in the tag.

## The story on the home page

"One job, from anywhere." has seven moments in four places. One scroll plays one phase of a film (`story.mp4`, and `story-phone.mp4`, cut to follow the people on narrow screens). In `features/home/story/`, `phases.ts` holds the page while the story plays, `stage.ts` moves the scenes and words, and `Story.tsx` is the markup. Texts, times and pictures are in `content/story.ts`.

The pictures were made with an image model, so the people in them are not real (MahAcharya Ji's photo is). The film was made in Google Flow and carries its star mark. The Hindi voices (ElevenLabs) are in the film itself; "Turn on sound" lets them be heard. The originals are in `../flow-clips/`.

## Pictures

- `public/screens/`: real OmniDEL app screens captured from `Omnidel-ai/Omnidel_Frontend` with its demo data.
- No page uses `public/tour/`, `public/hero/`, `public/scenes/`, or `room-*.webp` and `clip-*.mp4` in `public/story/`. They are from earlier designs.
- `scripts/hero-footage/`: the scripts that made the earlier tour clips; see its README.

## Before launch (TODO)

1. **Prices** are set on the platform (`core.plan`, `core.mst_addon`). The team still has to confirm them.
2. **Terms and privacy policy**: sign-up asks people to accept them, and the footer links them, but the pages in `LINKS` (`config/routes.ts`) answer "not found" (29 December 2026).
4. **MahAcharya Ji**: his answers on the home page are written in `content/home.ts`, not live.
5. **Book a demo** opens an email. It needs a real target.
