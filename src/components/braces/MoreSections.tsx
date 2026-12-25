"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Image from "next/image";
import { sendMessage } from "@/app/send-message";

const EMAIL = "rikazamjad@gmail.com";

/** Problems people really came with. The pictures are cut from what was built for them and sit in the sentence like words. */
const TANGLES = [
  ["Orders lost between ten tabs.", "inmind-orders", 620, 282],
  ["Laundry with nobody to collect it.", "washwell-bag", 544, 436],
  ["A menu you had to walk to.", "madinabites-biryani", 490, 390],
] as const;

const Words = ({ text }: { text: string }) => text.split(" ").map((word, i) => [<span key={i} data-word>{word}</span>, " "]);

export function Untangle() {
  return (
    <section className="bp-knots">
      <h2><Words text="I develop products worth untangling." /></h2>
      <p>
        {TANGLES.map(([text, src, w, h]) => [
          <Words key={text} text={text} />,
          <span key={src} className="bp-inline" data-inline><Image src={`/work/${src}.webp`} alt="" width={w} height={h} unoptimized /></span>, " ",
        ])}
        <Words text="Yours can be something else entirely." />
      </p>
    </section>
  );
}

const TURNS = ["Paper becomes a dashboard", "A phone call becomes a booking", "A queue becomes an online order"];

/** Decoration on the seam between two sections; it slides sideways with the scroll. */
export function Ribbon() {
  const wave = `M-40 170${[0, 1, 2, 3, 4, 5].map((i) => `C${i * 800 + 100} 20 ${i * 800 + 260} 20 ${i * 800 + 360} 170S${i * 800 + 620} 320 ${i * 800 + 760} 170`).join("")}`;
  return (
    <div className="bp-ribbon" aria-hidden="true">
      <svg viewBox="0 0 4700 340">
        <path id="bp-wave" d={wave} />
        <text dy="0.33em"><textPath href="#bp-wave" startOffset="60">{[...TURNS, ...TURNS].map((t, i) => <tspan key={i} dx={i ? 34 : 0}>{t}<tspan dx="34">●</tspan></tspan>)}</textPath></text>
      </svg>
    </div>
  );
}

/** A speech bubble you type in. */
export function Write() {
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<"" | "empty" | "email" | "sent" | "failed" | "copied" | "blocked">("");
  const [draft, setDraft] = useState({ email: "", text: "" });
  const [sending, start] = useTransition();
  const busy = useRef(false); // `sending` is one render late, too late for a double click
  const status = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (state) status.current!.scrollIntoView({ block: "nearest" }); }, [state]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    const { message, email, blank } = form.current!.elements as unknown as Record<string, HTMLInputElement>;
    const wrong = !message.value.trim() ? message : !email.value.trim() || !email.validity.valid ? email : null;
    if (wrong) {
      setState(wrong === message ? "empty" : "email");
      wrong.focus();
      return;
    }
    const sent = { email: email.value.trim(), text: message.value.trim() };
    setDraft(sent);
    busy.current = true;
    start(async () => {
      const result = await sendMessage(sent.email, sent.text, blank.value).catch(() => "failed" as const);
      busy.current = false;
      if (result === "sent") message.value = "";
      setState(result === "invalid" ? "email" : result);
    });
  };
  const copy = () => navigator.clipboard.writeText(draft.text).then(() => setState("copied"), () => setState("blocked"));
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent("Here's what's slowing me down")}&body=${encodeURIComponent(draft.text.replace(/\n/g, "\r\n"))}`;

  return (
    <form ref={form} className="bp-write" onSubmit={send} onChange={() => state && setState("")} noValidate>
      <label htmlFor="message">Write to me</label>
      <textarea id="message" name="message" rows={4} maxLength={1500} readOnly={sending} aria-invalid={state === "empty"} aria-describedby="message-status" placeholder="Every evening I copy orders from WhatsApp into Excel..." />
      <input className="bp-trap" name="blank" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div>
        <label htmlFor="email">Your email</label>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={254} readOnly={sending} aria-invalid={state === "email"} aria-describedby="message-status" placeholder="you@company.com" />
        <button className="bp-btn" type="submit" aria-disabled={sending}>{sending ? "Sending..." : "Send message"}</button>
      </div>
      <p ref={status} id="message-status" role="status">
        {state === "" && <>Or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a></>}
        {state === "empty" && "Write a line about the problem first."}
        {state === "email" && "Enter your full email address, so I can reply."}
        {state === "sent" && <>Message sent. I&apos;ll reply to {draft.email}.</>}
        {state === "failed" && <>That didn&apos;t send. <a href={mail}>Send it from your email app</a> or <button type="button" onClick={copy}>copy the message</button>.</>}
        {state === "copied" && <>Copied. Paste it into an email to {EMAIL}.</>}
        {state === "blocked" && <>Your browser blocked copying. Select the text above and email it to {EMAIL}.</>}
      </p>
    </form>
  );
}

/** The ending: I sit on its edge, my address is the headline, and a hand points you back up. */
export function Foot() {
  const [copied, setCopied] = useState<"" | "Copied" | "Couldn't copy">("");
  const copy = () => navigator.clipboard.writeText(EMAIL).then(() => setCopied("Copied"), () => setCopied("Couldn't copy"));
  return (
    <footer className="bp-end" data-live>
      <div className="bp-sit">
        <Image src="/character/rikaz-seated-flip.webp" alt="Rikaz sitting on the edge with a coffee, waving" width={707} height={1389} unoptimized loading="eager" fetchPriority="low" /* the arm is a CSS picture and never waits, so the body must not either */ />
        <div className="bp-wave" aria-hidden="true" />
      </div>
      <a className="bp-mail" href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`}>
        {EMAIL.split(/(?<=@)/).map((part) => <span key={part} className="bp-w" aria-hidden="true">{[...part].map((c, i) => <span key={i} className="bp-piece" data-c>{c}</span>)}</span>)}
      </a>
      <div className="bp-links">
        <button type="button" className="bp-btn" onClick={copy} onBlur={() => setCopied("")}><span role="status">{copied || "Copy email"}</span></button>
        <a className="bp-round" href="https://github.com/RikazAmjad" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub aria-hidden="true" /></a>
        <a className="bp-round" href="https://www.linkedin.com/in/rikaz-amjad-3b2538266" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn aria-hidden="true" /></a>
      </div>
      <p>Rikaz Amjad, full stack software engineer</p>
      <a className="bp-up" href="#"><Image src="/vox/hand.webp" alt="" width={600} height={600} unoptimized />Back to top</a>
    </footer>
  );
}
