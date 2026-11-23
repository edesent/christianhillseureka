import type { Metadata } from "next";
import Link from "next/link";
import { SunriseMark } from "@/components/Logo";
import { church, nonprofit, pastor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Meet our family",
  description:
    "The Burns, Zimmerman and Glazier families behind Christian Hills Church & Camp, and the story of Pastor Jerry and Raylene Burns: married in 1988, called to ministry in 1991, and the night in 2001 a Spiritual Hospital was born.",
};

/**
 * Raylene's "Meet the Family" (email, 23 Nov 2026) on top, then Jerry and
 * Raylene's story from her content document (November 2026), in their first
 * person. Keep both in their words. Abbey's and Jerrica's stories and the
 * extended-family photos are coming from Raylene; add each as its own section
 * after "The story continues", same pattern as the sections above.
 */
const intro = [
  "For our family, the journey to Christian Hills has been anything but ordinary!",
  "There have been mountaintop experiences and valleys we never imagined walking through. We’ve celebrated victories, weathered disappointments, packed moving boxes more times than we’d care to count, laughed until we cried, and sometimes simply cried.",
  "We’ve learned that following Jesus doesn’t guarantee an easy road. But we’ve also discovered that His faithfulness isn’t dependent upon the circumstances surrounding us.",
  "Along the way, God has woven together the lives of our children, their spouses, and now our grandchildren, each bringing their own personalities, talents, experiences, and God-given gifts to this ministry.",
  "Some of us preach. Some teach. Some lead worship. Some create, coach, counsel, build, repair, organize, or quietly serve behind the scenes. And often, we find ourselves doing a little bit of everything!",
  "But what connects us isn’t simply our last names or the fact that we share a family history.",
];

const intro2 = [
  "We aren’t a perfect family, and we certainly haven’t lived perfect lives. In fact, some of our most important lessons about grace, forgiveness, compassion, and restoration have come through our own struggles.",
  "Perhaps that’s why the vision of a Spiritual Hospital is so personal to us.",
];

const intro3 = [
  "And we believe that when God brings healing and restoration into our lives, He gives us opportunities to extend that same hope to others.",
  "We invite you to get to know the people behind Christian Hills Church & Camp. Read our stories, share in our memories, and discover how God has brought together different generations, different gifts, and different journeys for one common purpose.",
  "We hope that somewhere along the way, you’ll discover something about us that feels familiar.",
  "Because beneath the stories, the photographs, and the family memories is one invitation we’ve always wanted to extend:",
];

