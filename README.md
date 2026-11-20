# Christian Hills Church — Eureka, Kansas

Website concept for **Christian Hills Church**, the congregation that meets in the
Lodge at Christian Hills Camp, 1264 M50 Road, Eureka, KS 67045. **Pastor Jerry
Burns** (Jeremiah Burns) and his wife Raylene.

Requested through the Small Church Grant, November 2026. In his words, what he
wanted on it was a **“weekly sermon”**, with a **Thanksgiving meal** coming up and
**“nothing online yet”** for giving.

Live: https://www.christianhillschurch.org (registered 2026-11-19, Amazon Registrar on the `greengreen` AWS profile, Vercel DNS). The old demo address and vercel.app 308 to www.

## Read this before editing (for people and AI assistants)

- **Next.js 16.2 (App Router) + React 19 + Tailwind CSS v4.** This is NOT Next 13/14:
  - Page `params` and `searchParams` are **Promises**. Write `({ params }: { params: Promise<{ slug: string }> })` and `await` it.
  - Never name a component prop `ref`; it is reserved in React 19.
  - Tailwind v4 has no `tailwind.config.js`. Colours and fonts live in `src/app/globals.css` under `:root` and `@theme inline`. Custom classes go inside `@layer components`.
- **Type curly quotes and apostrophes as the characters themselves (’ “ ”), not as `&rsquo;` / `&ldquo;`.**
- **Deploys:** every push to `main` auto-deploys on Vercel. Run `npm run build` first. If the type-check fails, the live site does not update.
- **Commit email** must be `Elimark1611@gmail.com`, or Vercel blocks the deploy.
- **Fonts are self-hosted** in `src/fonts/` (`bash scripts/get-font.sh "<Family>" <weight>`). Don’t switch to `next/font/google`.
  Display is **Bitter** (variable, 400–900), body is **Barlow** 400/600.
- **Times are set in the sans** (`.time` class), never in a display serif.

## Where things live

| To change… | Edit |
| --- | --- |
| **Post this week’s sermon** | `recent` at the top of `src/lib/sermons.ts` — one entry, newest first |
| The old sermon archive | `archive` in `src/lib/sermons.ts` |
| Service times | `services` in `src/lib/site.ts` |
| A special event (drops off by itself after `endsOn`) | `events` in `src/lib/site.ts` |
| Online giving | `giving.url` in `src/lib/site.ts` |
| Gallery photos (new section first; empty sections hide) | `gallery` in `src/lib/gallery.ts`, files in `public/photos` |
| Directions line | `campus.directions` in `src/lib/site.ts` |
| Address, phone, Facebook | `church` in `src/lib/site.ts` |
| Pastor | `pastor` in `src/lib/site.ts` |
| Navigation (Who / What / Where tabs) | `nav` in `src/lib/site.ts` |
| Classes list (Ministries page + class sign-up form) | `classes` in `src/lib/site.ts` |
| Name, tagline, Spiritual Hospital mission | `church` in `src/lib/site.ts` |
| What we believe | `src/app/beliefs/page.tsx`. **Draft: Pastor Jerry must approve the wording** |
| The story (Jerry and Raylene’s own words) | `src/app/about/page.tsx` |
| Forms (prayer, counseling, Kids Church, membership, classes) | `src/components/Forms.tsx` + `src/app/api/form/route.ts` |
| Photos | `public/photos/`. Alt text sits beside each image where it is used |

## How it works

**The concept: the sermon, back on the air.**

- Between 2010 and 2014 Pastor Jerry typed **every sermon title by hand** onto the
  old church page (`christianhillscamp.weebly.com/pastor-jerrys-sermons.html`) — 127 of them, the count the site prints from `archiveCount` —
  with his own asterisk rating beside the ones that mattered most (*Please Dont
  Jump! Matt 4:8* got nine), and notes like *“tech problems only have part of
  ser.. Sorry”*. Every recording lived on easywebvideo.com, which closed, so the
  audio is gone and the page went quiet. Twelve years later the one thing he asked
  the grant for is a **weekly sermon**. So the site is built around it.
- **`src/components/SermonBoard.tsx`** is the board at the front of the room. It
  runs the home page’s second section and the top of `/sermons`. Put an entry in
  `recent` (in `src/lib/sermons.ts`) and it shows that sermon; leave `recent`
  empty and it shows the Sunday that is coming and says the message goes up after
  the service. **It never invents a title.** Posting a sermon is one line:
  ```ts
  export const recent = [
    { date: "2026-11-15", title: "Give Thanks Anyway", text: "Phil 4:4-12",
      summary: "One paragraph, or leave it out.", url: "https://…" },
  ];
  ```
