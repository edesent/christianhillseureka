/**
 * Their logo, redrawn.
 *
 * The original (christianhillscamp.weebly.com, top of every page) is a black
 * brush-drawn sun with straight rays rising behind a sweeping brushed horizon,
 * over "CHRISTIAN HILLS" / "CAMP & RESORT" in classical serif caps. Same mark,
 * same idea, drawn clean — and the second line now reads CHURCH, which is what
 * Pastor Jerry called it on the grant form.
 */

export function SunriseMark({ className = "", title }: { className?: string; title?: string }) {
  const rays = [-62, -46, -30, -15, 0, 15, 30, 46, 62];
  return (
    <svg viewBox="0 0 220 96" className={className} role={title ? "img" : "presentation"} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        {/* rays */}
        {rays.map((deg) => {
          const r = (deg * Math.PI) / 180;
          const inner = deg === 0 ? 26 : 25;
          const outer = Math.abs(deg) > 50 ? 40 : Math.abs(deg) > 20 ? 46 : 50;
          const cx = 118;
          const cy = 64;
          return (
            <line
              key={deg}
              x1={cx + Math.sin(r) * inner}
              y1={cy - Math.cos(r) * inner}
              x2={cx + Math.sin(r) * outer}
              y2={cy - Math.cos(r) * outer}
              strokeWidth={deg === 0 ? 5 : 4}
            />
          );
        })}
      </g>
      {/* the sun: a half disc sitting on the horizon stroke */}
      <path d="M94 64a24 24 0 0 1 48 0z" fill="currentColor" />
      {/* the long brushed horizon, thick on the right and tapering away left */}
      <path
        d="M200 62c-6 7-16 11-27 12-13 1-27-1-41-3-19-3-39-6-58-5-19 1-39 5-57 11 17-9 37-15 57-17 20-2 40 0 59 2 13 2 26 4 38 3 11-1 21-4 29-11z"
        fill="currentColor"
      />
      {/* the short brush flick under the horizon, as on the original */}
      <path d="M16 79c14-5 29-8 44-9-15 3-30 6-44 9z" fill="currentColor" />
    </svg>
  );
}

export default function Logo({
  className = "",
  stacked = true,
}: {
  className?: string;
  /** false = mark on the left of the words, for the header. */
  stacked?: boolean;
}) {
  if (!stacked) {
    return (
      <span className={`flex items-center gap-3 ${className}`}>
        <SunriseMark className="h-7 w-[3.9rem] shrink-0" />
        <span className="display-md leading-none">
          <span className="block whitespace-nowrap text-[1.06rem] tracking-[0.1em] uppercase">Christian Hills</span>
          <span className="block whitespace-nowrap text-[0.7rem] tracking-[0.32em] uppercase opacity-80">Church &amp; Camp</span>
        </span>
      </span>
    );
  }
  return (
    <span className={`flex flex-col items-center ${className}`}>
      <SunriseMark className="h-14 w-[8rem]" title="Christian Hills Church & Camp" />
      <span className="display-md mt-1 text-center leading-none">
        <span className="block whitespace-nowrap text-[1.5rem] tracking-[0.12em] uppercase">Christian Hills</span>
        <span className="mt-1 block text-[0.78rem] tracking-[0.42em] uppercase opacity-80">Church &amp; Camp</span>
      </span>
    </span>
  );
}
