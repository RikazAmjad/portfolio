"use client";

import { useRef, useState, useTransition } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { untangle } from "@/app/untangle";
import type { Untangled } from "@/lib/untangle-problem";
import "./untangler.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** The thread as an SVG path. `mess` 1 is a full knot and 0 is a straight line; `turn` moves the loops along it. */
function thread(mess: number, turn: number) {
  let d = "M-3000 130";
  for (let i = 0; i <= 600; i++) {
    const t = i / 300 - 1;
    const m = mess * Math.exp(-((t / 0.42) ** 4));
    // Loops of a long ellipse that keeps tipping over, like yarn wound by hand.
    const [u, v, tip] = [165 * Math.cos(t * 41), 62 * Math.sin(t * 41), t * 7 + turn + 0.5 * Math.sin(t * 9)];
    const x = 500 + t * 520 + m * (u * Math.cos(tip) - v * Math.sin(tip) - t * 400);
    const y = 130 + m * 0.74 * (u * Math.sin(tip) + v * Math.cos(tip));
    d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}L4000 130`;
}

const size = (text: string) => 0.6 + 0.4 * Math.min(text.length / 160, 1);

/** Type a problem and an AI pulls it apart into the cause, what software could do, and a first step.
    Paused: no page shows this yet. Once ANTHROPIC_API_KEY is set, put <Untangler /> after <Untangle /> in BracesStory. */
export function Untangler() {
  const root = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);
  const knot = useRef({ mess: 0.6, turn: 0 });
  const box = useRef<HTMLTextAreaElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const busy = useRef(false); // `thinking` is one render late, too late for a double click
  const [answer, setAnswer] = useState<(Untangled & { problem: string }) | null>(null);
  const [trouble, setTrouble] = useState<"" | "invalid" | "unclear" | "limit" | "failed">("");
  const [thinking, start] = useTransition();

  const pull = (to: gsap.TweenVars) => {
    gsap.killTweensOf(knot.current);
    const draw = () => path.current?.setAttribute("d", thread(knot.current.mess, knot.current.turn));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(knot.current, { ...to, ...(still && { duration: 0, repeat: 0 }), onUpdate: draw, onComplete: draw });
  };

  useGSAP(() => {
    if (thinking) pull({ turn: "+=6.283", mess: 0.86, duration: 2.6, ease: "none", repeat: -1, repeatRefresh: true });
    else if (answer) pull({ mess: 0, duration: 1.3, ease: "elastic.out(1, 0.5)" });
    else pull({ mess: size(box.current!.value), duration: 0.6, ease: "back.out(2)" });
  }, { scope: root, dependencies: [thinking, answer] });

  useGSAP(() => {
    ScrollTrigger.refresh(); // the page got longer or shorter, and the pinned parts below need to know
    if (!answer) return;
    // Show as much of the answer as fits, but keep the straightened thread in sight.
    const [line, words] = [".bp-thread", ".bp-pulled"].map((q) => root.current!.querySelector(q)!.getBoundingClientRect());
    const down = Math.min(words.bottom - innerHeight + 32, line.top + line.height / 2 - 96);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (down > 0) window.scrollBy({ top: down, behavior: still ? "instant" : "smooth" });
    if (!still) gsap.from(".bp-pulled > div", { y: -36, opacity: 0, duration: 0.6, delay: 0.25, stagger: 0.14, ease: "back.out(1.6)" });
  }, { scope: root, dependencies: [answer] });

  const typed = () => {
    if (trouble) setTrouble("");
    if (!answer) pull({ mess: size(box.current!.value), turn: "+=0.5", duration: 0.5, ease: "back.out(2)" });
  };

  const ask = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    const problem = box.current!.value.trim();
    setAnswer(null);
    setTrouble("");
    if (problem.length < 12) {
      setTrouble("invalid");
      box.current!.focus();
      return;
    }
    busy.current = true;
    start(async () => {
      const result = await untangle(problem, trap.current!.value).catch(() => "failed" as const);
      busy.current = false;
      if (typeof result === "string") setTrouble(result);
      else setAnswer({ ...result, problem });
    });
  };

  /** Carries the problem down into the contact form, after anything already typed there. */
  const carry = () => {
    const message = document.querySelector<HTMLTextAreaElement>("#message");
    if (!message) return;
    const note = answer
      ? `${answer.problem}\n\nThe untangler said:\nThe knot: ${answer.knot}\nWhat could be built: ${answer.build}\nWhere to start: ${answer.first}`
      : box.current!.value.trim();
    if (!message.value.includes(note)) message.value = [message.value.trim(), note].filter(Boolean).join("\n\n").slice(0, message.maxLength);
  };

  return (
    <section ref={root} className="bp-yours" id="untangle">
      <form onSubmit={ask} noValidate>
        <h2><label htmlFor="problem">Go on, what&apos;s yours?</label></h2>
        <textarea ref={box} id="problem" name="problem" rows={3} maxLength={600} dir="auto" readOnly={thinking} onChange={typed} aria-invalid={trouble === "invalid" || trouble === "unclear"} aria-describedby="untangle-status" placeholder="Customers book by phone, and we write it in a notebook only one of us can read..." />
        <input ref={trap} className="bp-trap" name="blank" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <svg className="bp-thread" viewBox="0 0 1000 260" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path ref={path} d={thread(0.6, 0)} /></svg>
        <div className="bp-ask">
          <button className="bp-btn" type="submit" aria-disabled={thinking}>{thinking ? "Untangling..." : "Untangle it"}</button>
          <p id="untangle-status" role="status">
            {thinking && "Looking for the end of the thread."}
            {!thinking && !trouble && !answer && "An AI reads what you type, so leave out names and private details."}
            {answer && "Here's the thread, pulled straight."}
            {trouble === "invalid" && "Write a little more: what do you do by hand, and how often?"}
            {trouble === "unclear" && "There's no knot in that one. Say what's slow, messy or done by hand."}
            {trouble === "limit" && <>That&apos;s all the untangling for today. <a href="#contact" onClick={carry}>Send it to me</a> and I&apos;ll look at it myself.</>}
            {trouble === "failed" && <>The untangler is stuck right now. <a href="#contact" onClick={carry}>Send it to me</a> and I&apos;ll look at it myself.</>}
          </p>
        </div>
      </form>
      {answer && (
        <div className="bp-pulled" dir="auto">
          <div><h3>The knot</h3><p>{answer.knot}</p></div>
          <div><h3>What I could build</h3><p>{answer.build}</p></div>
          <div><h3>Where to start</h3><p>{answer.first}</p></div>
          <div className="bp-next">
            <a className="bp-btn" href="#contact" onClick={carry}>Send this to me</a>
            <p>This is an AI&apos;s first guess. Send it over and you&apos;ll hear what I think.</p>
          </div>
        </div>
      )}
    </section>
  );
}