- **`/sermons`** is the archive, transcribed exactly as he wrote it — his
  spelling, his shorthand, his notes, his asterisks rendered as stars. The one
  surviving recording (a YouTube clip from 9-4-11) is the only linked title.
- **`src/components/Logo.tsx`** is their logo redrawn as clean SVG: the same
  brush-drawn sun rising over a swept horizon, same idea, same black. The second
  line now reads CHURCH instead of CAMP & RESORT, because that is what Pastor
  Jerry called it on the form. `SunriseMark` is used on its own as a watermark.
- **Colours** come from their own material and are named in `globals.css`: the
  black ink of the logo, the cream paper and weathered wood of their Weebly
  theme, the ember and gold of the Flint Hills sunset over their pond.
- **Events expire by themselves.** Each event has `endsOn`; the pages re-render
  hourly (`revalidate = 3600` in `layout.tsx`). Keep that line. `/thanksgiving`
  calls `notFound()` once its `endsOn` has passed, and it leaves the sitemap and
  the home page strip at the same moment.
- **Forms** post to `/api/form`, which sends to the Slack/Teams webhook in
  `FORM_WEBHOOK_URL`. Until that env var is set, the form tells people to call the
  church. Spam defences: signed load-time token, honeypot, rate limit, no links in
  free text.

## Confirm with the church

1. ~~What time is Sunday worship?~~ **Confirmed 10 Nov 2026 by Pastor Jerry: 10:30 a.m.**,
   matching the placeholder already on the site.
2. **The Thanksgiving meal — what date and time?** The grant form only said
   “Thanksgiving meal”. The event in `src/lib/site.ts` currently reads
   “Date to be announced — call the church” and expires on 29 Nov 2026.
3. **1264 or 1274 M50 Road?** The form says 1274. Their own site, their Facebook
   page, the Eureka business directory and MapQuest all say **1264**, so the site
   uses 1264.
4. **Which phone number should be public?** Four different numbers are on record:
   316-519-1480 and 316-990-8892 (their own site), 620-583-2420 (their Facebook
   page), and 316-519-3284 / 316-519-5555 (the grant form). The site uses
   **316-519-1480**, the one they publish themselves, base64’d in `church.phoneB64`.
5. **Giving.** Nothing online yet, so `/give` explains giving in person and by
   mail and offers to set something up. Add a Cash App / Givelify / Tithe.ly link
   to `giving.url` and the button appears on its own.
6. **Photos of people.** Nobody is named in a caption, because nobody in the
   photos was identified by a source — except Jerry and Raylene on `/about`,
   which came from their own site. If anyone would rather not be on the site, say
   so and the photo comes down.
7. **Church vs camp name.** The site is “Christian Hills Church”; the camp is
   still “Christian Hills Camp & Resort”. Confirm that is how he wants it split.
8. **The old recordings.** Every easywebvideo.com link is dead. If copies exist on
   a disc or a hard drive, they can go straight back onto `/sermons` by adding a
   `url` to the entry.
9. ~~Are there newer recordings anywhere?~~ **Confirmed 10 Nov 2026: yes.** Pastor
   Jerry says every Sunday for the last four years has been recorded and posted
   to Facebook from Raylene Burns’ page. One link is already in `recent` in
   `src/lib/sermons.ts` — ask him for the rest and add each as its own entry (or,
   if there's a backlog, consider a small `facebookArchive` list alongside
   `archive`).

## Rules that keep the site honest

- Real church photos only. No stock photos and no AI images. Every photo here is
  from their own website or their own Facebook page; none was enlarged past its
  native size.
- No “Watch live” button — they do not stream.
- The phone number is stored base64 (`phoneB64`) and assembled in the browser by
  `src/components/Phone.tsx`. Never type the digits into a page.
- No raw email addresses on the site. Link to `/contact`.
- The sermon board shows no sermon it does not have.

## Forms

Every form posts to `/api/form`, which emails the church through Resend:
`RESEND_API_KEY` (the team-shared DFD key, linked to this project), `FORM_TO`
(comma list of who gets them) and optional `FORM_FROM` (must be `@dfd.llc`).
`FORM_WEBHOOK_URL` (Slack) also works. With neither set, forms answer 503 and
tell people to call. The counseling form deliberately collects only contact
details; never add a free-text “what’s going on” box to it.

## Going live

Set `NEXT_PUBLIC_SITE_URL` to the real domain in Vercel. That turns off the
noindex robots rule and fixes canonicals and JSON-LD in one move. **Delete the two
demo-tracking lines in `src/app/layout.tsx`** (the comment and the `demo.js`
script) when the church pays or goes live.
