import type { Metadata } from "next";
import Link from "next/link";
import Phone from "@/components/Phone";
import { church, giving } from "@/lib/site";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Christian Hills runs on gifts. Give in the Lodge on Sunday or mail a gift to 1264 M50 Road, Eureka, Kansas. The ministry is a 501(c)(3) and gifts are tax deductible.",
};

export default function Give() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <p className="eyebrow text-gold">Giving</p>
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">
            This place has run on gifts since the day they bought it.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/80">
            Camps, retreats, counselling, the Sunday gathering — none of it is charged for. It is all covered by people
            who decide to cover it.
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-16 sm:grid-cols-2">
          <div className="rule-gold border-gold pt-6">
            <h2 className="display text-2xl">On Sunday</h2>
            <p className="mt-4 text-muted">
              Hand it to Pastor Jerry or Raylene in the Lodge, or leave it in the basket. Cash or a check made out to
              Christian Hills Camp.
            </p>
          </div>

          <div className="rule-gold border-gold pt-6">
            <h2 className="display text-2xl">By mail</h2>
            <p className="mt-4 text-muted">Checks to Christian Hills Camp:</p>
            <address className="mt-3 not-italic text-lg">
              Christian Hills Camp
              <br />
              <span className="time">{church.streetNumber}</span> {church.street}
              <br />
              {church.city}, {church.state} <span className="time">{church.zip}</span>
            </address>
          </div>

          {giving.url ? (
            <div className="sm:col-span-2 rule-gold border-gold pt-6">
              <h2 className="display text-2xl">Online</h2>
              <a href={giving.url} className="btn btn-gold mt-5" rel="noreferrer">
                {giving.label}
              </a>
            </div>
          ) : (
            <div className="sm:col-span-2 bg-paper2 p-7">
              <h2 className="display text-2xl">Online giving isn’t set up yet</h2>
              <p className="mt-4 max-w-2xl text-muted">
                A lot of people would give on a Sunday they can’t make it, if there were a way to. Cash App, Givelify
                and Tithe.ly are all free or close to it for a church this size, and they take about twenty minutes to
                set up. Say the word and we will put one in place and put the button right here.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-ink">
                  Ask us to set it up
                </Link>
                <Phone className="btn btn-outline text-ink" fallback="Call the church" />
              </div>
            </div>
          )}
        </div>

        <div className="mx-auto max-w-5xl px-5 pb-20">
          <p className="border-t border-ink/15 pt-6 text-muted">
            Christian Hills is a <span className="time">501(c)(3)</span> non-profit, so, in their words, “all loving
            gifts will be tax deductible.” Ask for a receipt and you will get one.
          </p>
        </div>
      </section>
    </>
  );
}
