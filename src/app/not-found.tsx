import Link from "next/link";
import { SunriseMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto flex max-w-2xl flex-col items-start px-5 py-28">
        <SunriseMark className="h-12 w-28 text-gold" />
        <h1 className="display mt-6 text-4xl sm:text-5xl">That page isn’t here.</h1>
        <p className="mt-5 text-lg text-paper/80">
          It may have been a meal or a camp that has already come and gone — things drop off this site once they are
          over.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-gold">
            Back to the home page
          </Link>
          <Link href="/sermons" className="btn btn-outline text-paper">
            The sermons
          </Link>
        </div>
      </div>
    </section>
  );
}
