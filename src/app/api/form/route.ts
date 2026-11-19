import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { church, classes, siteUrl } from "@/lib/site";

/**
 * One endpoint for every form on the site: prayer, contact, counseling,
 * Kids Church, membership and class interest. Add a kind by adding a function
 * to `builders`.
 *
 * Messages are emailed through Resend (RESEND_API_KEY + FORM_TO, a comma list,
 * optional FORM_FROM), with Reply-To set to the person when they left an email.
 * FORM_WEBHOOK_URL (Slack/Teams) also works, alone or alongside. Until one of
 * those is set the endpoint answers 503 and the form tells people to call.
 *
 * Spam defences: a signed load-time token (GET) that must be at least 3
 * seconds old, a honeypot field, a per-IP rate limit, an allowlist of fields,
 * and a rule that free-text answers may not contain links. Anything that
 * trips a defence gets a fake success and is dropped.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SECRET = process.env.FORM_SECRET || process.env.RESEND_API_KEY || process.env.FORM_WEBHOOK_URL || "";
const MIN_FILL_MS = 3000;
const MAX_AGE_MS = 1000 * 60 * 60 * 6;

function sign(ts: string) {
  return createHmac("sha256", SECRET).update(ts).digest("hex");
}

function tokenOk(token: unknown) {
  if (!SECRET) return true; // nothing to sign with yet; the webhook is unset too
  if (typeof token !== "string") return false;
  const [ts, sig] = token.split(".");
  if (!ts || !sig) return false;
  const expected = Buffer.from(sign(ts));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given))
    return false;
  const age = Date.now() - Number(ts);
  return age >= MIN_FILL_MS && age <= MAX_AGE_MS;
}

export async function GET() {
  const ts = String(Date.now());
  return NextResponse.json(
    { token: SECRET ? `${ts}.${sign(ts)}` : `${ts}.${randomBytes(8).toString("hex")}` },
    { headers: { "Cache-Control": "no-store" } },
  );
}

// Best-effort, per serverless instance.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max = 2000) =>
  typeof v === "string"
    ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max)
    : "";

const hasLink = (s: string) => /(https?:\/\/|www\.|\.(com|net|ru|xyz|top)\b)/i.test(s);
// A "phone or email" answer: an email address is fine, a URL is not.
const badContact = (s: string) => /(https?:\/\/|www\.)/i.test(s) || (/\.(com|net|ru|xyz|top)\b/i.test(s) && !s.includes("@"));
const okEmail = (s: string) => !s || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s);
const fake = () => NextResponse.json({ ok: true });

type Body = Record<string, unknown>;
type Built = { text: string; replyTo?: string } | { error: string } | { spam: true };

const checked = (v: unknown) => v === true || v === "on";
const join = (lines: (string | false | undefined)[]) => lines.filter((l) => l !== false && l !== undefined).join("\n");

/** Name + email + phone, shared by every form that needs a way back. */
type Who = { name: string; email: string; phone: string };
function who(b: Body, { needBoth = false } = {}): Who | { error: string } | { spam: true } {
  const name = clean(b.name, 80);
  const email = clean(b.email, 120);
  const phone = clean(b.phone, 40);
  if (name.split(/\s+/).filter(Boolean).length < 2) return { error: "Please give your first and last name." }
  if (needBoth ? !email || !phone : !email && !phone) {
    return { error: needBoth ? "Please leave both an email and a phone number." : "Leave an email or phone so we can reach you." }
  }
  if (!okEmail(email)) return { error: "That email address does not look right." }
  if (hasLink(name) || badContact(phone)) return { spam: true }
  return { name, email, phone }
}

