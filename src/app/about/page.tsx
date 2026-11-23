import type { Metadata } from "next";
import Link from "next/link";
import { SunriseMark } from "@/components/Logo";
import { church, nonprofit, pastor } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Christian Hills Church & Camp near Eureka, Kansas: a Spiritual Hospital where imperfect people are welcomed by a perfect Savior and Jesus Christ is the Great Physician.",
};

/**
 * Raylene's "About Us" (email, 23 Nov 2026). Keep it in her words. The long
 * story and the family's stories live on /family ("Meet our family").
 *
 * The ministry team lines are ours, from what Raylene has told us; she said
 * she would write "a short little diddy" for each. Swap hers in when it comes.
 * Abbey's surname isn't confirmed (the family signs as Burns, Zimmerman and
 * Glazier), so she is just "Abbey" until Raylene says.
 */
const team = [
  {
    name: pastor.styled,
    role: "Pastor",
    text: "Jerry preaches every Sunday in the Lodge. He has been in full-time ministry since 1991.",
  },
  {
    name: "Raylene Burns",
    role: "Counseling & Family Restoration",
    text: "Raylene holds a master’s degree in Marriage and Family Counseling and meets with people by appointment.",
  },
  {
    name: "Abbey",
    role: "Worship leader",
    text: "Abbey, Jerry and Raylene’s daughter, leads worship on Sundays and teaches a Bible study.",
  },
];

export default function About() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[1fr_1.05fr]">
          <div className="flex flex-col justify-center px-5 py-14 sm:px-10 sm:py-20">
            <p className="eyebrow text-gold">About us</p>
            <h1 className="display mt-5 text-4xl sm:text-5xl lg:text-[3.6rem]">{church.tagline}</h1>
            <p className="mt-6 max-w-xl text-xl text-paper/85">
              Welcome to Christian Hills Church &amp; Camp, where imperfect people are welcomed by a perfect Savior.
            </p>
          </div>
          <div className="relative min-h-[22rem] lg:min-h-[32rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/camp-from-above.jpg"
              alt="Christian Hills Camp from the air: the Lodge in the middle of mown lawns, gravel drives looping out to the cabins, the swimming pool, woods all around"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-lg sm:py-20">
          <p>
            Nestled in the beautiful countryside near Eureka, Kansas, Christian Hills is more than a church, a
            campground, or a place to gather. It is the home of a ministry built upon a simple but life-changing truth:
          </p>
          <p className="display-md border-l-2 border-ember pl-6 text-2xl leading-snug">
            No one is beyond the reach of God’s grace.
          </p>
          <p>
            Our story began long before we arrived at Christian Hills. Through years of church planting, ministry,
            unexpected detours, painful disappointments, and extraordinary provisions, God was preparing our hearts for a
            calling that would eventually become the foundation of everything we do.
          </p>
        </div>
      </section>

      <section className="bg-pine text-paper">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <SunriseMark className="h-9 w-20 text-gold" />
          <h2 className="display mt-6 text-4xl sm:text-5xl">A Spiritual Hospital.</h2>
          <div className="mt-8 space-y-6 text-lg text-paper/85">
            <p className="display-md text-2xl leading-snug text-paper">
              We believe the Church was never intended to be a museum for saints, but a Spiritual Hospital for sinners,
              where Jesus Christ is the Great Physician.
            </p>
            <p>
              Here, we recognize that people arrive carrying different stories. Some are celebrating life’s blessings,
              while others are struggling with broken relationships, addiction, grief, disappointment, loneliness, or
              the weight of yesterday’s mistakes.
            </p>
            <p>
              We don’t believe people must have their lives together before they can come to Jesus. We believe Jesus is
              the One who puts broken lives back together.
            </p>
            <p>
              Through Christian Hills Church, Christian Hills Camp, and {nonprofit}, our desire is to provide a place
              where individuals and families can experience biblical truth, genuine relationships, encouragement,
              healing, and hope.
            </p>
            <p>
              Our ministry is rooted in the belief that when people experience the restoring grace of Jesus Christ, they
              can become instruments of that same grace in the lives of others.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper2">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
            <div>
              <p className="eyebrow text-ember">Our ministry team</p>
              <h2 className="display mt-3 text-3xl sm:text-4xl">We’re a family serving families.</h2>
              <p className="mt-5 text-lg text-muted">
                We’re still learning, still growing, and still discovering what God has planned for this beautiful place
                He has entrusted to us.
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/jerry-and-raylene.jpg"
                alt="Raylene and Jerry Burns cheek to cheek, smiling, in black and white"
                className="mt-8 w-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <ul className="divide-y divide-ink/15 border-y border-ink/15">
                {team.map((m) => (
                  <li key={m.name} className="py-6" data-reveal>
                    <p className="eyebrow text-ember">{m.role}</p>
                    <h3 className="display-md mt-2 text-2xl">{m.name}</h3>
                    <p className="mt-2 text-lg text-muted">{m.text}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-8 bg-ink p-7 text-paper">
                <p className="display-md text-xl">The long version</p>
                <p className="mt-2 text-paper/80">
                  How we got here, the night a Spiritual Hospital was born, and the stories of our family.
                </p>
                <Link href="/family" className="btn btn-gold mt-5">
                  Meet our family
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-24">
          <p className="text-lg text-muted">
            Whether you’re looking for a church home, a place to reconnect with those you love, or simply somewhere to
            begin again, we want you to know something:
          </p>
          <p className="display mt-6 text-4xl sm:text-5xl">There is room for you here.</p>
          <p className="mt-6 text-lg">Come as you are. Bring your story. Discover the hope found in Jesus Christ.</p>
          <p className="display-md mt-6 text-2xl text-ember">Welcome to Christian Hills. Welcome home.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/visit" className="btn btn-ink">
              Plan your visit
            </Link>
            <Link href="/beliefs" className="btn btn-outline text-ink">
              What we believe
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
