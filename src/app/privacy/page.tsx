import type { Metadata } from "next";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What happens to what you send through the Christian Hills Church & Camp website.",
};

export default function Privacy() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <p className="eyebrow text-ember">Privacy</p>
        <h1 className="display mt-4 text-4xl sm:text-5xl">What happens to what you send us</h1>
        <div className="mt-8 space-y-5 text-lg text-muted">
          <p>
            When you fill in a form on this site, what you type is emailed to Pastor Jerry and Raylene Burns at{" "}
            {church.name}. It isn’t sold, shared with anyone else, or added to a mailing list.
          </p>
          <p>
            A prayer request marked “keep this between me and the pastor” is read by the pastor and Raylene only.
          </p>
          <p>
            The counseling form only asks how to reach you. Please don’t send private or medical details through any
            form on this site. Raylene will talk with you directly.
          </p>
          <p>Questions about any of this? Call the church or send a message from the contact page.</p>
        </div>
      </div>
    </section>
  );
}
