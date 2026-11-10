import Link from "next/link";
import SermonBoard from "@/components/SermonBoard";
import Phone from "@/components/Phone";
import { SunriseMark } from "@/components/Logo";
import { archiveCount, starred } from "@/lib/sermons";
import { fmtTime, relativeDay, upcoming } from "@/lib/schedule";
import { campus, church, pastor, services } from "@/lib/site";

export default function Home() {
  const sunday = services[0];
  const soon = upcoming(3).filter((e) => e.kind === "event");

  return (
    <>
      {/* ---------------------------------------------------------------- hero
          Split: the words on ink, the photo uncropped beside them. Pastor Jerry
          stands right of centre in that frame, so cropping him into a banner
          would cut him in half. */}
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[1fr_1.05fr] lg:items-stretch">
          <div className="flex flex-col justify-center px-5 py-14 sm:px-10 sm:py-20 lg:py-24">
            <p className="eyebrow text-gold">
              {church.city}, {church.state} · Sundays
            </p>
            <h1 className="display mt-5 text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
              The sermon, back on the air.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-paper/80">
              {pastor.styled} has been preaching and teaching God’s Word for more than thirty-five years. From this
              Sunday the week’s message goes up on this page — and the{" "}
              <span className="time">{archiveCount}</span> he preached before are back too.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/sermons" className="btn btn-gold">
                The sermons
              </Link>
              <Link href="/visit" className="btn btn-outline text-paper">
                Plan a visit
              </Link>
            </div>

            <dl className="rule-gold mt-11 grid gap-x-8 gap-y-5 border-gold/50 pt-7 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-gold/90">Sunday worship</dt>
                <dd className="time mt-1 text-2xl">{fmtTime(sunday.time24)}</dd>
              </div>
              <div>
                <dt className="eyebrow text-gold/90">Where</dt>
                <dd className="mt-1 text-paper/85">
                  {campus.name}
                  <br />
                  <span className="time">{church.streetNumber}</span> {church.street}, {church.city}
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative min-h-[26rem] sm:min-h-[32rem] lg:min-h-[34rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/pastor-jerry-preaching.jpg"
              alt="Pastor Jerry Burns preaching in the Lodge, 1 Corinthians 13 up on the screen behind him, the congregation listening at round tables and a yellow dog asleep on the floor"
              className="h-full w-full object-cover object-[68%_30%] lg:object-[62%_center]"
            />
            {/* only on the split layout: softens the seam where the photo meets the copy */}
            <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-ink to-transparent lg:block" />
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- this week's message */}
      <SermonBoard />

      {/* ----------------------------------------------------- what's coming up */}
      {soon.length ? (
        <section className="bg-gold text-ink">
          <div className="mx-auto max-w-6xl px-5 py-12">
            {soon.map((e) => (
              <div key={e.title} className="flex flex-wrap items-end justify-between gap-6" data-reveal>
                <div>
                  <p className="eyebrow">Coming up at Christian Hills</p>
                  <h2 className="display mt-3 text-4xl sm:text-5xl">{e.title}</h2>
                  <p className="time mt-2 text-lg">{e.when ?? relativeDay(e.date)}</p>
                  <p className="mt-3 max-w-xl text-ink/80">{e.note}</p>
                </div>
                {e.href ? (
                  <Link href={e.href} className="btn btn-ink">
                    What to bring
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------- the ones he starred */}
      <section className="bg-paper2">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow text-ember">From the archive</p>
            <h2 className="display mt-4 text-3xl sm:text-5xl">The ones Pastor Jerry starred himself.</h2>
            <p className="mt-5 text-lg text-muted">
              He typed every sermon title onto the old church page by hand and put asterisks next to the ones he thought
              mattered most. One of them got nine.
            </p>
          </div>

          <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2" data-reveal>
            {starred.map((s) => (
              <li key={s.t + (s.d ?? "")} className="border-t border-ink/15 pt-4">
                <p className="display-md text-xl">{s.t}</p>
                <p className="mt-1 flex items-center gap-3">
                  {s.d ? <span className="time text-sm text-muted">{s.d}</span> : null}
                  <span className="stars" aria-label={`${s.s} stars from Pastor Jerry`}>
                    {"★".repeat(s.s ?? 0)}
                  </span>
                </p>
              </li>
            ))}
          </ul>

          <Link href="/sermons" className="btn btn-ink mt-10">
            All {archiveCount} sermons
          </Link>
        </div>
      </section>

      {/* --------------------------------------------------------- who we are */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-2">
          <div data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/lodge-gathered.jpg"
              alt="The church gathered in the Lodge at round tables with green, purple and blue cloths, paper lanterns and string lights strung across the ceiling"
              className="w-full object-cover"
            />
          </div>
          <div data-reveal>
            <SunriseMark className="h-10 w-24 text-gold" />
            <h2 className="display mt-5 text-3xl sm:text-4xl">A small church on seventy-four acres.</h2>
            <blockquote className="display-md mt-6 border-l-2 border-ember pl-5 text-xl leading-snug">
              “{church.welcome}”
            </blockquote>
            <p className="mt-6 text-lg text-muted">
              {pastor.styled} and his wife Raylene bought the camp in the Flint Hills and moved their ministry out here.
              They meet every week to worship, teach and learn, in the Lodge — round tables, coffee, and whoever walks
              in. Some Sundays fifteen, some Sundays fifty.
            </p>
            <Link href="/about" className="btn btn-outline mt-8 text-ink">
              Their story
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- visit / give */}
      <section className="bg-pine text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-3">
          <div data-reveal>
            <h2 className="display text-3xl">Come out on Sunday</h2>
            <p className="mt-4 text-paper/80">
              {campus.directions}. Gravel the last stretch, plenty of parking, no dress code. The Lodge is the long
              building with the porch.
            </p>
            <Link href="/visit" className="btn btn-gold mt-6">
              Directions and times
            </Link>
          </div>
          <div data-reveal>
            <h2 className="display text-3xl">Giving</h2>
            <p className="mt-4 text-paper/80">
              Christian Hills runs on gifts. There is no online giving set up yet — here is how to give today, and how
              we can help set one up.
            </p>
            <Link href="/give" className="btn btn-outline mt-6 text-paper">
              How to give
            </Link>
          </div>
          <div data-reveal>
            <h2 className="display text-3xl">Need prayer?</h2>
            <p className="mt-4 text-paper/80">
              Send it and it gets prayed over. Raylene is a therapist and the Burns have counselled families here for
              years — ask and they will make time.
            </p>
            <Link href="/contact" className="btn btn-outline mt-6 text-paper">
              Ask for prayer
            </Link>
            <p className="mt-6 text-sm text-paper/60">
              Or call: <Phone className="time underline decoration-gold underline-offset-4" fallback="the church office" />
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
