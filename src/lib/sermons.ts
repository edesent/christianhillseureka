/**
 * Pastor Jerry's sermon list.
 *
 * Everything in `archive` is transcribed exactly as Pastor Jerry typed it onto
 * the old church page at christianhillscamp.weebly.com/pastor-jerrys-sermons.html
 * — his spelling, his shorthand, his notes, and his own asterisks (he marked the
 * ones he thought mattered most; "Please Dont Jump!" got nine of them).
 *
 * Every link on that page pointed at easywebvideo.com, which has since closed,
 * so the recordings themselves are gone. One survives on YouTube — `youtube`
 * below. If more turn up, add a `url` to the entry and the title becomes a link.
 *
 * TO POST THIS WEEK'S SERMON: add one entry to the top of `recent` below.
 * That is the only edit the home page and /sermons need.
 */

export type Sermon = {
  /** The title as preached. */
  t: string;
  /** Date as it was written on the old page, e.g. "2-24-13". */
  d?: string;
  /** How many asterisks Pastor Jerry gave it. */
  s?: number;
  /** His own note beside the entry. */
  n?: string;
  /** A working link to the recording, if there is one. */
  url?: string;
};

/**
 * New sermons go here, newest first. `date` is YYYY-MM-DD.
 * Leave the array empty and the site says the next message is posted after Sunday.
 */
export const recent: { date: string; title: string; text?: string; summary?: string; url?: string }[] = [
  {
    date: "2026-11-08",
    title: "This week's message",
    summary: "Recorded live and posted to Facebook, like every Sunday has been for the last four years.",
    url: "https://www.facebook.com/share/19shHv53UL/",
  },
];

