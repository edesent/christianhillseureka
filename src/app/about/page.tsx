import type { Metadata } from "next";
import Link from "next/link";
import { SunriseMark } from "@/components/Logo";
import { church, pastor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Jerry and Raylene Burns gave their lives to ministry in 1991 and bought seventy-four acres in the Flint Hills to put it on. Christian Hills Church meets there every week.",
};

export default function About() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[1.05fr_1fr]">
          <div className="relative order-2 min-h-[20rem] lg:order-1 lg:min-h-[30rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/jerry-and-raylene.jpg"
              alt="Jerry and Raylene Burns in black and white, both in cowboy hats, cheek to cheek and laughing"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="order-1 flex flex-col justify-center px-5 py-14 sm:px-10 sm:py-20 lg:order-2">
            <p className="eyebrow text-gold">Our story</p>
            <h1 className="display mt-5 text-4xl sm:text-5xl lg:text-[3.4rem]">
              They gave it all to this in 1991 and never took it back.
            </h1>
            <p className="mt-6 text-lg text-paper/80">
              {pastor.name} and Raylene Burns have been married more than thirty years and have five children and seven
              grandchildren. They live on the camp.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <SunriseMark className="h-10 w-24 text-gold" />
          <blockquote className="display-md mt-7 border-l-2 border-ember pl-6 text-2xl leading-snug">
            “{church.welcome}”
          </blockquote>
          <p className="eyebrow mt-4 pl-6 text-muted">Their mission, in their own words</p>

          <div className="mt-12 space-y-6 text-lg">
            <p>
              The Burns surrendered to full-time ministry in 1991 and started a long apprenticeship. In 1993 they joined
              an evangelistic team that moved from El Dorado, Kansas to Helena, Montana, planting churches and working
              with teenagers and music.
            </p>
            <p>
              They came back to Kansas in 2001 and worked with Youth Horizons. Jerry became Associate Pastor at Eastside
              Community Church in Wichita in 2002 while Raylene trained as a therapist. In 2006 he became Senior Pastor
              of Community Crossroads in Augusta, where for eight and a half years the two of them ran a freedom-from-
              addiction rally, seminars, and more counselling than they could count. They built a network with local
              businesses and agencies so that a family facing eviction, hunger, a medical bill or violence at home had
              somewhere to go.
            </p>
            <p className="display-md border-l-2 border-gold pl-6 text-xl leading-snug">
              In their own words, the trials and blessings they had been through together “created a passion to create a
              spiritual hospital.”
            </p>
            <p>
              That hospital is eighty-three wooded acres in Greenwood County, a few miles east of Eureka. They bought it,
              moved onto it, and opened it — camps, retreats, reunions, weddings, counselling, all of it on donations.
              Their daughter Abbey and her husband Jason Zimmerman live on campus too.
            </p>
            <p>
              And every week, in the Lodge, the church meets. Worship, teaching, learning, and a sermon from Pastor
              Jerry. He has been preaching for more than thirty-five years and shows no sign of stopping.
            </p>
            <p className="text-muted">
              What they offer, they say, is “unconditional acceptance and hope to help those who are in despair.” You
              don’t have to be in despair to come. But if you are, this is the right road.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/visit" className="btn btn-ink">
              Plan a visit
            </Link>
            <Link href="/sermons" className="btn btn-outline text-ink">
              Hear him preach
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper2">
        <div className="mx-auto max-w-6xl px-5 py-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/flint-hills-sunset.jpg"
            alt="Sunset over the pond and open pasture at Christian Hills, a pine silhouetted against a pink sky"
            className="w-full object-cover"
          />
          <p className="mt-4 text-sm text-muted">Sundown over the pond at Christian Hills.</p>
        </div>
      </section>
    </>
  );
}
