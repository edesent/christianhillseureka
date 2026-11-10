"use client";

import { useState } from "react";
import { useForm } from "./useForm";

const field =
  "mt-1.5 w-full border border-ink/25 bg-paper px-3.5 py-2.5 text-ink outline-none focus:border-ember focus:ring-2 focus:ring-ember/25";
const label = "eyebrow text-muted";

function Sent({ children }: { children: React.ReactNode }) {
  return (
    <div className="rule-gold border-gold bg-paper2 p-6 pt-6">
      <p className="display-md text-xl">{children}</p>
    </div>
  );
}

export function PrayerForm() {
  const { submit, status, error } = useForm("prayer");
  const [wantsCall, setWantsCall] = useState(false);

  if (status === "sent") return <Sent>Thank you. Pastor Jerry and Raylene will pray over this.</Sent>;

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit({
          request: f.get("request"),
          name: f.get("name"),
          contact: f.get("contact"),
          confidential: f.get("confidential") === "on",
          wantsCall: f.get("wantsCall") === "on",
          website: f.get("website"),
        });
      }}
    >
      <div>
        <label className={label} htmlFor="p-request">
          What can we pray about?
        </label>
        <textarea id="p-request" name="request" required rows={5} className={field} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="p-name">
            Your name (optional)
          </label>
          <input id="p-name" name="name" className={field} autoComplete="name" />
        </div>
        <div>
          <label className={label} htmlFor="p-contact">
            Phone or email {wantsCall ? "" : "(optional)"}
          </label>
          <input id="p-contact" name="contact" className={field} required={wantsCall} />
        </div>
      </div>
      <label className="flex items-start gap-3 text-muted">
        <input type="checkbox" name="confidential" className="mt-1.5 accent-[color:var(--ember)]" />
        <span>Keep this between me and the pastor.</span>
      </label>
      <label className="flex items-start gap-3 text-muted">
        <input
          type="checkbox"
          name="wantsCall"
          checked={wantsCall}
          onChange={(e) => setWantsCall(e.target.checked)}
          className="mt-1.5 accent-[color:var(--ember)]"
        />
        <span>I would like somebody to call me.</span>
      </label>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {error ? <p className="text-ember">{error}</p> : null}
      <button type="submit" className="btn btn-ink" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send this prayer request"}
      </button>
    </form>
  );
}

export function ContactForm() {
  const { submit, status, error } = useForm("contact");

  if (status === "sent") return <Sent>Got it. Somebody will get back to you.</Sent>;

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit({
          name: f.get("name"),
          email: f.get("email"),
          phone: f.get("phone"),
          topic: f.get("topic"),
          message: f.get("message"),
          company: f.get("company"),
        });
      }}
    >
      <div>
        <label className={label} htmlFor="c-name">
          Your name
        </label>
        <input id="c-name" name="name" required className={field} autoComplete="name" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="c-email">
            Email
          </label>
          <input id="c-email" name="email" type="email" className={field} autoComplete="email" />
        </div>
        <div>
          <label className={label} htmlFor="c-phone">
            Phone
          </label>
          <input id="c-phone" name="phone" type="tel" className={field} autoComplete="tel" />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="c-topic">
          What is this about?
        </label>
        <select id="c-topic" name="topic" className={field} defaultValue="Just saying hello">
          <option>Just saying hello</option>
          <option>Visiting on Sunday</option>
          <option>The Thanksgiving meal</option>
          <option>Counselling or pastoral care</option>
          <option>Booking the camp or the chapel</option>
          <option>Setting up online giving</option>
          <option>Something else</option>
        </select>
      </div>
      <div>
        <label className={label} htmlFor="c-message">
          Message
        </label>
        <textarea id="c-message" name="message" required rows={5} className={field} />
      </div>

      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {error ? <p className="text-ember">{error}</p> : null}
      <button type="submit" className="btn btn-ink" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