export default function Family() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[1fr_1.05fr]">
          <div className="flex flex-col justify-center px-5 py-14 sm:px-10 sm:py-20">
            <p className="eyebrow text-gold">Meet the family</p>
            <h1 className="display mt-5 text-4xl sm:text-5xl lg:text-[3.4rem]">Behind the Ministry Are Stories of Grace</h1>
            <p className="mt-6 max-w-xl text-lg text-paper/80">
              Every ministry has a beginning. Every family has a story. And sometimes, the most extraordinary things God
              does begin in the most ordinary places.
            </p>
          </div>
          <div className="relative min-h-[24rem] lg:min-h-[34rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/jerry-raylene-2024.jpg"
              alt="Raylene and Jerry Burns side by side in the stands at a ball game, Raylene in a plaid jacket and Jerry in a cap that says Jesus, both smiling"
              className="h-full w-full object-cover object-[center_25%]"
            />
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <div className="space-y-6 text-lg">
            {intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p className="display-md text-2xl leading-snug">
              It’s a shared love for Jesus Christ and a desire to see lives restored through Him.
            </p>
            {intro2.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p className="display-md border-l-2 border-ember pl-6 text-2xl leading-snug">
              We know what it means to need the Great Physician ourselves.
            </p>
            {intro3.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p className="display text-3xl leading-tight">
              Pull up a chair. There’s room for you in this family, too.
            </p>
          </div>
          <p className="mt-8 text-muted">
            With love,
            <br />
            <span className="text-ink">The Burns, Zimmerman, &amp; Glazier Families</span>
          </p>
        </div>
      </section>

      <article className="bg-paper2">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <p className="eyebrow text-ember">Jerry &amp; Raylene</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl">The road that shaped our hearts</h2>
          <p className="mt-3 text-muted">
            {pastor.styled} and Raylene Burns. Married in May 1988, called to full-time ministry in 1991, and at Christian
            Hills Camp since August 2014.
          </p>
          <div className="mt-8 space-y-6 text-lg">
            <p className="display-md text-2xl leading-snug">
              Our journey began long before Christian Hills became our home.
            </p>
            <p>
              We met as teammates on a coed softball team and, despite a less-than-promising first impression,
              eventually fell in love. Raylene’s playful “C’mon, JerBear!” became a nickname that stuck. We married in
              May 1988, recommitted our lives to Christ, and began serving in music and youth ministry at Temple Baptist
              Church in El Dorado, Kansas.
            </p>
          </div>

          <figure className="my-12 sm:-mx-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/the-proposal.jpg"
              alt="An old snapshot: Jerry down on one knee in the snow, holding Raylene’s hand, a snow-covered pine and a white mountain behind them"
              className="w-full object-cover"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm text-muted">Jerry and Raylene, early on.</figcaption>
          </figure>

          <div className="space-y-6 text-lg">
            <p>
              At a missions conference in 1991, a message challenged us to consider whether our lives gave our Heavenly
              Father reason to say, “That’s my boy” or “That’s my girl.” We both responded to God’s call to full-time
              ministry. The following year, we left a secure job, a dream home in progress, and much that was familiar
              to join a church-planting team in Montana.
            </p>
            <p>
              Those years were not easy. Our move included a devastating trailer accident, lost and damaged belongings,
              and financial uncertainty. Later, painful experiences of misunderstanding, rejection, and limited ministry
              opportunities left us questioning our place. We continued serving, but learned firsthand what it felt like
              to be overlooked and judged by our past. Along the way, God used Scripture, trusted relationships, and
              books about grace to deepen our understanding of His mercy.
            </p>
          </div>

          <h2 id="hospital" className="display mt-16 scroll-mt-24 text-3xl sm:text-4xl">
            The night a Spiritual Hospital was born
          </h2>
          <div className="mt-6 space-y-6 text-lg">
            <p>
              After additional years serving in Montana, we returned to Kansas in 2001, weary and temporarily living
              with Jerry’s parents. Much of what we owned had remained packed in storage. One night, Raylene awoke to
              the bed shaking. Jerry was sitting up, weeping, with an open Bible in his lap. Through tears he read 1
              Timothy 1:15–16, the apostle Paul’s testimony that Christ came to save sinners and had shown him mercy so
              others could believe. That night gave words to a conviction growing in our hearts: we needed a Spiritual
              Hospital.
            </p>
            <p className="display-md border-l-2 border-ember pl-6 text-xl leading-snug">
              Not a church for people pretending to have everything together, but a place where hurting people could be
              received with compassion, hear the truth of God’s Word, and discover the healing grace of Jesus.
            </p>
            <p>
              A place where the Great Physician heals the hurting—and those who have experienced His healing can become
              healers themselves. Romans 3:22, the promise of righteousness through faith in Jesus Christ for all who
              believe, became another foundational Scripture in Jerry’s preaching.
            </p>
          </div>

          <h2 className="display mt-16 text-3xl sm:text-4xl">From vision to ministry</h2>
          <div className="mt-6 space-y-6 text-lg">
            <p>
              From 2001 to 2003 we directed a boys’ group home through Youth Horizons in Wichita. We later served on
              staff at Eastside Community Church, now Christ Church. Years working with teens and families strengthened
              our longing to help individuals and relationships heal. When Jerry became Senior Pastor at First Church of
              God in Augusta, Kansas, we shared that vision with the congregation and the church became Community
              Crossroads Church.
            </p>
            <p>
              With prayer and the donated help of an attorney and accountant, {nonprofit} was established in June 2006.
              Raylene completed her master’s degree in Marriage and Family Counseling and became licensed. Counseling
              expanded, and the church helped people in need without turning them away solely because of inability to
              pay. A Freedom from Addiction Rally drew more than 200 attendees.
            </p>
          </div>

          <figure className="my-12 grid gap-4 sm:-mx-16 sm:grid-cols-[1.1fr_1fr]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/jerry-raylene-ministering.jpg"
              alt="Raylene speaking at a wooden pulpit with a microphone while Jerry, in a white western shirt, stands beside her listening; a sign behind them reads Loved you yesterday, love you still"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/jerry-raylene-by-the-water.jpg"
              alt="Jerry and Raylene hugging, windblown, with open water and mountains behind them"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </figure>

          <h2 className="display mt-16 text-3xl sm:text-4xl">A restored marriage and an unexpected gift</h2>
          <div className="mt-6 space-y-6 text-lg">
            <p>
              Among the couples who sought help was a husband and wife whose nearly 25-year marriage was on the brink of
              divorce. They worked through their struggles, remained together, and became part of our church family.
              Later, while searching for a retreat location, Jerry discovered an 83-acre campground near Eureka. We
              visited Christian Hills Camp, only to learn it was for sale rather than available to book—and purchasing
              it was far beyond our means.
            </p>
            <p>
              Within days, that same couple approached us. They believed the campground would be a wonderful home for
              the ministry and gave a check to purchase it. We were astonished and grateful for what we saw as God’s
              provision. In August 2014, we moved to Christian Hills Camp, where {nonprofit} had a place to call home.
            </p>
          </div>

          <figure className="my-12 sm:-mx-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/camp-from-above.jpg"
              alt="Christian Hills Camp from the air: the Lodge in the middle of mown lawns, gravel drives looping out to the cabins, the swimming pool and a sand volleyball court, woods all around"
              className="w-full object-cover"
              loading="lazy"
            />
          </figure>

          <h2 className="display mt-16 text-3xl sm:text-4xl">The story continues</h2>
          <div className="mt-6 space-y-6 text-lg">
            <p>
              Since then, these grounds have welcomed camps, family gatherings, weddings, pastors’ retreats, marriage
              classes, Bible studies, Sunday worship, and counseling by appointment. We continue to pray for God’s
              direction and for every person who comes here to find a place to belong, to heal, and to grow in Christ.
            </p>
            <p className="display text-3xl">
              Our story is still being written. <span className="text-ember">{church.tagline}</span>
            </p>
          </div>

          <SunriseMark className="mt-12 h-10 w-24 text-gold" />
          <p className="mt-4 text-sm text-muted">— Jerry &amp; Raylene</p>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/visit" className="btn btn-ink">
              Plan your visit
            </Link>
            <Link href="/about" className="btn btn-outline text-ink">
              About us
            </Link>
          </div>
        </div>
      </article>

      {/* Full width, edge to edge: Raylene's pond sunset, made HD and widened with ChatGPT. */}
      <figure className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/hero-pond.jpg"
          alt="Sundown over the pond at Christian Hills, two tall pines dark against a pink and orange sky and the Flint Hills stretching away"
          className="h-[60vh] min-h-[22rem] w-full object-cover object-[center_55%] sm:h-[75vh]"
          loading="lazy"
        />
        <figcaption className="on-photo absolute bottom-4 left-5 text-sm text-paper/90 sm:left-10">
          Sundown over the pond at Christian Hills.
        </figcaption>
      </figure>
    </>
  );
}
