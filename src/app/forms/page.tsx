import type { Metadata } from "next";
import Link from "next/link";
import Phone from "@/components/Phone";
import { ClassesForm, CounselingForm, KidsForm, MembershipForm, PrayerForm } from "@/components/Forms";

export const metadata: Metadata = {
  title: "Forms",
  description:
    "Ask for a counseling appointment, register a child for Kids Church, send a prayer request, apply for membership or sign up for a class at Christian Hills Church & Camp, Eureka, Kansas.",
};

const list = [
  { id: "prayer", title: "Prayer request", note: "Goes straight to Pastor Jerry and Raylene." },
  { id: "counseling", title: "Counseling appointment", note: "Ask for a time to talk. Nothing private on the form." },
  { id: "kids", title: "Kids Church", note: "Register your child before Sunday." },
  { id: "membership", title: "Membership application", note: "For anyone ready to call Christian Hills home." },
  { id: "classes", title: "Classes", note: "Tell us which ones you’d like to take." },
];

export default function Forms() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <p className="eyebrow text-gold">Forms</p>
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">Everything we’d ask you on paper, right here.</h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/80">
            Each form goes to Pastor Jerry and Raylene. If you’d rather talk, call.
          </p>
          <Phone className="btn btn-gold mt-8" fallback="Call the church" />
        </div>
      </section>

      <nav aria-label="Forms on this page" className="border-b border-ink/10 bg-paper2">
        <ul className="mx-auto grid max-w-6xl gap-px px-5 py-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {list.map((f) => (
            <li key={f.id}>
              <a href={`#${f.id}`} className="group block py-2">
                <span className="display-md text-lg group-hover:text-ember">{f.title}</span>
                <span className="block text-sm text-muted">{f.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <FormSection
        id="prayer"
        title="Send a prayer request"
        tone="paper"
        intro={
          <>
            <p>It can be as short as a name. Tick the box and nobody but the pastor sees it.</p>
          </>
        }
      >
        <PrayerForm />
      </FormSection>

      <FormSection
        id="counseling"
        title="Ask for a counseling appointment"
        tone="paper2"
        intro={
          <>
            <p>
              Raylene holds a master’s degree in Marriage and Family Counseling, and she and Pastor Jerry have sat with
              hurting people for more than twenty years. Counseling is by appointment. Leave a way to reach you and
              Raylene will call to find a time.
            </p>
            <p className="text-sm">
              In a crisis, don’t wait for a reply. Call or text <span className="time">988</span>, or call{" "}
              <span className="time">911</span>.
            </p>
          </>
        }
      >
        <CounselingForm />
      </FormSection>

      <FormSection
        id="kids"
        title="Register for Kids Church"
        tone="paper"
        photo={{
          src: "/photos/kids-church-room.jpg",
          alt: "The Kids Church room: green carpet, a pretend campfire ringed with stone cushions, a striped teepee, small pine trees and posters that say Be Brave and Faith Moves Mountains",
        }}
        intro={
          <>
            <p>
              Kids Church has its own room in the camp: a campfire ring, a teepee, and a wall that says Faith Moves
              Mountains. Fill this in once so we know who your child is and how to reach you during the service.
            </p>
          </>
        }
      >
        <KidsForm />
      </FormSection>

      <FormSection
        id="membership"
        title="Membership application"
        tone="paper2"
        intro={
          <>
            <p>
              Ready to call Christian Hills your church home? Send this and Pastor Jerry will be in touch about the CHC
              Membership Class (two to three hours).
            </p>
          </>
        }
      >
        <MembershipForm />
      </FormSection>

      <FormSection
        id="classes"
        title="Sign up for a class"
        tone="paper"
        intro={
          <>
            <p>
              These classes run from time to time. Tick the ones you’d like to take and we’ll let you know when the next
              one begins.{" "}
              <Link href="/ministries#classes" className="underline decoration-gold underline-offset-4">
                More about each class
              </Link>
              .
            </p>
          </>
        }
      >
        <ClassesForm />
      </FormSection>
    </>
  );
}

function FormSection({
  id,
  title,
  tone,
  photo,
  intro,
  children,
}: {
  id: string;
  title: string;
  tone: "paper" | "paper2";
  photo?: { src: string; alt: string };
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 ${tone === "paper" ? "bg-paper" : "bg-paper2"}`}>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="display text-3xl sm:text-4xl">{title}</h2>
          <div className="mt-4 space-y-3 text-muted">{intro}</div>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo.src} alt={photo.alt} className="mt-8 w-full object-cover" loading="lazy" />
          ) : null}
        </div>
        <div className="lg:pt-2">{children}</div>
      </div>
    </section>
  );
}
