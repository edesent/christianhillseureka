"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import Phone from "./Phone";
import { PrayerButton } from "./PrayerPopup";
import { nav } from "@/lib/site";

/**
 * The phone menu is rendered as a SIBLING of the <header>, never inside it:
 * a blurred/translucent header creates a containing block and a position:fixed
 * panel inside it ends up invisible and untappable.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);
  // The prayer popup opens on top; close the phone menu behind it.
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("open-prayer", close);
    return () => window.removeEventListener("open-prayer", close);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink text-paper">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 2xl:max-w-[94rem]">
          <Link href="/" aria-label="Christian Hills Church & Camp, home" className="text-gold">
            <Logo stacked={false} className="text-paper [&_svg]:text-gold" />
          </Link>

          <nav className="hidden items-center gap-3.5 xl:flex 2xl:gap-4" aria-label="Main">
            {nav.map((n) => {
              const here = [n.href, ...(n.children ?? []).map((c) => c.href)].some((h) => path.startsWith(h));
              const cls = `eyebrow whitespace-nowrap transition-colors hover:text-gold ${here ? "text-gold" : "text-paper/90"}`;
              if (!n.children) {
                return (
                  <Link key={n.href} href={n.href} className={cls}>
                    {n.short ?? n.label}
                  </Link>
                );
              }
              return (
                <div key={n.href} className="group relative">
                  <Link href={n.href} className={`${cls} flex items-center gap-1`} aria-haspopup="true">
                    {n.short ?? n.label}
                    <span aria-hidden className="text-[0.6rem] transition-transform group-hover:rotate-180">
                      ▾
                    </span>
                  </Link>
                  <div className="invisible absolute -left-4 top-full z-50 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="min-w-52 border-t-2 border-gold bg-ink py-2 shadow-2xl shadow-black/40">
                      {n.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className={`block whitespace-nowrap px-4 py-2.5 text-sm hover:bg-white/5 hover:text-gold ${path === c.href ? "text-gold" : "text-paper/90"}`}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
            <PrayerButton className="btn btn-outline whitespace-nowrap !py-2 !px-3.5 text-sm text-paper">Prayer request</PrayerButton>
            {/* No room for the number beside 9 links until 2xl; it is in the footer and on every page. */}
            <Phone className="btn btn-gold hidden whitespace-nowrap !py-2 !px-3.5 text-sm 2xl:inline-flex" fallback="Call us" />
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="phone-menu"
            className="eyebrow flex items-center gap-2 rounded-sm border border-paper/30 px-3 py-2 xl:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {open ? (
        <div id="phone-menu" className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink text-paper xl:hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
            <Logo stacked={false} className="text-paper [&_svg]:text-gold" />
            <button type="button" onClick={() => setOpen(false)} className="eyebrow rounded-sm border border-paper/30 px-3 py-2">
              Close
            </button>
          </div>
          <nav
            className="flex flex-1 flex-col gap-1 px-7 py-8 [&>*:first-child]:mt-auto [&>*:last-child]:mb-auto"
            aria-label="Main"
          >
            {nav.map((n) =>
              n.children ? (
                <div key={n.href} className="border-b border-white/10 py-3">
                  <p className="eyebrow text-gold">{n.label}</p>
                  {n.children.map((c) => (
                    <Link key={c.href} href={c.href} className="display-md mt-2 block pl-4 text-2xl sm:text-3xl">
                      {c.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link key={n.href} href={n.href} className="display-md border-b border-white/10 py-3 text-2xl sm:text-3xl">
                  {n.label}
                </Link>
              ),
            )}
            <PrayerButton className="btn btn-outline mt-8 justify-center text-paper">Prayer request</PrayerButton>
            <Phone className="btn btn-gold mt-3 justify-center" fallback="Call us" />
          </nav>
        </div>
      ) : null}
    </>
  );
}
