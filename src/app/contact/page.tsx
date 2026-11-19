import type { Metadata } from "next";
import Link from "next/link";
import Phone from "@/components/Phone";
import { ContactForm, PrayerForm } from "@/components/Forms";
import { campus, church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Ask for prayer or send a message to Christian Hills Church & Camp, 1264 M50 Road, Eureka, Kansas. Pastor Jerry and Raylene Burns.",
};

export default function Contact() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <p className="eyebrow text-gold">Contact</p>
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">Say something. Somebody reads it.</h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/80">
            A prayer request goes straight to Pastor Jerry and Raylene. Anything else — visiting, booking the camp,
            classes — use the second form, or just call. For counseling, use the{" "}
            <Link href="/forms#counseling" className="underline decoration-gold underline-offset-4">
              counseling request
            </Link>
            .
          </p>
          <Phone className="btn btn-gold mt-8" fallback="Call the church" />
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 lg:grid-cols-2">
          <div>
            <h2 className="display text-3xl">Ask for prayer</h2>
            <p className="mt-3 text-muted">
              It can be as short as a name. Tick the box and nobody but the pastor sees it.
            </p>
            <div className="mt-8">
              <PrayerForm />
            </div>
          </div>

          <div>
            <h2 className="display text-3xl">Send a message</h2>
            <p className="mt-3 text-muted">Questions about Sunday, booking the camp, classes, or anything else.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper2">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="display text-2xl">Or find us the old way</h2>
          <address className="mt-4 not-italic text-lg">
            {church.name} — {campus.name}
            <br />
            <span className="time">{church.streetNumber}</span> {church.street}, {church.city}, {church.stateCode}{" "}
            <span className="time">{church.zip}</span>
          </address>
          <p className="mt-3">
            <Phone className="time underline decoration-gold underline-offset-4" fallback="Call the church" />
          </p>
          <p className="mt-3">
            <a href={church.facebook} className="underline decoration-gold underline-offset-4" rel="noreferrer">
              Christian Hills on Facebook
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
