/**
 * Everything a pastor or volunteer is likely to change lives in this file:
 * service times, special events, giving, address and links.
 *
 * Sources, fact by fact:
 *  - Name, pastor, what they want on the site: the Small Church Grant request
 *    form filled in by Pastor Jerry Burns, 10 November 2026.
 *  - Address, phones, mission statement, the story, the camp, 501(c)(3) giving
 *    by mail: their own site, christianhillscamp.weebly.com (home + contact).
 *  - "over 35 years ... in ministry" and the church meeting at the camp:
 *    the Christian Hills Camp Facebook post of 11 October 2026.
 *  - Service time (10:30) and the camp's size (74 acres) confirmed directly by
 *    Pastor Jerry Burns, 10 November 2026.
 *  - Name "Christian Hills Church & Camp", the tagline, the Spiritual Hospital
 *    mission, the story, the ministries and the class list: Raylene Burns'
 *    content document and email, 19 November 2026.
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.christianhillschurch.org";

/**
 * Preview hosts stay out of search. Once NEXT_PUBLIC_SITE_URL is set to the
 * church's real domain this turns off by itself.
 */
export const isDemo = /(\.dfd\.llc|\.vercel\.app|\.elijahdesent\.com)$/.test(new URL(siteUrl).hostname);

/** The church's own time zone. Every "today" and "next service" is worked out here. */
export const TZ = "America/Chicago";

export const church = {
  name: "Christian Hills Church & Camp",
  short: "Christian Hills",
  /** Their tagline, as Raylene wrote it. (The banner in the Lodge says "Trail Home"; she wrote "Road Home" for the site.) */
  tagline: "Your Family’s Road Home!",
  street: "M50 Road",
  streetNumber: "1264",
  city: "Eureka",
  stateCode: "KS",
  state: "Kansas",
  zip: "67045",
  /** The mission, in Raylene's words (content document, November 2026). */
  mission: [
    "We are not a museum for saints.",
    "We are a Spiritual Hospital for sinners, where Jesus Christ is the Great Physician.",
  ],
  /** The mission statement from their old Weebly site, kept for the story page. */
  welcome:
    "To share the love of God to the lost and broken-hearted, renewing and restoring lost and broken relationships with the LORD and families.",
  /** 3165191480 — the number the church publishes itself. Never type digits into a page. */
  phoneB64: "MzE2NTE5MTQ4MA==",
  mapsUrl: "https://www.google.com/maps?q=1264+M50+Road,+Eureka,+KS+67045",
  facebook: "https://www.facebook.com/p/Christian-Hills-Camp-100065083050612/",
  youtube: "",
};

export const pastor = {
  name: "Jerry Burns",
  title: "Pastor",
  styled: "Pastor Jerry Burns",
};

/** Where the church gathers — the lodge at Christian Hills Camp. */
export const campus = {
  name: "the Lodge at Christian Hills Camp",
  /** Raylene, Nov 2026: "Not quite a mile west of Eureka, M50 Rd is a blacktop road that goes South off 54." */
  directions: "Not quite a mile west of Eureka, turn south off US Highway 54 onto M50 Road, a blacktop road. The camp is 1¾ miles down",
  acres: 74,
};

/**
 * The regular week. `nth` limits a service to certain weeks of the month
 * (e.g. worship on the first and third Sundays only).
 */
export type Service = {
  id: string;
  name: string;
  /** 0 = Sunday … 6 = Saturday */
  dow: number;
  time24: string;
  nth?: number[];
  rule: string;
  note: string;
};

export const services: Service[] = [
  {
    id: "sunday",
    name: "Sunday worship",
    dow: 0,
    time24: "10:30",
    rule: "Every Sunday",
    note: "Worship, teaching and the week’s message, in the Lodge.",
  },
];

/**
 * Special events. Give each one a start date and an `endsOn` date; it drops
 * off the site by itself the day after it ends (the layout re-renders hourly).
 * Dates are YYYY-MM-DD.
 */
export type SpecialEvent = {
  id: string;
  title: string;
  start: string;
  endsOn: string;
  /** Shown instead of a time. Leave out when `time24` is set. */
  when?: string;
  time24?: string;
  summary: string;
  href?: string;
};

export const events: SpecialEvent[] = [
  {
    id: "thanksgiving",
    title: "Thanksgiving Meal",
    // The church told us "Thanksgiving meal" is coming up but not the date.
    // Set `start`, `endsOn` and `when` properly once they say.
    start: "2026-11-22",
    // Their Thanksgiving service was Sunday 22 Nov (Raylene, 23 Nov), so it is over.
    endsOn: "2026-11-22",
    when: "Date to be announced — call the church",
    summary: "Everybody eats. Bring a dish if you can, come anyway if you can’t.",
    href: "/thanksgiving",
  },
];

/**
 * Online giving. Put their real Cash App / Givelify / Tithe.ly / PayPal link
 * in `url` and the Give page shows a button. Leave `url` empty and the page
 * says how to give in person and offers to help set one up.
 */
export const giving = {
  provider: "Tithe.ly",
  formId: "06d8cda5-0fdf-478a-a102-0244af07eab0",
  url: "https://give.tithe.ly/?formId=06d8cda5-0fdf-478a-a102-0244af07eab0",
  label: "Give online",
};

/**
 * Raylene asked for Who / What / Where tabs. `label` shows in the phone menu and
 * footer; `short` in the desktop bar (keep it short or the bar wraps).
 * `children` open in a small dropdown on desktop and are listed under the
 * parent in the phone menu and footer.
 */
export type NavItem = { href: string; label: string; short: string; children?: { href: string; label: string }[] };
export const nav: NavItem[] = [
  {
    href: "/about",
    label: "Who we are",
    short: "Who we are",
    children: [
      { href: "/about", label: "About us" },
      { href: "/family", label: "Meet our family" },
    ],
  },
  { href: "/beliefs", label: "What we believe", short: "What we believe" },
  { href: "/visit", label: "Where to find us", short: "Where to find us" },
  { href: "/ministries", label: "Ministries & classes", short: "Ministries" },
  { href: "/counseling", label: "Counseling", short: "Counseling" },
  { href: "/gallery", label: "Gallery", short: "Gallery" },
  { href: "/sermons", label: "Sermons", short: "Sermons" },
  { href: "/forms", label: "Forms", short: "Forms" },
  { href: "/give", label: "Give", short: "Give" },
];

/**
 * Classes Christian Hills offers from time to time. People tick the ones they
 * are interested in on /forms#classes and Pastor Jerry and Raylene get in touch
 * when one is starting. Add, remove or reword freely; `length` is shown as is.
 */
export const classes: { id: string; name: string; length: string; about?: string }[] = [
  { id: "breaking-the-cycle", name: "Breaking the Cycle of Hurtful Family Experiences", length: "12 weeks" },
  { id: "connected-in-christ", name: "Connected in Christ", length: "6 weeks", about: "Marriage" },
  { id: "membership", name: "CHC Membership Class", length: "2–3 hours" },
  { id: "fundamentals", name: "Fundamentals of Faith", length: "13 weeks" },
  { id: "relational-evangelism", name: "Relational Evangelism", length: "4 weeks" },
  { id: "fantastic-families", name: "Fantastic Families", length: "6 weeks", about: "Parenting" },
];

/** The nonprofit behind the counseling and Connected in Christ (per Raylene's document). */
export const nonprofit = "Family Restoration Center, Inc.";
