import Link from "next/link";
import Logo from "./Logo";
import Phone from "./Phone";
import { church, campus, nav, nonprofit, pastor } from "@/lib/site";
import { fmtTime } from "@/lib/schedule";
import { services } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo className="items-start text-paper [&_svg]:text-gold [&>span]:text-left" />
          <p className="display-md mt-5 text-lg text-gold">{church.tagline}</p>
          <p className="mt-3 max-w-xs text-sm text-paper/70">
            {pastor.styled} and Raylene Burns, {campus.name}, out on the Flint Hills east of Eureka.
          </p>
        </div>

        <div>
          <h2 className="eyebrow text-gold">Sundays</h2>
          {services.map((s) => (
            <p key={s.id} className="mt-3 text-paper/85">
              {s.name}
              <span className="time block text-lg">{fmtTime(s.time24)}</span>
            </p>
          ))}
        </div>

        <div>
          <h2 className="eyebrow text-gold">Find us</h2>
          <address className="mt-3 not-italic text-paper/85">
            {church.streetNumber} {church.street}
            <br />
            {church.city}, {church.stateCode} {church.zip}
            <br />
            <span className="text-paper/60">{campus.directions}.</span>
          </address>
          <Phone className="time mt-3 inline-block underline decoration-gold underline-offset-4" fallback="Call the church" />
        </div>

        <div>
          <h2 className="eyebrow text-gold">Pages</h2>
          <ul className="mt-3 space-y-1.5">
            {nav.flatMap((n) => n.children ?? [n]).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-paper/85 hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="text-paper/85 hover:text-gold">
                Contact
              </Link>
            </li>
            <li>
              <a href={church.facebook} className="text-paper/85 hover:text-gold" rel="noreferrer">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-6 text-xs text-paper/50">
          <p>
            Christian Hills is a 501(c)(3) non-profit and gifts are tax deductible. Counseling and Connected in Christ are
            ministries of {nonprofit}
          </p>
          <Link href="/privacy" className="hover:text-gold">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