export const archive: { year: number; note?: string; items: Sermon[] }[] = [
  {
    year: 2014,
    items: [
      { t: "New Year Resolutions", d: "1-5-14" },
      { t: "Joined Together", d: "2-2-14", s: 3 },
      { t: "Why Cant We Commit?", d: "2-16-14", s: 3 },
      { t: "What steals your JOY?", d: "2-23-14", s: 4 },
      { t: "What would you Fight for?", d: "3-9-14", s: 3 },
      { t: "Lies We Believe", d: "3-16-14", s: 2 },
      { t: "Hopelessly confused — Eph 4:17", d: "3-30-14", s: 1 },
      { t: "Regrets", d: "4-3-14", s: 1 },
      { t: "Heaven", d: "5-4-14", s: 2 },
      { t: "Suffering", d: "5-18-14", s: 3 },
      { t: "HERO", d: "5-25-14", s: 3 },
      { t: "Christ Return #1", d: "6-1-14", s: 2 },
      { t: "Christ Return #2", d: "6-8-14", s: 1 },
      { t: "Christ Return #3", d: "6-22-14" },
      { t: "There will be scoffers!", d: "7-13-14" },
      { t: "God Loves Bad People", d: "7-20-14" },
      { t: "The Least Of These — Matt 25:31", d: "7-27-14" },
      { t: "Do you Want a Best Friend? — 1 Sam 18", d: "8-3-14" },
    ],
  },
  {
    year: 2013,
    items: [
      { t: "Ministry Of Giving #1 — 2 Cor 8", d: "1-13-13" },
      { t: "Ministry Of Giving #2", d: "1-20-13" },
      { t: "Ministry Of Giving #3", d: "1-27-13" },
      { t: "Ministry Of Giving #4 — 2 Cor 8", d: "2-3-13" },
      { t: "Where are your Accusers? — John 8:1-11", d: "2-10-13", s: 4 },
      { t: "Temptation — Matt 4", d: "2-17-13" },
      { t: "Please Dont Jump! — Matt 4:8", d: "2-24-13", s: 9 },
      { t: "Life On A Rock", d: "3-10-13" },
      { t: "He began to CRY", d: "3-24-13", s: 2 },
      { t: "They All Fall Down / cardboard test.", d: "3-31-13", s: 3 },
      { t: "Testimony of healing & New vision", d: "4-14-13" },
      { t: "Healing Low Self-Esteem #1", d: "4-21-13", s: 4 },
      { t: "Healing Low Self-Esteem #2", d: "4-28-13" },
      { t: "Healing Low self-esteem #3", d: "5-5-13", s: 2 },
      { t: "Healing Low self-esteem #4", d: "5-12-13" },
      { t: "Healing Low self worth #5", d: "5-19-13" },
      { t: "Healing Low self worth #6 — Confidence", d: "6-9-13", s: 2 },
      { t: "Fathers Day", d: "6-16-13", s: 4 },
      { t: "Come to Breaking the Cycle Class & Joseph #1", d: "6-23-13" },
      { t: "Joseph #2 — Gen 37", d: "6-30-13", s: 1 },
      { t: "Joseph #3 — Dreamers", d: "7-7-13", s: 1 },
      { t: "Joseph #4 — Sexual Sin", d: "7-14-13", s: 3 },
      { t: "Joseph #5 — Integrity", d: "7-21-13", s: 1 },
      { t: "Joseph #6 — Dream Life or Death", d: "7-28-13" },
      { t: "Joseph #7 — He made it! Heaven!", d: "8-11-13" },
      { t: "Joseph #8 — God made me forget..", d: "8-17-13" },
      { t: "Joseph #9 — Its all About Forgiveness", d: "8-25-13", s: 3 },
      { t: "How to witness at church!", d: "9-8-13", s: 2 },
      { t: "Back To church > Good Samaritan", d: "9-15-13", s: 2 },
      { t: "For The Lonely!", d: "9-22-13", s: 3 },
      { t: "Beautiful are the Feet!", d: "9-29-13", s: 2 },
      { t: "In The Name Of Jesus Christ Of Nazareth Get Up!", d: "10-6-13", s: 4 },
      { t: "What is Genuine Humility?", d: "11-17-13", s: 2 },
      { t: "Fearless Conversation!", d: "11-24-13", s: 1 },
      { t: "Divine Anticipation", d: "12-8-13" },
      { t: "Who was Mary?", d: "12-15-13", s: 3 },
      { t: "Why Was Jesus Born?", d: "12-29-13" },
    ],
  },
  {
    year: 2012,
    items: [
      { t: "Best Friends" },
      { t: "Eternal Dynasty: Leaving A Legacy?", d: "1-8-12" },
      { t: "The Church Body — Eph 4", d: "1-22-12", n: "tech problems only have part of ser.. Sorry" },
      { t: "Church Body #2 — Using your Gift", d: "1-29-12" },
      { t: "Church Body #3 — Baby Dedication — Eph 4", d: "2-5-12" },
      { t: "Is Love A Gift? — 1 Cor 13", d: "2-12-12" },
      { t: "Transferring Blame — 1 Cor 13", d: "2-19-12" },
      { t: "Gods Discipline or satans attack?", d: "2-26-12" },
      { t: "Gods Discipline Through Love — 1 Cor 13", d: "3-4-12" },
      { t: "Easter 2012" },
      { t: "Is Jesus coming back? #1", d: "4-15-12" },
      { t: "Signs Of The Times, Rapture #2 — I Thes 4", d: "4-22-12" },
      { t: "Return Of Christ #3 — Matt 24:30, Luke 21:5", d: "4-29-12" },
      { t: "Return Of Christ #4 — Phil 3, Do not fear!", d: "5-6-12" },
      { t: "Return Of Christ #5 — Real Courage", d: "6-3-12" },
      { t: "Return Of Christ #6 — Reaching The Lost", d: "6-10-12" },
      { t: "Fathers Day 2012 — Courage Of A Father", d: "6-17-12", s: 9, n: "This is Special" },
      { t: "Blessings Of Giving — Malachi 3:6-12", d: "6-24-12" },
      { t: "The Blessing of Peace Of Mind — Malachi 3:6-12", d: "7-1-12" },
      { t: "Facing Our Mortality #1 — Phil 4:4-12", d: "7-29-12" },
      { t: "Facing Our Mortality #2", d: "8-5-12" },
      { t: "Have You Laughed At God? — Gen 17-18", d: "9-4-12" },
      { t: "Peter and the Angel — Acts 12", d: "9-23-12" },
      { t: "Somebodys Knocking", d: "9-30-12" },
      { t: "Angels #2", d: "10-21-12" },
      { t: "Angels #3 — Gen 17, Have You Laughed at God?", d: "10-28-12" },
      { t: "What Have You Traded For Your Blessing?", d: "11-25-12", s: 3 },
      { t: "Mary Said “Yes Lord”!", d: "12-16-12" },
    ],
  },
  {
    year: 2011,
    note: "The long walk through Romans.",
    items: [
      { t: "Romans 7 #5 — No Regrets" },
      { t: "Rom 8 #1 — Your Gift For Jesus this Christmas" },
      { t: "Rom 8 #2 — Life after Death" },
      { t: "Romans 8 #5 — Holy Spirit speaks deep in our Hearts" },
      { t: "Romans 8 #8 — Back From Hell", d: "2-20-11" },
      { t: "Romans 8 #9 — Where are You going?" },
      { t: "Romans 8 #9 — Depression", d: "3-6-11" },
      { t: "Romans 8 #11 — A Fathers Love", d: "3-20-11" },
      { t: "Romans 8 #12 — Called According to His Purpose" },
      { t: "Romans 8 #13 — Peter, Do You Love Me?", d: "4-3-11" },
      { t: "Romans 8 #14 — God Chose You" },
      { t: "Romans 8:31 — We Have The Biggest Daddy On The Block", d: "4-17-11" },
      { t: "Rom 8:33 — Who dares accuse us whom God has chosen for his own?", n: "Please view to the end!" },
      { t: "Romans 8:34-39 — Wheres The Joy?" },
      { t: "Romans 8:38-39 — Nothing Can separate us from His Love!" },
      { t: "Romans 9 #1 — Joy From Surrender", d: "6-5-11" },
      { t: "Romans 9 #2 — Prayer, 30min 30days", d: "6-12-11" },
      { t: "Romans 9 #3 — Real Testimony of Healing", d: "6-26-11" },
      { t: "Romans 9 #5 — USA mission field" },
      { t: "Romans 9 #6 — Why dont we ask?" },
      { t: "Romans 9 #7 — Gods House Our Home" },
      { t: "Abbeys Testimony" },
      { t: "Reaching Through The Fear To The Unchurched" },
      { t: "2 Cor 6:10 — Our Hearts Ache But We Always Have Joy!", d: "8-14-11" },
      { t: "Romans 10 — Can you lead someone to Christ?", d: "8-21-11" },
      { t: "Romans 10:8-12 — Jesus I dont Trust You!", d: "8-28-11" },
      {
        t: "Romans 10:8 — 8 Reasons we dont share our faith!",
        d: "9-4-11",
        n: "This is a short clip on youtube",
        url: "https://www.youtube.com/watch?v=0muYeJ0Id2w",
      },
      { t: "Romans 10 — Listen to them", d: "9-11-11" },
      { t: "Luke 7 — Compassion" },
      { t: "Romans 9 #8 — Lord have mercy on me!" },
      { t: "Romans 9 #9 — Mercy & Forgiveness", d: "10-23-11" },
      { t: "What Will You Leave Behind?", d: "10-30-11", n: "15min" },
      { t: "Ex 32 — Did Moses Change Gods Mind?", d: "11-6-11", n: "Earthquake" },
      { t: "Rom 9 — Was Judas forgiven?", d: "11-13-11" },
      { t: "Romans 9:30-33 — The Law", d: "11-20-11" },
      { t: "Romans 9:30-33 — Are We Saved by Obeying The Law?", d: "12-4-11" },
      { t: "Romans 9 #15 — “Do not commit adultery”" },
      { t: "Romans 9 #16 — Christ or Covet", d: "12-18-11" },
      { t: "Christmas 2011 — Humility", d: "12-25-11", s: 1 },
    ],
  },
  {
    year: 2010,
    items: [
      { t: "Romans 6 #4 — Lion In A Pit", d: "10-3-10" },
      { t: "Romans 6 #5 — David’s Dance", d: "10-17-10" },
      { t: "Romans 7 #1 — Marriage Vows to Jesus", d: "10-31-10" },
      { t: "Romans 7 #2 — The Man Who Ran", d: "11-7-10" },
      { t: "Romans 7 #3 — David And The Law", d: "11-14-10" },
    ],
  },
];

export const archiveCount = archive.reduce((n, y) => n + y.items.length, 0);

/** The handful he starred highest — used on the home page. */
export const starred: Sermon[] = archive
  .flatMap((y) => y.items)
  .filter((s) => (s.s ?? 0) >= 3)
  .sort((a, b) => (b.s ?? 0) - (a.s ?? 0))
  .slice(0, 6);
