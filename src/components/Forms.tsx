"use client";

import { useId, useState } from "react";
import { useForm } from "./useForm";
import { classes } from "@/lib/site";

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
  // The form can be on the page and in the popup at once, so ids must be unique.
  const id = useId();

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
        <label className={label} htmlFor={`${id}-p-request`}>
          What can we pray about?
        </label>
        <textarea id={`${id}-p-request`} name="request" required rows={5} className={field} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor={`${id}-p-name`}>
            Your name (optional)
          </label>
          <input id={`${id}-p-name`} name="name" className={field} autoComplete="name" />
        </div>
        <div>
          <label className={label} htmlFor={`${id}-p-contact`}>
            Phone or email {wantsCall ? "" : "(optional)"}
          </label>
          <input id={`${id}-p-contact`} name="contact" className={field} required={wantsCall} />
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
          <option>Booking the camp, a retreat or a wedding</option>
          <option>Classes</option>
          <option>Something else</option>
        </select>
      </div>
      <div>
        <label className={label} htmlFor="c-message">
          Message
        </label>
        <textarea id="c-message" name="message" required rows={5} className={field} />
        <p className="mt-2 text-sm text-muted">
          Please don’t put private counseling details here. To ask for counseling, use the{" "}
          <a href="/forms#counseling" className="underline decoration-gold underline-offset-4">
            counseling form
          </a>{" "}
          and Raylene will call you.
        </p>
      </div>

      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {error ? <p className="text-ember">{error}</p> : null}
      <button type="submit" className="btn btn-ink" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ shared */

function Who({ id, both = false, nameLabel = "Your name" }: { id: string; both?: boolean; nameLabel?: string }) {
  return (
    <>
      <div>
        <label className={label} htmlFor={`${id}-name`}>
          {nameLabel}
        </label>
        <input id={`${id}-name`} name="name" required className={field} autoComplete="name" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor={`${id}-email`}>
            Email{both ? "" : " (or phone)"}
          </label>
          <input id={`${id}-email`} name="email" type="email" required={both} className={field} autoComplete="email" />
        </div>
        <div>
          <label className={label} htmlFor={`${id}-phone`}>
            Phone{both ? "" : " (or email)"}
          </label>
          <input id={`${id}-phone`} name="phone" type="tel" required={both} className={field} autoComplete="tel" />
        </div>
      </div>
    </>
  );
}

const honeypot = (
  <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
);

function Submit({ status, error, children }: { status: string; error: string; children: React.ReactNode }) {
  return (
    <>
      {error ? <p className="text-ember">{error}</p> : null}
      <button type="submit" className="btn btn-ink" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : children}
      </button>
    </>
  );
}

const fields = (f: FormData, names: string[]) => Object.fromEntries(names.map((n) => [n, f.get(n)]));

/* -------------------------------------------------------------- counseling */

export function CounselingForm() {
  const { submit, status, error } = useForm("counseling");
  if (status === "sent")
    return <Sent>Thank you. Raylene will reach out to you privately to find a time.</Sent>;

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        submit(fields(new FormData(e.currentTarget), ["name", "email", "phone", "how", "forWho", "when", "website"]));
      }}
    >
      <p className="border-l-2 border-ember bg-paper2 px-4 py-3 text-sm">
        <strong>Please don’t describe what’s going on here.</strong> This form only asks how to reach you. Everything
        else stays in a private conversation.
      </p>
      <Who id="co" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="co-how">
            Best way to reach you
          </label>
          <select id="co-how" name="how" className={field} defaultValue="Call me">
            <option>Call me</option>
            <option>Text me</option>
            <option>Email me</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="co-for">
            Counseling for
          </label>
          <select id="co-for" name="forWho" className={field} defaultValue="Myself">
            <option>Myself</option>
            <option>My marriage</option>
            <option>My family</option>
            <option>A teenager or child</option>
            <option>I’m not sure yet</option>
          </select>
        </div>
      </div>
      <div>
        <label className={label} htmlFor="co-when">
          Good days or times to call (optional)
        </label>
        <input id="co-when" name="when" className={field} placeholder="e.g. weekday mornings" />
      </div>
      {honeypot}
      <Submit status={status} error={error}>
        Ask for an appointment
      </Submit>
    </form>
  );
}

/* --------------------------------------------------------------- kids church */

