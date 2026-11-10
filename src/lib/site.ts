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
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://christianhillseureka.elijahdesent.com";

/**
 * Preview hosts stay out of search. Once NEXT_PUBLIC_SITE_URL is set to the
 * church's real domain this turns off by itself.
 */
export const isDemo = /(\.dfd\.llc|\.vercel\.app|\.elijahdesent\.com)$/.test(new URL(siteUrl).hostname);

/** The church's own time zone. Every "today" and "next service" is worked out here. */
export const TZ = "America/Chicago";

export const church = {
  name: "Christian Hills Church",
  short: "Christian Hills",
  street: "M50 Road",
  streetNumber: "1264",
  city: "Eureka",
  stateCode: "KS",
  state: "Kansas",
  zip: "67045",
  /** Their own mission statement, word for word from their old site. */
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
  directions: "1¾ miles south of US Highway 54 on M50 Road",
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
    endsOn: "2026-11-29",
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
  provider: "",
  url: "",
  label: "Give online",
};

/** Keep labels short: long uppercase labels wrap and break the header on phones. */
export const nav: { href: string; label: string; short: string }[] = [
  { href: "/sermons", label: "Sermons", short: "Sermons" },
  { href: "/visit", label: "Plan a visit", short: "Visit" },
  { href: "/about", label: "Our story", short: "Story" },
  { href: "/give", label: "Give", short: "Give" },
  { href: "/contact", label: "Contact", short: "Contact" },
];
