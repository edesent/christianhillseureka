import type { Metadata } from "next";
import Link from "next/link";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from Christian Hills Church & Camp near Eureka, Kansas: Sundays in the Lodge, celebrations, weddings at the stone chapel, and the camp grounds.",
};

export default function Gallery() {
  const sections = gallery.filter((s) => s.photos.length);

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <p className="eyebrow text-gold">Gallery</p>
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">Our church family, and the place we share.</h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/80">
            Sundays, celebrations, weddings and the grounds at Christian Hills. Tap any photo to see it larger.
          </p>
          {sections.length > 1 ? (
            <nav aria-label="Gallery sections" className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="eyebrow text-paper/85 hover:text-gold">
                  {s.title}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </section>

      {sections.map((s, n) => (
        <section key={s.id} id={s.id} className={`scroll-mt-20 ${n % 2 ? "bg-paper2" : "bg-paper"}`}>
          <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
            <h2 className="display text-3xl sm:text-4xl">{s.title}</h2>
            {s.note ? <p className="mt-3 max-w-2xl text-muted">{s.note}</p> : null}
            <div className="mt-8">
              <GalleryGrid photos={s.photos} />
            </div>
          </div>
        </section>
      ))}

      <section className="bg-pine text-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-12">
          <p className="display-md text-2xl">Come be in the next one.</p>
          <Link href="/visit" className="btn btn-gold">
            Plan your visit
          </Link>
        </div>
      </section>
    </>
  );
}
