import type { Metadata } from "next";
import Link from "next/link";
import Phone from "@/components/Phone";
import { CounselingForm } from "@/components/Forms";
import { nonprofit } from "@/lib/site";

export const metadata: Metadata = {
  title: "Counseling",
  description:
    "Christian counseling by appointment for individuals, marriages and families at Christian Hills Church & Camp near Eureka, Kansas. Raylene Burns holds a master’s degree in Marriage and Family Counseling.",
};

/**
 * Counseling & Family Restoration. Raylene's document: counseling is by
 * appointment, and a website form must not collect anything sensitive, so the
 * form only asks how to reach the person. Fees and licensure wording are not
 * confirmed yet; don't add either until Raylene sends the exact words.
 */
export default function Counseling() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow text-gold">Counseling &amp; Family Restoration</p>
            <h1 className="display mt-4 text-4xl sm:text-6xl">When home is hurting, you don’t have to carry it alone.</h1>
            <p className="mt-6 max-w-xl text-lg text-paper/80">
              Hurting people, broken marriages and families in trouble have been at the center of this ministry from the
              start. Counseling is by appointment, for one person, a couple, or a whole family.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#appointment" className="btn btn-gold">
                Ask for an appointment
              </a>
              <Phone className="btn btn-outline text-paper" fallback="Call us" />
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/jerry-raylene-ministering.jpg"
            alt="Raylene speaking at the pulpit while Pastor Jerry stands beside her"
            className="w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-20 lg:grid-cols-3">
          <div data-reveal>
            <h2 className="display text-2xl">Who you’ll talk to</h2>
            <p className="mt-3 text-lg text-muted">
              Raylene Burns holds a master’s degree in Marriage and Family Counseling. She and Pastor Jerry have sat with
              hurting people for more than twenty years.
            </p>
          </div>
          <div data-reveal>
            <h2 className="display text-2xl">What it’s for</h2>
            <p className="mt-3 text-lg text-muted">
              Marriages on the edge, family hurts that keep repeating, addiction, or a season you can’t find your
              way out of. You don’t need the right words before you call.
            </p>
          </div>
          <div data-reveal>
            <h2 className="display text-2xl">How it starts</h2>
            <p className="mt-3 text-lg text-muted">
              Leave your name and a way to reach you below. Raylene will contact you privately to find a time. What you
              share stays between you.
            </p>
          </div>
        </div>
      </section>

      <section id="appointment" className="scroll-mt-20 bg-paper2">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow text-ember">By appointment</p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">Ask for an appointment</h2>
            <div className="mt-4 space-y-3 text-muted">
              <p>
                This form only asks how to reach you. It goes to Raylene and Pastor Jerry and nobody else. Please keep
                the details for the conversation.
              </p>
              <p>
                Rather talk now? Call <Phone className="time text-ink underline decoration-gold underline-offset-4" fallback="the church" />.
              </p>
              <p className="border-l-2 border-ember pl-4 text-sm text-ink">
                In a crisis, don’t wait for a reply. Call or text <span className="time">988</span>, or call{" "}
                <span className="time">911</span>.
              </p>
            </div>
          </div>
          <div className="lg:pt-2">
            <CounselingForm />
          </div>
        </div>
      </section>

      <section className="bg-pine text-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-5 py-14">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow text-gold">For couples</p>
            <h2 className="display mt-3 text-3xl">Connected in Christ</h2>
            <p className="mt-4 text-paper/80">
              A six-week marriage class rooted in Christian faith, honest conversations and practical relationship skills.
            </p>
          </div>
          <Link href="/ministries#connected" className="btn btn-gold">
            About the class
          </Link>
        </div>
        <p className="mx-auto max-w-6xl px-5 pb-10 text-sm text-paper/60">
          Counseling and Connected in Christ were developed under {nonprofit}
        </p>
      </section>
    </>
  );
}
