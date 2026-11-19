import type { Metadata } from "next";
import Link from "next/link";
import Phone from "@/components/Phone";
import { PrayerButton } from "@/components/PrayerPopup";
import { SunriseMark } from "@/components/Logo";
import { campus, church, services } from "@/lib/site";
import { fmtDay, fmtTime, nextService } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Where to find us",
  description:
    "Christian Hills Church & Camp meets Sundays at 10:30 a.m. in the Lodge at Christian Hills Camp, 1264 M50 Road, Eureka, Kansas — 1¾ miles south of US Highway 54.",
};

const address = `${church.streetNumber} ${church.street}, ${church.city}, ${church.stateCode} ${church.zip}`;

export default function Visit() {
  const next = nextService();

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <p className="eyebrow text-gold">Where to find us</p>
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">
            Turn off 54, go a mile and three quarters, and you’re here.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/80">
            Welcome! You don’t need to have everything figured out before you visit. Come as you are, and join us for
            worship and fellowship. We look forward to meeting you.
          </p>
          {next ? (
            <p className="time mt-6 text-lg text-gold">
              Next Sunday: {fmtDay(next.date)} at {fmtTime(next.time24)}
            </p>
          ) : null}
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="display text-3xl">Sundays</h2>
            <dl className="mt-6 space-y-5">
              {services.map((s) => (
                <div key={s.id} className="rule-gold border-gold pt-4">
                  <dt className="display-md text-xl">{s.name}</dt>
                  <dd className="time mt-1 text-2xl">{fmtTime(s.time24)}</dd>
                  <dd className="mt-1 text-muted">{s.note}</dd>
                </div>
              ))}
            </dl>

            <h2 className="display mt-12 text-3xl">Where</h2>
            <address className="mt-4 not-italic text-lg">
              {campus.name}
              <br />
              <span className="time">{church.streetNumber}</span> {church.street}
              <br />
              {church.city}, {church.stateCode} {church.zip}
            </address>
            <p className="mt-2 text-muted">{campus.directions}.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={church.mapsUrl} className="btn btn-ink" rel="noreferrer">
                Get directions
              </a>
              <Phone className="btn btn-outline text-ink" fallback="Call the church" />
            </div>
          </div>

          <div>
            {/* The map sits on top of a plain panel, so the box is never an empty
                rectangle if Google is slow or blocked. */}
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink/15 bg-paper2">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                <SunriseMark className="h-9 w-20 text-gold" />
                <p className="display-md text-lg">
                  <span className="time">{church.streetNumber}</span> {church.street}, {church.city}, {church.stateCode}
                </p>
                <a href={church.mapsUrl} className="btn btn-outline text-ink" rel="noreferrer">
                  Open in Google Maps
                </a>
              </div>
              <iframe
                title={`Map to ${church.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
                className="absolute inset-0 h-full w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/trail-home-banner.jpg"
              alt="The hand-painted banner over the doorway in the Lodge: Your Family’s Trail Home — Christian Hills Church — All Are Welcome Sundays @ 10:30 AM, framed in barbed wire"
              className="mt-6 w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-paper2">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="display text-3xl sm:text-4xl">What it’s like</h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div data-reveal>
              <h3 className="display-md text-xl">You’ll be in the Lodge</h3>
              <p className="mt-3 text-muted">
                Not a sanctuary with pews — a long room with round tables, a wood-burning fireplace, string lights and a
                full kitchen at the back. Sit anywhere. Coffee is on.
              </p>
            </div>
            <div data-reveal>
              <h3 className="display-md text-xl">Come as you are</h3>
              <p className="mt-3 text-muted">
                There is no dress code and nobody will make you stand up and introduce yourself. Jeans and boots are
                normal out here.
              </p>
            </div>
            <div data-reveal>
              <h3 className="display-md text-xl">Kids are welcome</h3>
              <p className="mt-3 text-muted">
                Kids Church has its own room, campfire ring and teepee included.{" "}
                <Link href="/forms#kids" className="underline decoration-gold underline-offset-4">
                  Register your child
                </Link>{" "}
                ahead of time and Sunday morning is easier for everybody.
              </p>
            </div>
            <div data-reveal>
              <h3 className="display-md text-xl">The drive</h3>
              <p className="mt-3 text-muted">
                About an hour from Wichita, fifty minutes from Emporia. The last stretch off M50 is gravel; take it slow
                and you’ll be fine. Parking is easy.
              </p>
            </div>
            <div data-reveal>
              <h3 className="display-md text-xl">The stone chapel</h3>
              <p className="mt-3 text-muted">
                Out under the trees there is an open-air chapel built of native Flint Hills stone, with a cross set into
                the back wall. Weddings happen there. So do sunrise services.
              </p>
            </div>
            <div data-reveal>
              <h3 className="display-md text-xl">If you want to talk</h3>
              <p className="mt-3 text-muted">
                Pastor Jerry and Raylene have sat with families in trouble for more than twenty years. Stay after, or{" "}
                <Link href="/forms#counseling" className="underline decoration-gold underline-offset-4">
                  ask for a counseling appointment
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-pine text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-3">
          <div>
            <h2 className="display text-3xl">Get in touch</h2>
            <p className="mt-4 text-paper/80">{church.name}</p>
            <address className="mt-1 not-italic text-paper/80">
              <span className="time">{church.streetNumber}</span> {church.street}, {church.city}, {church.stateCode}{" "}
              <span className="time">{church.zip}</span>
            </address>
          </div>
          <div>
            <h3 className="eyebrow text-gold">Call or text</h3>
            <Phone
              className="time mt-3 inline-block text-2xl underline decoration-gold underline-offset-4"
              fallback="Call the church"
            />
            <h3 className="eyebrow mt-6 text-gold">Facebook</h3>
            <a
              href={church.facebook}
              className="mt-2 inline-block underline decoration-gold underline-offset-4"
              rel="noreferrer"
            >
              Christian Hills Camp
            </a>
          </div>
          <div>
            <h3 className="eyebrow text-gold">Write to us</h3>
            <p className="mt-3 text-paper/80">Questions, booking the camp, or just saying hello.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-gold">
                Send a message
              </Link>
              <PrayerButton className="btn btn-outline text-paper">Prayer request</PrayerButton>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/camp-from-above.jpg"
            alt="Christian Hills Camp from the air: the Lodge in the middle of mown lawns, gravel drives looping out to the cabins, the swimming pool and a sand volleyball court, woods all around"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/stone-chapel.jpg"
            alt="About twenty-five people of all ages standing together under the open-air native-stone chapel, a cross set into the stone wall behind them"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
