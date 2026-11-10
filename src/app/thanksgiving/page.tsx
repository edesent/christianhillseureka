import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Phone from "@/components/Phone";
import { SunriseMark } from "@/components/Logo";
import { campus, church, events } from "@/lib/site";
import { nowInChurch } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Thanksgiving Meal",
  description: "The Thanksgiving meal at Christian Hills — everybody eats. Bring a dish if you can, come anyway if you can’t.",
};

/**
 * This page exists only while the event does. `endsOn` is in src/lib/site.ts;
 * the day after it passes, this page 404s and the links to it drop off the
 * site on their own (the layout re-renders hourly).
 */
export default function Thanksgiving() {
  const meal = events.find((e) => e.id === "thanksgiving");
  if (!meal || meal.endsOn < nowInChurch().date) notFound();

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/lodge-gathered.jpg"
          alt="The Lodge at Christian Hills set with round tables under paper lanterns and string lights, people seated and facing the front"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-45"
        />
        {/* a wash AND a text shadow; one without the other is never enough */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/80 to-ink/50" />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="eyebrow on-photo text-gold">Coming up at Christian Hills</p>
          <h1 className="display on-photo mt-4 max-w-3xl text-5xl sm:text-7xl">{meal.title}</h1>
          <p className="time on-photo mt-5 text-xl text-paper/90">{meal.when}</p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <p className="display-md text-2xl leading-snug sm:text-3xl">
            Everybody eats. Bring a dish if you can, come anyway if you can’t — there is always more than enough, and
            nobody is counting.
          </p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div className="rule-gold border-gold pt-5">
              <h2 className="display-md text-xl">Where</h2>
              <p className="mt-2 text-muted">
                {campus.name}
                <br />
                <span className="time">{church.streetNumber}</span> {church.street}, {church.city}
              </p>
              <p className="mt-2 text-muted">{campus.directions}.</p>
            </div>
            <div className="rule-gold border-gold pt-5">
              <h2 className="display-md text-xl">When</h2>
              <p className="mt-2 text-muted">
                {meal.when}. Call the church and they will tell you the hour and what is still needed on the table.
              </p>
              <Phone className="btn btn-outline mt-4 text-ink" fallback="Call the church" />
            </div>
          </div>

          <div className="mt-12 bg-paper2 p-7">
            <SunriseMark className="h-8 w-20 text-gold" />
            <h2 className="display mt-4 text-2xl">If this is a hard year</h2>
            <p className="mt-3 text-muted">
              Some years Thanksgiving is the hardest day on the calendar. The Burns have sat with a lot of people
              through a lot of those. If you would rather not walk in cold,{" "}
              <Link href="/contact" className="underline decoration-gold underline-offset-4">
                send word first
              </Link>{" "}
              and somebody will be watching for you at the door.
            </p>
          </div>

          <div className="mt-12">
            <Link href="/visit" className="btn btn-ink">
              Directions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
