import Link from "next/link";
import SermonBoard from "@/components/SermonBoard";
import Phone from "@/components/Phone";
import { PrayerButton } from "@/components/PrayerPopup";
import { SunriseMark } from "@/components/Logo";
import { archiveCount, starred } from "@/lib/sermons";
import { fmtTime, relativeDay, upcoming } from "@/lib/schedule";
import { campus, church, services } from "@/lib/site";

/** The sunset behind the hero. Options: hero-fire-ring.jpg, hero-pond.jpg, hero-cross.jpg */
const HERO_BG = "/photos/hero-fire-ring.jpg";

export default function Home() {
  const sunday = services[0];
  const soon = upcoming(3).filter((e) => e.kind === "event");

  return (
    <>
      {/* ---------------------------------------------------------------- hero
          A Flint Hills sunset at the camp fills the whole width (Raylene's
          photo, made HD and widened with ChatGPT). The words sit on a dark wash
          on the left; a full Sunday in the Lodge sits on top, in a square. */}
      <section className="relative overflow-hidden bg-ink text-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_BG}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_60%]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/60 to-transparent" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-10 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="eyebrow on-photo text-gold">{church.name}</p>
            <h1 className="display on-photo mt-5 text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
              {church.tagline}
            </h1>
            <p className="on-photo mt-6 max-w-xl text-lg text-paper/90">
              A Spiritual Hospital where hurting people find hope, broken relationships find restoration, and weary souls
              encounter the healing love of Jesus Christ.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/visit" className="btn btn-gold">
                Plan your visit
              </Link>
              <Link href="/about" className="btn btn-outline bg-ink/30 text-paper">
                Read our story
              </Link>
            </div>

            <dl className="rule-gold mt-11 grid gap-x-8 gap-y-5 border-gold/60 pt-7 sm:grid-cols-2">
              <div>
                <dt className="eyebrow on-photo text-gold">Sunday worship</dt>
                <dd className="time on-photo mt-1 text-2xl">{fmtTime(sunday.time24)}</dd>
              </div>
              <div>
                <dt className="eyebrow on-photo text-gold">Where</dt>
                <dd className="on-photo mt-1 text-paper/90">
                  {campus.name}
                  <br />
                  <span className="time">{church.streetNumber}</span> {church.street}, {church.city}
                </dd>
              </div>
            </dl>
          </div>

          <figure className="mx-auto w-full max-w-md lg:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/worship-in-the-lodge.jpg"
              alt="A full Sunday in the Lodge: rows of people with hands raised, the words of “My chains are gone” on the screen, paper lanterns and autumn leaves hung from the ceiling"
              className="aspect-square w-full border-4 border-paper object-cover object-[40%_center] shadow-2xl shadow-black/50"
            />
            <figcaption className="on-photo mt-3 text-sm text-paper/80">Sunday morning in the Lodge.</figcaption>
          </figure>
        </div>
      </section>

      {/* ------------------------------------------------------------- welcome */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div data-reveal>
            <p className="eyebrow text-ember">Welcome</p>
            <h2 className="display mt-4 text-3xl sm:text-5xl">Come as you are. There’s a place for you here.</h2>
            <div className="mt-7 space-y-5 text-lg text-muted">
              <p>
                Life has a way of taking us down roads we never expected. Some are filled with joy, while others leave us
                carrying heartache, disappointment, or questions about where we belong. At Christian Hills Church, we
                believe no matter where life’s journey has taken you, there’s hope in Jesus Christ and room for you in His
                family.
              </p>
              <p>
                We’re not interested in pretending that life is perfect or that people have it all together. We’re a
                family of imperfect people serving a perfect Savior. Whether you’re searching for a church home, longing
                for a fresh start, or simply needing a place to catch your breath, we invite you to come experience the
                love of Christ.
              </p>
              <p className="text-ink">There’s room for you here. Welcome home!</p>
            </div>
          </div>
          <div className="lg:pt-16" data-reveal>
            <figure className="bg-ink p-8 text-paper sm:p-10">
              <SunriseMark className="h-9 w-20 text-gold" />
              <blockquote className="mt-6">
                <p className="display text-3xl leading-tight">{church.mission[0]}</p>
                <p className="display-md mt-3 text-2xl leading-snug text-gold">{church.mission[1]}</p>
              </blockquote>
              <figcaption className="mt-6 text-paper/70">
                Many ministries. One mission. We welcome people as they are, teach God’s Word, offer compassionate
                support, and point individuals and families toward restoration in Christ.
              </figcaption>
            </figure>
            <Link href="/beliefs" className="btn btn-outline mt-6 text-ink">
              What we believe
            </Link>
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

      {/* ---------------------------------------------------------- ministries */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-ember">Ministries</p>
              <h2 className="display mt-4 text-3xl sm:text-5xl">On {campus.acres} acres in the Flint Hills.</h2>
            </div>
            <Link href="/ministries" className="btn btn-ink">
              Explore ministries
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                href: "/ministries#camp",
                img: "/photos/chapel-wedding.jpg",
                alt: "A wedding at the stone chapel, the bride and groom under the stone arch and guests filling the benches",
                title: "Christian Hills Camp",
                text: "Camps, retreats, family reunions and weddings at the stone chapel.",
              },
              {
                href: "/ministries#counseling",
                img: "/photos/jerry-raylene-ministering.jpg",
                alt: "Raylene speaking at the pulpit while Jerry stands beside her",
                title: "Counseling & Family Restoration",
                text: "By appointment, with Raylene. Nothing private goes on a web form.",
              },
              {
                href: "/ministries#classes",
                img: "/photos/kids-church-room.jpg",
                alt: "The Kids Church room with a pretend campfire, a teepee and small pine trees",
                title: "Classes & Kids Church",
                text: "Marriage, parenting, faith and membership classes, and a room just for kids.",
              },
            ].map((m) => (
              <Link key={m.href} href={m.href} className="group block" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.img} alt={m.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <h3 className="display-md mt-4 text-xl group-hover:text-ember">{m.title}</h3>
                <p className="mt-2 text-muted">{m.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- visit / give */}
      <section className="bg-pine text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-3">
          <div data-reveal>
            <h2 className="display text-3xl">Come out on Sunday</h2>
            <p className="mt-4 text-paper/80">
              {campus.directions}. Gravel the last stretch, plenty of parking, no dress code. You don’t need to have
              everything figured out.
            </p>
            <Link href="/visit" className="btn btn-gold mt-6">
              Directions and times
            </Link>
          </div>
          <div data-reveal>
            <h2 className="display text-3xl">Giving</h2>
            <p className="mt-4 text-paper/80">
              Christian Hills runs on gifts. Give on Sunday in the Lodge or by mail, and every gift is tax deductible.
            </p>
            <Link href="/give" className="btn btn-outline mt-6 text-paper">
              How to give
            </Link>
          </div>
          <div data-reveal>
            <h2 className="display text-3xl">Need prayer?</h2>
            <p className="mt-4 text-paper/80">
              Send it and Pastor Jerry and Raylene will pray over it. If you’d like to talk to someone, ask for a
              counseling appointment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PrayerButton className="btn btn-outline text-paper">Ask for prayer</PrayerButton>
              <Link href="/forms#counseling" className="btn btn-outline text-paper">
                Counseling
              </Link>
            </div>
            <p className="mt-6 text-sm text-paper/60">
              Or call: <Phone className="time underline decoration-gold underline-offset-4" fallback="the church office" />
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
