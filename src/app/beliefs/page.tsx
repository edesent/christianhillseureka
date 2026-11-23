import type { Metadata } from "next";
import Link from "next/link";
import { SunriseMark } from "@/components/Logo";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "What we believe",
  description:
    "Christian Hills Church & Camp believes in salvation by grace through faith in Jesus Christ, the authority of Scripture, and the church as a Spiritual Hospital where Jesus is the Great Physician.",
};

/**
 * DRAFT FOR PASTOR JERRY'S APPROVAL. Raylene's content document (November 2026)
 * gave the outline below and asked that this page be approved by Pastor Jerry
 * before it is published on their own domain. Change any wording he asks for;
 * do not add a denominational statement unless he supplies its exact text.
 *
 * Scripture quotations are NLT, as the document specified. Tyndale allows up
 * to 500 verses without written permission when the notice at the foot of the
 * page is shown. Keep that notice if you keep the quotations.
 */
const beliefs = [
  {
    title: "Jesus Christ, and salvation by grace",
    body: "Jesus Christ is the Son of God, who came into the world to save sinners. He died for our sins and rose again. We are saved by God’s grace through faith in Him — not by being good enough, and not by having it all together.",
  },
  {
    title: "The authority of Scripture",
    body: "The Bible is God’s Word. It is true, and it is the final word on what we believe and how we live. Every Sunday is built around teaching it.",
  },
  {
    title: "Repentance, forgiveness and restoration",
    body: "When we turn from our sin and toward Christ, He forgives completely. No one is too far gone. God restores people — and relationships — that seemed past repair.",
  },
  {
    title: "The church as a loving community",
    body: "The church is a family of imperfect people serving a perfect Savior. We receive people as they are, and we walk with one another through whatever comes.",
  },
  {
    title: "The Great Physician",
    body: "Jesus heals the hurting. Those who have received His healing are called to help heal others. That is why we call ourselves a Spiritual Hospital.",
  },
];

export default function Beliefs() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/cross-at-sundown.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="eyebrow text-gold">What we believe</p>
          <h1 className="display on-photo mt-4 max-w-3xl text-4xl sm:text-6xl">{church.mission[0]}</h1>
          <p className="display-md on-photo mt-5 max-w-2xl text-2xl text-paper/90">{church.mission[1]}</p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <figure>
            <blockquote className="display-md border-l-2 border-ember pl-6 text-2xl leading-snug">
              “This is a trustworthy saying, and everyone should accept it: ‘Christ Jesus came into the world to save
              sinners’—and I am the worst of them all. But God had mercy on me so that Christ Jesus could use me as a
              prime example of his great patience with even the worst sinners. Then others will realize that they, too,
              can believe in him and receive eternal life.”
            </blockquote>
            <figcaption className="eyebrow mt-4 pl-6 text-muted">1 Timothy 1:15–16</figcaption>
          </figure>
          <p className="mt-8 text-lg text-muted">
            One night in 2001 Pastor Jerry sat up in bed weeping over these two verses. They gave words to what he and
            Raylene had been carrying for years: the church needed to be a Spiritual Hospital.{" "}
            <Link href="/family#hospital" className="underline decoration-gold underline-offset-4">
              Read that story
            </Link>
            .
          </p>

          <ol className="mt-14 space-y-10">
            {beliefs.map((b, i) => (
              <li key={b.title} className="grid gap-2 sm:grid-cols-[3rem_1fr]" data-reveal>
                <span className="time text-xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="display text-2xl sm:text-3xl">{b.title}</h2>
                  <p className="mt-3 text-lg text-muted">{b.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <figure className="mt-16 bg-paper2 p-7">
            <blockquote className="display-md text-xl leading-snug">
              “We are made right with God by placing our faith in Jesus Christ. And this is true for everyone who
              believes, no matter who we are.”
            </blockquote>
            <figcaption className="eyebrow mt-3 text-muted">Romans 3:22</figcaption>
          </figure>

          <SunriseMark className="mt-14 h-10 w-24 text-gold" />
          <p className="mt-6 text-lg">
            Questions about any of this? Pastor Jerry would rather talk about it over coffee than have you guess.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/visit" className="btn btn-ink">
              Plan your visit
            </Link>
            <Link href="/contact" className="btn btn-outline text-ink">
              Ask a question
            </Link>
          </div>

          <p className="mt-16 border-t border-ink/15 pt-5 text-xs text-muted">
            Scripture quotations are taken from the Holy Bible, New Living Translation, copyright © 1996, 2004, 2015 by
            Tyndale House Foundation. Used by permission of Tyndale House Publishers, Carol Stream, Illinois 60188. All
            rights reserved.
          </p>
        </div>
      </section>
    </>
  );
}