const builders: Record<string, (b: Body) => Built> = {
  prayer(b) {
    const request = clean(b.request, 3000);
    const name = clean(b.name, 80);
    const contact = clean(b.contact, 120);
    const confidential = checked(b.confidential);
    const wantsCall = checked(b.wantsCall);
    if (!request) return { error: "Please tell us what we can pray about." };
    if ([request, name].some(hasLink) || badContact(contact)) return { spam: true };
    if (wantsCall && !contact) return { error: "Leave a phone number or email so we can reach you." };
    return {
      replyTo: contact,
      text: join([
        `*🙏 Prayer request — ${church.short} website*`,
        confidential && "_Pastor only — please keep confidential_",
        `>${request.replace(/\n/g, "\n>")}`,
        name && `*Name:* ${name}`,
        contact && `*Contact:* ${contact}`,
        wantsCall && "📞 *Would like someone to call*",
      ]),
    };
  },

  contact(b) {
    const w = who(b);
    if ("error" in w || "spam" in w) return w;
    const topic = clean(b.topic, 60);
    const message = clean(b.message, 4000);
    if (!message) return { error: "Please write a message." };
    if ([message, topic].some(hasLink)) return { spam: true };
    return {
      replyTo: w.email,
      text: join([
        `*✉️ New message — ${church.short} website*`,
        `*Name:* ${w.name}`,
        w.email && `*Email:* ${w.email}`,
        w.phone && `*Phone:* ${w.phone}`,
        topic && `*About:* ${topic}`,
        "",
        message,
      ]),
    };
  },

  /** Asks only for a way to reach them. The page tells people not to write details here. */
  counseling(b) {
    const w = who(b);
    if ("error" in w || "spam" in w) return w;
    const forWho = clean(b.forWho, 60);
    const when = clean(b.when, 200);
    const how = clean(b.how, 40);
    if ([forWho, when].some(hasLink)) return { spam: true };
    return {
      replyTo: w.email,
      text: join([
        `*🤝 Counseling appointment request — ${church.short} website*`,
        `*Name:* ${w.name}`,
        w.email && `*Email:* ${w.email}`,
        w.phone && `*Phone:* ${w.phone}`,
        how && `*Best way to reach them:* ${how}`,
        forWho && `*Counseling for:* ${forWho}`,
        when && `*Good times to talk:* ${when}`,
      ]),
    };
  },

  kids(b) {
    const w = who(b);
    if ("error" in w || "spam" in w) return w;
    const children = clean(b.children, 600);
    const notes = clean(b.notes, 1500);
    const pickup = clean(b.pickup, 300);
    if (!children) return { error: "Please tell us your child’s name and age." };
    if (!checked(b.permission)) return { error: "Please tick the permission box so your child can join in." };
    if ([children, notes, pickup].some(hasLink)) return { spam: true };
    return {
      replyTo: w.email,
      text: join([
        `*🧒 Kids Church registration — ${church.short} website*`,
        `*Child(ren) and ages:* ${children}`,
        `*Parent or guardian:* ${w.name}`,
        w.phone && `*Phone:* ${w.phone}`,
        w.email && `*Email:* ${w.email}`,
        notes && `*Allergies, medical or anything we should know:* ${notes}`,
        pickup && `*Who else may pick them up:* ${pickup}`,
        checked(b.photos) ? "📷 Photos OK" : "📷 *No photos, please*",
        "✅ Parent gave permission to take part",
      ]),
    };
  },

  membership(b) {
    const w = who(b, { needBoth: true });
    if ("error" in w || "spam" in w) return w;
    const address = clean(b.address, 200);
    const saved = clean(b.saved, 60);
    const baptized = clean(b.baptized, 60);
    const classTaken = clean(b.classTaken, 60);
    const previous = clean(b.previous, 120);
    const story = clean(b.story, 3000);
    if (!address) return { error: "Please give your mailing address." };
    if ([address, previous, story].some(hasLink)) return { spam: true };
    return {
      replyTo: w.email,
      text: join([
        `*📝 Membership application — ${church.short} website*`,
        `*Name:* ${w.name}`,
        `*Email:* ${w.email}`,
        `*Phone:* ${w.phone}`,
        `*Address:* ${address}`,
        saved && `*Trusted Jesus Christ as Savior:* ${saved}`,
        baptized && `*Baptized:* ${baptized}`,
        classTaken && `*CHC Membership Class:* ${classTaken}`,
        previous && `*Previous church:* ${previous}`,
        story && "",
        story && `*In their words:*\n${story}`,
      ]),
    };
  },

  classes(b) {
    const w = who(b);
    if ("error" in w || "spam" in w) return w;
    const wanted = (Array.isArray(b.classes) ? b.classes : [])
      .map((c) => clean(c, 80))
      .filter((c) => classes.some((k) => k.name === c));
    const note = clean(b.note, 1000);
    if (!wanted.length) return { error: "Tick at least one class." };
    if (hasLink(note)) return { spam: true };
    return {
      replyTo: w.email,
      text: join([
        `*📚 Class interest — ${church.short} website*`,
        `*Name:* ${w.name}`,
        w.email && `*Email:* ${w.email}`,
        w.phone && `*Phone:* ${w.phone}`,
        `*Interested in:*`,
        ...wanted.map((c) => `• ${c}`),
        note && "",
        note,
      ]),
    };
  },
};

// The messages are written in Slack markdown; strip the marks for a plain email.
const plain = (t: string) => t.replace(/\*([^*\n]+)\*/g, "$1").replace(/(^|\n)_([^_\n]+)_/g, "$1$2").replace(/(^|\n)>/g, "$1");

async function sendEmail(key: string, to: string, text: string, replyTo?: string) {
  const reply = replyTo && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(replyTo) ? replyTo : undefined;
  const subject = plain(text.split("\n")[0]).replace(` — ${church.short} website`, "");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FORM_FROM || `${church.short} website <forms@dfd.llc>`,
      to: to.split(",").map((a) => a.trim()),
      subject: `[Website] ${subject}`,
      text: `${plain(text)}\n\n—\nSent from the form on ${siteUrl}.${reply ? " Reply to this email to answer them." : ""}`,
      ...(reply && { reply_to: reply }),
    }),
  });
  if (!res.ok) throw new Error(`resend ${res.status}`);
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 12_000) return NextResponse.json({ error: "Too long." }, { status: 413 });

  let body: Body;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (body.website || body.company) return fake();
  if (!tokenOk(body.token)) return fake();

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(`${body.kind}:${ip}`)) return fake();

  const build = typeof body.kind === "string" ? builders[body.kind] : undefined;
  if (!build) return NextResponse.json({ error: "Unknown form." }, { status: 400 });
  const built = build(body);
  if ("spam" in built) return fake();
  if ("error" in built) return NextResponse.json({ error: built.error }, { status: 400 });

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.FORM_TO;
  const webhook = process.env.FORM_WEBHOOK_URL;
  if (!(resendKey && to) && !webhook) {
    return NextResponse.json(
      { error: "Our online form isn’t connected yet. Please call the church — we’d love to hear from you." },
      { status: 503 },
    );
  }

  try {
    if (resendKey && to) await sendEmail(resendKey, to, built.text, built.replyTo);
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: built.text }),
      });
      if (!res.ok) throw new Error(String(res.status));
    }
  } catch {
    return NextResponse.json({ error: "We couldn’t send that just now. Please call the church instead." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
