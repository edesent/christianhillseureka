import type { Metadata } from "next";
import Link from "next/link";
import Phone from "@/components/Phone";
import { fmtTime } from "@/lib/schedule";
import { campus, classes, nonprofit, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ministries & classes",
  description:
    "Sunday worship, Christian Hills Camp, counseling and family restoration, Connected in Christ marriage classes and more at Christian Hills Church & Camp near Eureka, Kansas.",
};

export default function Ministries() {
  const sunday = services[0];

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <p className="eyebrow text-gold">Ministries &amp; classes</p>
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">Many ministries. One mission.</h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/80">
            Every gathering and opportunity at Christian Hills grows from the same desire: to love people, share the
            hope of Jesus Christ, and make room for restoration.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------ church */}
      <section id="church" className="scroll-mt-20 bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/worship-in-the-lodge.jpg"
            alt="A full Sunday in the Lodge: rows of people with hands raised, the words of “My chains are gone” on the screen, paper lanterns and autumn leaves hung from the ceiling"
            className="w-full object-cover"
            loading="lazy"
          />
          <div data-reveal>
            <p className="eyebrow text-ember">Sundays</p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">Christian Hills Church</h2>
            <p className="mt-5 text-lg text-muted">
              Worship, Bible teaching, prayer, and a welcoming church family. Every Sunday at{" "}
              <span className="time text-ink">{fmtTime(sunday.time24)}</span> in {campus.name}.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/visit" className="btn btn-ink">
                Plan your visit
              </Link>
              <Link href="/forms#kids" className="btn btn-outline text-ink">
                Kids Church
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- camp */}
      <section id="camp" className="scroll-mt-20 bg-pine text-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div data-reveal>
              <p className="eyebrow text-gold">The grounds</p>
              <h2 className="display mt-3 text-3xl sm:text-5xl">Christian Hills Camp</h2>
              <p className="mt-5 text-lg text-paper/80">
                A peaceful setting for camps, retreats, family reunions, weddings, and other gatherings. Since 2014
                these grounds have welcomed pastors’ retreats, marriage classes, Bible studies and Sunday worship.
              </p>
              <p className="mt-4 text-paper/80">
                To ask about a date, tell us what you’re planning and roughly how many people. We’ll get back to you
                about what’s available.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-gold">
                  Ask about booking
                </Link>
                <Phone className="btn btn-outline text-paper" fallback="Call us" />
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/camp-from-above.jpg"
              alt="Christian Hills Camp from the air: the Lodge in the middle of mown lawns, gravel drives looping out to the cabins, the swimming pool and a sand volleyball court, woods all around"
              className="w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <figure data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/chapel-wedding.jpg"
                alt="A wedding at the stone chapel: the bride and groom under the stone arch with the cross, bridesmaids in red and groomsmen in navy, guests filling the wooden benches"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="mt-2 text-sm text-paper/70">Weddings at the stone chapel.</figcaption>
            </figure>
            <figure data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/camp-pool.jpg"
                alt="The camp swimming pool on a summer day, a white slide at one end and a lifeguard chair at the other, trees behind the fence"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="mt-2 text-sm text-paper/70">The pool, for summer camps.</figcaption>
            </figure>
            <figure data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/cabin-bear-room.jpg"
                alt="A cabin bedroom with plank walls, a bearskin hung above the bed, a red plaid quilt with black bears on it and a lamp glowing on the nightstand"
                className="aspect-[4/3] w-full object-cover object-[center_30%]"
                loading="lazy"
              />
              <figcaption className="mt-2 text-sm text-paper/70">Rooms for retreats and reunions.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- counseling */}
      <section id="counseling" className="scroll-mt-20 bg-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-20 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow text-ember">By appointment</p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">Counseling &amp; Family Restoration</h2>
            <p className="mt-5 text-lg text-muted">
              Hurting people, broken marriages and families in trouble have always been at the center of this ministry.
              Raylene holds a master’s degree in Marriage and Family Counseling, and counseling is available by
              appointment.
            </p>
            <p className="mt-4 text-muted">
              The request form only asks how to reach you. Please don’t put private details on it. Raylene will call
              you, and the rest stays between you.
            </p>
            <Link href="/forms#counseling" className="btn btn-ink mt-7">
              Ask for an appointment
            </Link>
          </div>

          <div
            id="connected"
            className="scroll-mt-20 border-t-2 border-gold pt-8 lg:border-l-2 lg:border-t-0 lg:pl-12 lg:pt-0"
            data-reveal
          >
            <p className="eyebrow text-ember">Marriage</p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">Connected in Christ</h2>
            <p className="mt-5 text-lg text-muted">
              Marriage enrichment rooted in Christian faith, honest conversations, and practical relationship skills. A
              six-week class.
            </p>
            <Link href="/forms#classes" className="btn btn-outline mt-7 text-ink">
              I’m interested
            </Link>
          </div>
        </div>
        <p className="mx-auto max-w-6xl px-5 pb-12 text-sm text-muted">
          Counseling and Connected in Christ were developed under {nonprofit}
        </p>
      </section>

      {/* ----------------------------------------------------------- classes */}
      <section id="classes" className="scroll-mt-20 bg-paper2">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow text-ember">From time to time</p>
            <h2 className="display mt-3 text-3xl sm:text-5xl">Classes</h2>
            <p className="mt-5 text-lg text-muted">
              These run when there are people ready to take them. Tell us which ones you’re interested in and we’ll let
              you know when the next one starts.
            </p>
          </div>

          <ol className="mt-10 grid gap-x-12 sm:grid-cols-2" data-reveal>
            {classes.map((c) => (
              <li key={c.id} className="flex items-baseline justify-between gap-6 border-t border-ink/15 py-5">
                <span>
                  <span className="display-md block text-xl">{c.name}</span>
                  {c.about ? <span className="text-muted">{c.about}</span> : null}
                </span>
                <span className="time shrink-0 text-muted">{c.length}</span>
              </li>
            ))}
          </ol>

          <Link href="/forms#classes" className="btn btn-ink mt-10">
            Sign up for a class
          </Link>
        </div>
      </section>
    </>
  );
}
