import Link from "next/link";
import { SunriseMark } from "./Logo";
import { recent } from "@/lib/sermons";
import { fmtDay, fmtTime, nextService } from "@/lib/schedule";
import { services } from "@/lib/site";

/**
 * The board at the front of the room: this week's message.
 *
 * If someone has added an entry to `recent` in src/lib/sermons.ts, it shows the
 * sermon. If not, it shows the Sunday that is coming and says plainly that the
 * message goes up after the service. It never invents a title.
 */
export default function SermonBoard() {
  const latest = recent[0];
  const next = nextService();
  const sunday = services[0];

  return (
    <div className="relative overflow-hidden bg-ink text-paper">
      {/* a wide, faint sunrise behind the board */}
      <SunriseMark className="pointer-events-none absolute -right-20 -top-16 h-72 w-[42rem] text-gold/[0.07]" />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <p className="eyebrow text-gold">The message this week</p>

        {latest ? (
          <>
            <p className="time mt-6 text-sm text-paper/60">{fmtDay(latest.date)}</p>
            <h2 className="display mt-2 max-w-4xl text-4xl sm:text-6xl">{latest.title}</h2>
            {latest.text ? <p className="display-md mt-4 text-xl text-gold">{latest.text}</p> : null}
            {latest.summary ? <p className="mt-5 max-w-2xl text-lg text-paper/80">{latest.summary}</p> : null}
            <div className="mt-8 flex flex-wrap gap-3">
              {latest.url ? (
                <a href={latest.url} className="btn btn-gold" rel="noreferrer">
                  Listen to this message
                </a>
              ) : null}
              <Link href="/sermons" className="btn btn-outline text-paper">
                All the sermons
              </Link>
            </div>
          </>
        ) : (
          <>
            <h2 className="display mt-6 max-w-4xl text-4xl sm:text-6xl">
              Pastor Jerry preaches this Sunday{next ? <>, {fmtDay(next.date, { month: "long", day: "numeric" })}</> : null}.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-paper/80">
              The message goes up on this page after the service, every week. Until then, come and hear it in the
              room — doors open before <span className="time">{fmtTime(sunday.time24)}</span> and there is always coffee on.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/visit" className="btn btn-gold">
                Plan a visit
              </Link>
              <Link href="/sermons" className="btn btn-outline text-paper">
                Sermons Pastor Jerry has preached
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
