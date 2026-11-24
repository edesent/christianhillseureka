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
 * person. Keep both in their words. Abbey's and Jerrica's sections below use
 * the bios and photos Raylene sent for each of them (email, 23-24 Nov 2026),
 * written from Jerry and Raylene's point of view, same as the rest of the page.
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

type StoryPhoto = {
  src: string;
  alt: string;
  caption: string;
  fit?: "cover" | "contain";
  wide?: boolean;
};

function StoryGallery({ photos, label }: { photos: StoryPhoto[]; label: string }) {
  return (
    <div aria-label={label} className="my-12 grid grid-cols-2 gap-3 sm:-mx-16 sm:grid-cols-3 sm:gap-4">
      {photos.map((photo) => (
        <figure key={photo.src} className={photo.wide ? "col-span-2 sm:col-span-3" : ""}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className={`${photo.wide ? "aspect-[16/7]" : "aspect-[4/5]"} w-full ${
              photo.fit === "contain" ? "bg-paper2 object-contain p-1" : "object-cover"
            }`}
          />
          <figcaption className="mt-2 text-sm leading-snug text-muted">{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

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

          <StoryGallery
            label="The Burns, Zimmerman, and Glazier families together"
            photos={[
              {
                src: "/photos/christian-hills-family-group.jpg",
                alt: "The extended Christian Hills family gathered outdoors for a large group picture",
                caption: "The Christian Hills family together.",
                wide: true,
              },
              {
                src: "/photos/burns-zimmerman-family-gathering.jpg",
                alt: "Jerry and Raylene surrounded by Abbey, Jason, and grandchildren during a family gathering at Christian Hills",
                caption: "Three generations together at Christian Hills.",
              },
              {
                src: "/photos/jerry-raylene-cabin-porch.jpg",
                alt: "Jerry and Raylene standing together on a sunny cabin porch at Christian Hills",
                caption: "Jerry and Raylene by one of the cabins.",
              },
              {
                src: "/photos/jerry-raylene-cabin.jpg",
                alt: "Jerry and Raylene embracing inside a rustic cabin at Christian Hills",
                caption: "Jerry and Raylene at home on the grounds.",
              },
            ]}
          />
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

          <figure className="my-12 sm:-mx-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/family-pond-sunset.jpg"
              alt="The sun dropping over the Flint Hills beyond the pond at Christian Hills"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm text-muted">Another evening at home on the grounds.</figcaption>
          </figure>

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

      <article className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <p className="eyebrow text-ember">Jerrica &amp; James</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl">A love of music, carried home to Christian Hills</h2>
          <p className="mt-3 text-muted">
            Jerrica and James Glazier, with their daughter Vana, in rural Augusta, Kansas.
          </p>

          <div className="mt-8 space-y-6 text-lg">
            <p>
              Jerrica sang before she could really talk. By four years old she was already climbing up to a church
              microphone in a dress with more ruffles than she was tall, and she never really climbed back down—there
              was softball in between (she slid into more than one base as a senior and stayed in the game), and a
              season working as a corporate trainer for Royal Caribbean that took her a long way from Kansas, but music
              and ministry kept finding her.
            </p>
          </div>

          <StoryGallery
            label="Jerrica growing up"
            photos={[
              {
                src: "/photos/jerrica-baby.jpg",
                alt: "Jerrica as a smiling baby in a red dress",
                caption: "Jerrica as a baby.",
              },
              {
                src: "/photos/jerrica-football.jpg",
                alt: "Jerrica as a girl in a football uniform, kneeling beside a football",
                caption: "A young athlete in uniform.",
              },
              {
                src: "/photos/jerrica-softball.jpg",
                alt: "Jerrica fielding a ground ball during a youth softball game",
                caption: "Jerrica on the softball field.",
              },
              {
                src: "/photos/jerrica-softball-newspaper.jpg",
                alt: "A newspaper clipping showing Jerrica sliding safely into base during her senior softball season",
                caption: "Safe at the base during her senior season.",
                fit: "contain",
              },
            ]}
          />

          <figure className="my-12 sm:-mx-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/jerrica-singing-age-4.jpg"
              alt="A little girl of about four, in a frilly white-and-navy dress with a bow in her hair, singing into a microphone on a church stage while the congregation looks on"
              className="w-full object-cover"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm text-muted">Jerrica, singing at four years old.</figcaption>
          </figure>

          <div className="space-y-6 text-lg">
            <p>
              That’s where she met James—and from the first selfie they took together, it was clear something had
              clicked. They married, and not long after stood together in the pond here at Christian Hills to be
              baptized, Jerry doing the honors just as he had for so many others who’d found their way to this water.
            </p>
          </div>

          <figure className="my-12 grid gap-4 sm:-mx-16 sm:grid-cols-[1.1fr_1fr]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/jerrica-james-wedding.jpg"
              alt="Jerrica and James on their wedding day, silhouetted against a wide evening sky by a pond lined with pines, her in a lace gown with a long train, holding a bouquet"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/jerrica-baptism.jpg"
              alt="Jerry, in a black pinstriped shirt, baptizing a woman in a pond lined with tall grass, her arms held by him as a young man waits his turn nearby"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </figure>

          <StoryGallery
            label="Jerrica and James in marriage, music, and ministry"
            photos={[
              {
                src: "/photos/jerrica-baptism-celebration.jpg",
                alt: "Jerrica standing in the pond after her baptism with both arms raised while Pastor Jerry smiles beside her",
                caption: "Celebrating Jerrica’s baptism.",
              },
              {
                src: "/photos/jerrica-james-prairie.jpg",
                alt: "Jerrica and James standing together beside a fence on the Kansas prairie",
                caption: "Jerrica and James on the prairie.",
              },
              {
                src: "/photos/jerrica-james-selfie.jpg",
                alt: "A black-and-white close-up selfie of Jerrica and James smiling together",
                caption: "Jerrica and James.",
              },
              {
                src: "/photos/james-music-at-sunset.jpg",
                alt: "James singing and playing guitar outdoors as the sun sets",
                caption: "James making music at sunset.",
              },
              {
                src: "/photos/jerrica-james-leading-worship.jpg",
                alt: "Jerrica singing while James plays acoustic guitar beside her",
                caption: "Jerrica and James leading worship together.",
              },
            ]}
          />

          <div className="space-y-6 text-lg">
            <p className="display-md border-l-2 border-ember pl-6 text-xl leading-snug">
              We’ve watched her go from singing into a microphone as a little girl to leading worship as a grown woman,
              and it’s the same voice, given back to the One who gave it to her.
            </p>
            <p>
              Today Jerrica and James make their home in rural Augusta with their daughter, Vana, not far from
              Jerrica’s brother and his family. Their shared love of music and their commitment to family and faith
              continue to bless our lives and the ministry here at Christian Hills.
            </p>
          </div>

          <StoryGallery
            label="Jerrica, James, and Vana"
            photos={[
              {
                src: "/photos/jerrica-portrait.jpg",
                alt: "A close portrait of Jerrica wearing glasses and a patterned scarf",
                caption: "Jerrica.",
              },
              {
                src: "/photos/jerrica-james-vana-at-church.jpg",
                alt: "Jerrica and James holding young Vana inside Christian Hills Church",
                caption: "Jerrica, James, and Vana at Christian Hills.",
              },
            ]}
          />

          <figure className="my-12 sm:-mx-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/jerrica-james-vana.jpg"
              alt="Jerrica and James with their young daughter between them, a flower wall backdrop behind them, all three smiling"
              className="w-full object-cover"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm text-muted">Jerrica, James, and Vana.</figcaption>
          </figure>
        </div>
      </article>

      <article className="bg-paper2">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <p className="eyebrow text-ember">Abbey &amp; Jason</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl">Our youngest, still just a stone’s throw away</h2>
          <p className="mt-3 text-muted">
            Abigael (Abbey) and Jason Zimmerman, raising and homeschooling four right here at Christian Hills.
          </p>

          <div className="mt-8 space-y-6 text-lg">
            <p>
              Our youngest daughter has always made things—first with crayons and church-basement craft tables, now
              with a paintbrush: murals, hand-lettered signs, window paintings, even personalized athletic balls for
              teammates and friends. She signs her work “all glory to God,” and means it.
            </p>
          </div>

          <StoryGallery
            label="Abbey growing up and creating"
            photos={[
              {
                src: "/photos/abbey-toddler.jpg",
                alt: "Abbey as a toddler in a pink dress, smiling for the camera",
                caption: "Abbey as a little girl.",
              },
              {
                src: "/photos/abbey-arcade-basketball.jpg",
                alt: "Abbey holding a basketball beside an arcade basketball game",
                caption: "Abbey at an arcade basketball game.",
              },
              {
                src: "/photos/abbey-guitar-shop.jpg",
                alt: "Abbey playing an acoustic guitar in a music shop lined with guitars",
                caption: "Abbey surrounded by guitars.",
              },
              {
                src: "/photos/abbey-color-of-worship.jpg",
                alt: "A profile of Abbey's Color of Worship artwork, including window painting, sign painting, banners, and personalized athletic balls",
                caption: "Abbey’s Color of Worship artwork and creative gifts.",
                fit: "contain",
              },
              {
                src: "/photos/abbey-graduation.jpg",
                alt: "Abbey smiling in her blue graduation cap and gown",
                caption: "Abbey at graduation.",
              },
            ]}
          />

          <figure className="my-12 sm:-mx-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/abbey-age-8.jpg"
              alt="An older black-and-white snapshot of a woman and a young girl, around eight years old, smiling close together for the camera"
              className="w-full object-cover"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm text-muted">Abbey, age eight.</figcaption>
          </figure>

          <div className="space-y-6 text-lg">
            <p>
              Jason Zimmerman is the same kind of maker—handy enough to build a reclaimed-wood flag from scratch, and
              not shy about flexing for the photo afterward. They got engaged perched on the ledge of an old barn
              window, married in October 2013, and before long made their home just a stone’s throw from us here at
              Christian Hills.
            </p>
          </div>

          <figure className="my-12 grid gap-4 sm:-mx-16 sm:grid-cols-[1.1fr_1fr]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/jason-zimmerman-flag.jpg"
              alt="Jason Zimmerman flexing his bicep in a kitchen, proudly holding up a handmade reclaimed-wood American flag with a United States Coast Guard emblem burned into it"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/abbey-jason-engagement.jpg"
              alt="Abbey and Jason sitting together in the open window of an old barn, arms linked, both smiling"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </figure>

          <StoryGallery
            label="Abbey and Jason through the years"
            photos={[
              {
                src: "/photos/abbey-softball.jpg",
                alt: "Abbey at bat during a softball game",
                caption: "Abbey at bat.",
              },
              {
                src: "/photos/abbey-volleyball.jpg",
                alt: "Abbey serving the ball during a volleyball match",
                caption: "Abbey serving on the volleyball court.",
              },
              {
                src: "/photos/abbey-jason-wedding-kiss.jpg",
                alt: "Abbey and Jason kissing on their wedding day beneath golden autumn trees",
                caption: "Abbey and Jason on their wedding day.",
              },
              {
                src: "/photos/zimmerman-incredibles.jpg",
                alt: "Abbey, Jason, and their children dressed together as the Incredibles family",
                caption: "The Zimmermans dressed as the Incredibles.",
              },
            ]}
          />

          <div className="space-y-6 text-lg">
            <p className="display-md border-l-2 border-ember pl-6 text-xl leading-snug">
              Watching her lead worship now, guitar in her lap, we see the same little girl who once sang along from
              the pew—just grown into it.
            </p>
            <p>
              Abbey and Jason are raising and homeschooling their four children—Wren, Huck, Jedidiah, and
              Miah—while actively serving in the ministry and the community here. She still leads worship when she’s
              asked, and the camp is a better, more colorful place for having her paintbrush in it.
            </p>
          </div>

          <figure className="my-12 sm:-mx-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/abbey-leading-worship.jpg"
              alt="Abbey seated with an acoustic guitar, singing into a microphone in front of a music stand, a Christmas wreath and lit tree beside her"
              className="w-full object-cover"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm text-muted">Abbey, leading worship.</figcaption>
          </figure>

          <figure className="my-12 sm:-mx-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/zimmerman-family-of-six.jpg"
              alt="Jason and Abbey Zimmerman with their four children in a park full of fall leaves, Jason holding the youngest, the other three gathered close in front of them"
              className="w-full object-cover"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm text-muted">The Zimmermans—Jason, Abbey, and their four.</figcaption>
          </figure>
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
