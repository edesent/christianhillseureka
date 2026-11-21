import type { Metadata } from "next";
import Phone from "@/components/Phone";
import { church, giving } from "@/lib/site";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Nobody at Christian Hills takes a salary; every gift goes to running the facilities. Give in the Lodge on Sunday or mail a gift to 1264 M50 Road, Eureka, Kansas. The ministry is a 501(c)(3) and gifts are tax deductible.",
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
            Camps, retreats, counseling, the Sunday gathering — all of it is carried by people who decide to carry it.
          </p>
          <p className="rule-gold mt-8 max-w-2xl border-gold pt-6 display-md text-2xl leading-snug">
            Nobody here takes a salary. All giving goes to the operation of the facilities here.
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
              <p className="mt-4 max-w-2xl text-muted">
                Use Christian Hills&apos; secure Tithe.ly form below to make your gift online.
              </p>
              <div className="mt-6 overflow-hidden rounded-lg border border-ink/15">
                <iframe
                  src={giving.url}
                  title="Christian Hills Camp online giving form"
                  width="100%"
                  height={800}
                  className="block w-full"
                />
              </div>
              <p className="mt-4 text-sm text-muted">
                If the form above doesn&apos;t load, use the{" "}
                <a className="underline underline-offset-4" href={giving.url} target="_blank" rel="noreferrer">
                  secure Tithe.ly form
                </a>{" "}
                directly.
              </p>
            </div>
          ) : (
            <div className="sm:col-span-2 bg-paper2 p-7">
              <h2 className="display text-2xl">Online giving is coming</h2>
              <p className="mt-4 max-w-2xl text-muted">
                A way to give from your phone is being set up and the button will appear right here. Until then, give
                on Sunday or by mail — or call and we’ll help.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Phone className="btn btn-ink" fallback="Call the church" />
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
