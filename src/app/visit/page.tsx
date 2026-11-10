import type { Metadata } from "next";
import Link from "next/link";
import Phone from "@/components/Phone";
import { SunriseMark } from "@/components/Logo";
import { campus, church, services } from "@/lib/site";
import { fmtDay, fmtTime, nextService } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Plan a visit",
  description:
    "Christian Hills Church meets Sunday mornings in the Lodge at Christian Hills Camp, 1264 M50 Road, Eureka, Kansas — 1¾ miles south of US Highway 54.",
};

const address = `${church.streetNumber} ${church.street}, ${church.city}, ${church.stateCode} ${church.zip}`;

export default function Visit() {
  const next = nextService();

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <p className="eyebrow text-gold">Plan a visit</p>
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">
            Turn off 54, go a mile and three quarters, and you’re here.
          </h1>
          {next ? (
            <p className="time mt-6 text-lg text-paper/80">
              Next gathering: {fmtDay(next.date)} at {fmtTime(next.time24)}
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
                Open in Maps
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
                  <span className="time">{church.streetNumber}</span> {church.street}, {church.city},{" "}
                  {church.stateCode}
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
              src="/photos/rainbow-over-camp.jpg"
              alt="A full rainbow arching over the treeline and mown field at Christian Hills, a picnic pavilion at the left"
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
              <h3 className="display-md text-xl">Kids are fine</h3>
              <p className="mt-3 text-muted">
                It is a camp — seventy-four acres of it. Children have run around this place for years and nobody minds
                the noise.
              </p>
            </div>
            <div data-reveal>
              <h3 className="display-md text-xl">The drive</h3>
              <p className="mt-3 text-muted">
                About an hour from Wichita, fifty minutes from Emporia. The last stretch off M50 is gravel; take it
                slow and you’ll be fine. Parking is easy.
              </p>
            </div>
            <div data-reveal>
              <h3 className="display-md text-xl">The stone chapel</h3>
              <p className="mt-3 text-muted">
                Out under the trees there is an open-air chapel built of native Flint Hills stone, with a cross set
                into the back wall. Weddings happen there. So do sunrise services.
              </p>
            </div>
            <div data-reveal>
              <h3 className="display-md text-xl">If you want to talk</h3>
              <p className="mt-3 text-muted">
                Pastor Jerry and Raylene have sat with families in trouble for twenty years. Stay after, or{" "}
                <Link href="/contact" className="underline decoration-gold underline-offset-4">
                  send a note first
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 pb-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/stone-chapel.jpg"
            alt="About twenty-five people of all ages standing together under the open-air native-stone chapel, a cross set into the stone wall behind them"
            className="w-full object-cover"
          />
        </div>
      </section>
    </>
  );
}
