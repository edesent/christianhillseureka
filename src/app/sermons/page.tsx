import type { Metadata } from "next";
import SermonBoard from "@/components/SermonBoard";
import { SunriseMark } from "@/components/Logo";
import { archive, archiveCount } from "@/lib/sermons";

export const metadata: Metadata = {
  title: "Sermons",
  description:
    "Every sermon Pastor Jerry Burns has posted — the new ones each week, and the archive he typed out himself between 2010 and 2014.",
};

export default function Sermons() {
  return (
    <>
      <SermonBoard />

      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
          <p className="eyebrow text-ember">2010 – 2014</p>
          <h1 className="display mt-4 text-4xl sm:text-5xl">The sermons Pastor Jerry kept.</h1>
          <div className="mt-6 space-y-4 text-lg text-muted">
            <p>
              For four years Pastor Jerry typed every message he preached onto the church page himself — the title, the
              text, the date, and asterisks beside the ones he thought mattered most. “Please Dont Jump!” got nine of
              them. One entry just says: <em>tech problems only have part of ser.. Sorry</em>.
            </p>
            <p>
              The site that held those recordings closed down years ago and took the audio with it, so what is left is
              the list — <span className="time">{archiveCount}</span> of them, exactly as he wrote it. One clip is
              still up on YouTube; it is linked below. If anyone has copies of the others on a disc or a hard drive, the
              church would like them back.
            </p>
            <p>
              For the last four years, every Sunday message has been recorded and posted to Facebook from Raylene
              Burns&rsquo; page — that one picks up above, in &ldquo;the message this week.&rdquo;
            </p>
          </div>
          <SunriseMark className="mt-10 h-10 w-24 text-gold" />
        </div>
      </section>

      {archive.map((year, i) => (
        <section key={year.year} className={i % 2 === 0 ? "bg-paper2" : "bg-paper"}>
          <div className="mx-auto max-w-4xl px-5 py-14">
            <div className="flex items-baseline gap-5 border-b-2 border-ink/80 pb-3" data-reveal>
              <h2 className="display time text-5xl sm:text-6xl">{year.year}</h2>
              <p className="time text-sm text-muted">
                {year.items.length} {year.items.length === 1 ? "sermon" : "sermons"}
              </p>
              {year.note ? <p className="ml-auto hidden text-sm text-muted italic sm:block">{year.note}</p> : null}
            </div>

            <ol className="mt-2" data-reveal>
              {year.items.map((s) => (
                <li
                  key={s.t + (s.d ?? "")}
                  className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-ink/10 py-3.5"
                >
                  <span className="time w-20 shrink-0 text-sm text-muted">{s.d ?? "—"}</span>
                  <span className="display-md min-w-0 flex-1 text-lg leading-snug">
                    {s.url ? (
                      <a
                        href={s.url}
                        rel="noreferrer"
                        className="underline decoration-gold decoration-2 underline-offset-4 hover:text-ember"
                      >
                        {s.t}
                      </a>
                    ) : (
                      s.t
                    )}
                    {s.n ? <span className="ml-2 text-base italic text-muted">— {s.n}</span> : null}
                  </span>
                  {s.s ? (
                    <span className="stars shrink-0" aria-label={`${s.s} stars from Pastor Jerry`}>
                      {"★".repeat(s.s)}
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}

      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-4xl px-5 py-14">
          <p className="text-lg text-paper/80">
            <span className="stars mr-2">{"★".repeat(3)}</span>
            The stars are Pastor Jerry’s own. So is the spelling.
          </p>
        </div>
      </section>
    </>
  );
}