export function KidsForm() {
  const { submit, status, error } = useForm("kids");
  if (status === "sent") return <Sent>Thank you. We can’t wait to meet them on Sunday.</Sent>;

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit({
          ...fields(f, ["children", "name", "email", "phone", "notes", "pickup", "website"]),
          permission: f.get("permission") === "on",
          photos: f.get("photos") === "on",
        });
      }}
    >
      <div>
        <label className={label} htmlFor="k-children">
          Child’s name and age (one per line for more than one)
        </label>
        <textarea id="k-children" name="children" required rows={3} className={field} />
      </div>
      <Who id="k" nameLabel="Parent or guardian’s name" />
      <div>
        <label className={label} htmlFor="k-notes">
          Allergies, medical needs or anything we should know (optional)
        </label>
        <textarea id="k-notes" name="notes" rows={3} className={field} />
      </div>
      <div>
        <label className={label} htmlFor="k-pickup">
          Anyone else who may pick them up (optional)
        </label>
        <input id="k-pickup" name="pickup" className={field} />
      </div>
      <label className="flex items-start gap-3 text-muted">
        <input type="checkbox" name="permission" required className="mt-1.5 accent-[color:var(--ember)]" />
        <span>I give permission for my child to take part in Kids Church and its activities.</span>
      </label>
      <label className="flex items-start gap-3 text-muted">
        <input type="checkbox" name="photos" className="mt-1.5 accent-[color:var(--ember)]" />
        <span>It’s fine for my child to appear in church photos.</span>
      </label>
      {honeypot}
      <Submit status={status} error={error}>
        Register for Kids Church
      </Submit>
    </form>
  );
}

/* --------------------------------------------------------------- membership */

export function MembershipForm() {
  const { submit, status, error } = useForm("membership");
  if (status === "sent")
    return <Sent>Thank you. Pastor Jerry will be in touch about the next step.</Sent>;

  const radios = (name: string, options: string[]) => (
    <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
      {options.map((o, i) => (
        <label key={o} className="flex items-center gap-2 text-muted">
          <input type="radio" name={name} value={o} defaultChecked={i === 0} className="accent-[color:var(--ember)]" />
          {o}
        </label>
      ))}
    </div>
  );

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        submit(
          fields(new FormData(e.currentTarget), [
            "name", "email", "phone", "address", "saved", "baptized", "classTaken", "previous", "story", "website",
          ]),
        );
      }}
    >
      <Who id="m" both nameLabel="Full name" />
      <div>
        <label className={label} htmlFor="m-address">
          Mailing address
        </label>
        <input id="m-address" name="address" required className={field} autoComplete="street-address" />
      </div>
      <fieldset>
        <legend className={label}>Have you trusted Jesus Christ as your Savior?</legend>
        {radios("saved", ["Yes", "I’d like to talk about it"])}
      </fieldset>
      <fieldset>
        <legend className={label}>Have you been baptized?</legend>
        {radios("baptized", ["Yes", "Not yet", "I’d like to talk about it"])}
      </fieldset>
      <fieldset>
        <legend className={label}>CHC Membership Class</legend>
        {radios("classTaken", ["I’ve taken it", "Sign me up for the next one"])}
      </fieldset>
      <div>
        <label className={label} htmlFor="m-previous">
          Church you came from, if any (optional)
        </label>
        <input id="m-previous" name="previous" className={field} />
      </div>
      <div>
        <label className={label} htmlFor="m-story">
          Anything you’d like Pastor Jerry to know (optional)
        </label>
        <textarea id="m-story" name="story" rows={4} className={field} />
      </div>
      {honeypot}
      <Submit status={status} error={error}>
        Send my application
      </Submit>
    </form>
  );
}

/* ------------------------------------------------------------------ classes */

export function ClassesForm() {
  const { submit, status, error } = useForm("classes");
  if (status === "sent")
    return <Sent>Thank you. We’ll let you know when the next one starts.</Sent>;

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit({ ...fields(f, ["name", "email", "phone", "note", "website"]), classes: f.getAll("classes") });
      }}
    >
      <fieldset>
        <legend className={label}>I’m interested in</legend>
        <div className="mt-3 space-y-2.5">
          {classes.map((c) => (
            <label key={c.id} className="flex items-start gap-3">
              <input type="checkbox" name="classes" value={c.name} className="mt-1.5 accent-[color:var(--ember)]" />
              <span>
                {c.name}
                <span className="time text-sm text-muted">
                  {" "}
                  · {c.about ? `${c.about}, ` : ""}
                  {c.length}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Who id="cl" />
      <div>
        <label className={label} htmlFor="cl-note">
          Anything else (optional)
        </label>
        <textarea id="cl-note" name="note" rows={3} className={field} placeholder="e.g. evenings work best for us" />
      </div>
      {honeypot}
      <Submit status={status} error={error}>
        Let me know when it starts
      </Submit>
    </form>
  );
}
