"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BELT, HERO_BELT, LANE, Parcel, RACK, RAMP_DEG, WorldBack, WorldFront } from "./World";
import "./order.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const DEFAULT_NAME = "CURIOUS VISITOR";
const ORDER_ID = "0001";

/** `from`: timeline time the step starts. `still`: the frame shown for it under reduced motion. */
const STEPS = [
  { from: 0, still: 0.7 },
  { from: 2.5, still: 3.2 },
  { from: 4.3, still: 5.3 },
  { from: 5.7, still: 6.95 },
  { from: 7.6, still: 9 },
  { from: 9.3, still: 10.8 },
];
const END = 10.8;

const COPY = [
  { title: "Your order lands", body: "Order processing and dispatch for multi-channel e-commerce: courier booking, return tracking and live inventory across city fulfilment hubs." },
  { title: "Scanned", body: "One scan ties the box to its order. From here the parcel and its record move together." },
  { title: "Sorted", body: "The order goes to the right city hub, and inventory is kept in sync as it moves." },
  { title: "Courier assigned", body: "Booking runs through the courier's API, so the handover is automatic." },
  { title: "Out for delivery", body: "Dispatched, and still tracked in case it comes back. This prototype ends here. Next stop: WashWell, Dubai." },
];

function systemAt(step: number, name: string) {
  return [
    { request: `POST /orders { customer: ${JSON.stringify(name)} }`, queue: "order.created", write: `INSERT orders #${ORDER_ID} status = pending` },
    { request: `POST /orders/${ORDER_ID}/scan`, queue: "order.confirmed", write: `UPDATE orders #${ORDER_ID} status = confirmed` },
    { request: `POST /orders/${ORDER_ID}/route { hub: "LHE" }`, queue: "inventory.sync", write: "UPDATE inventory hub = LHE, qty-1" },
    { request: `POST courier-api/bookings { order: ${ORDER_ID} }`, queue: "courier.booked", write: `INSERT shipments #${ORDER_ID} status = booked` },
    { request: `POST /webhooks/courier { order: ${ORDER_ID} }`, queue: "order.dispatched", write: `UPDATE orders #${ORDER_ID} status = dispatched` },
  ][step];
}

export function FollowTheOrder() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const parcel = useRef<HTMLDivElement>(null);
  const dropParcel = useRef<() => void>(() => {});

  const [draft, setDraft] = useState("");
  const [name, setName] = useState(DEFAULT_NAME);
  const [placed, setPlaced] = useState(false);
  const [step, setStep] = useState(0);
  const [system, setSystem] = useState(false);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const $ = gsap.utils.selector(root);

      // Scroll moves these numbers; render() turns them into transforms.
      const s = { x: 0, y: HERO_BELT, rot: 0, squash: 0, camX: 0, camY: 0 /* 0 hero, 1 warehouse */, scrollDrop: 0, orderDrop: 0, scan: 0, arm: 0 };
      const treads = $("[data-tread]");
      const [convoy, arm, scooter, beam, read, idle, stamp] =
        ["convoy", "arm", "scooter", "beam", "read", "idle", "stamp"].map((k) => $(`[data-${k}]`)[0]);
      let u = 1, focus = 0, warehouseTop = 0;

      const measure = () => {
        const { clientWidth: w, clientHeight: h } = stage.current!;
        u = h / 1000;
        focus = w * (w < 768 ? 0.5 : 0.68);
        warehouseTop = w < 768 ? 860 : 920; // phones sit the belt lower, under the panel
      };
      const render = () => {
        // A typed order drops on submit; otherwise the first scroll drops a default one.
        const y = s.y - (1 - Math.max(s.scrollDrop, s.orderDrop)) * 1100;
        world.current!.style.transform = `translate3d(${focus - s.camX * u}px, ${-s.camY * warehouseTop * u}px, 0)`;
        parcel.current!.style.transform =
          `translate3d(${s.x * u}px, ${y * u}px, 0) rotate(${s.rot}deg) scale(${1 + s.squash * 0.12}, ${1 - s.squash * 0.16})`;
        const tread = `translate3d(${(s.x % 40) * u}px, 0, 0)`;
        for (const t of treads) t.style.transform = tread;
        convoy.style.transform = `translate3d(${Math.min(s.x, 640) * u}px, 0, 0)`;
        scooter.style.transform = `translate3d(${Math.max(0, s.x - 2560) * u}px, 0, 0)`;
        arm.style.transform = `rotate(${s.arm * RAMP_DEG}deg)`;
        beam.style.transform = `translate3d(0, ${s.scan * 190 * u}px, 0)`;
        beam.style.opacity = s.scan > 0 && s.scan < 1 ? "1" : "0";
        const scanned = s.scan > 0.6;
        read.style.opacity = stamp.style.opacity = scanned ? "1" : "0";
        idle.style.opacity = scanned ? "0" : "1";
      };
      arm.style.transformOrigin = "0 50%";

      const tl = gsap.timeline({ paused: true, defaults: { ease: "none" }, onUpdate: render });
      // Hero: drop, then ride to the end of the belt
      tl.to(s, { scrollDrop: 1, duration: 0.5, ease: "power2.in" }, 0)
        .to("[data-hero]", { autoAlpha: 0, yPercent: -12, duration: 0.8 }, 0.9)
        .to(s, { x: 640, duration: 1.3, ease: "power1.in" }, 0.6)
        .to(s, { camX: 700, duration: 1.7, ease: "sine.inOut" }, 0.7)
        // Down the shaft into the warehouse
        .to(s, { x: 820, duration: 0.6, ease: "power1.out" }, 1.9)
        .to(s, { y: BELT, duration: 0.6, ease: "power2.in" }, 1.9)
        .to(s, { rot: 16, duration: 0.25 }, 1.9)
        .to(s, { rot: 0, duration: 0.3 }, 2.2)
        .to(s, { camY: 1, duration: 0.8, ease: "sine.inOut" }, 1.8)
        .to(s, { squash: 1, duration: 0.08 }, 2.5)
        .to(s, { squash: 0, duration: 0.15 }, 2.58)
        .fromTo("[data-panel]", { autoAlpha: 0, yPercent: -8 }, { autoAlpha: 1, yPercent: 0, duration: 0.3 }, 2.45)
        // Slow stretch: time to read the project
        .to(s, { x: 1040, camX: 1000, duration: 1.7 }, 2.7)
        .to(s, { x: 1300, camX: 1290, duration: 0.5, ease: "sine.out" }, 4.4)
        .to(s, { scan: 1, duration: 0.7 }, 4.9)
        // Sorter
        .to(s, { x: 1720, duration: 0.8, ease: "sine.in" }, 5.7)
        .to(s, { arm: 1, duration: 0.3, ease: "power2.out" }, 6.05)
        .to(s, { camX: 1960, duration: 1.7, ease: "sine.inOut" }, 5.75)
        .to(s, { rot: RAMP_DEG, duration: 0.1 }, 6.45)
        .to(s, { x: 2060, y: LANE, duration: 0.7 }, 6.5)
        .to(s, { rot: 0, duration: 0.1 }, 7.15)
        .fromTo("[data-hub]", { opacity: 0 }, { opacity: 1, duration: 0.1 }, 6.1)
        // Courier
        .to(s, { x: 2430, duration: 0.7 }, 7.2)
        .to(s, { camX: 2600, duration: 1.1, ease: "sine.inOut" }, 7.45)
        .to(s, { x: 2560, duration: 0.35 }, 7.9)
        .to(s, { y: RACK, duration: 0.35, ease: "back.in(3)" }, 7.9)
        .fromTo("[data-assigned]", { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, 8.35)
        .to("[data-assigned]", { autoAlpha: 0, duration: 0.15 }, 9.2)
        .to(s, { x: 3080, duration: 1.1, ease: "power1.in" }, 9.3)
        .to(s, { camX: 3110, duration: 1.1, ease: "sine.inOut" }, 9.3);
      // Each database write lands as its station finishes
      [2.55, 5.4, 6.9, 8.3, 9.9].forEach((at, i) => {
        tl.fromTo(`[data-write="${i}"]`, { scaleY: 0 }, { scaleY: 1, duration: 0.2 }, at)
          .fromTo(`[data-row="${i}"]`, { opacity: 0 }, { opacity: 1, duration: 0.1 }, at + 0.2);
      });
      tl.set({}, {}, END);

      const sync = (time: number) => setStep(STEPS.findLastIndex((k) => time >= k.from));
      const trigger = {
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onRefresh: () => { measure(); render(); },
      };
      measure();
      if (reduced) {
        // No travel: cut between stills, one per step.
        const cut = (progress: number) => {
          const i = STEPS.findLastIndex((k) => progress * END >= k.from);
          tl.time(STEPS[i].still);
          render();
          setStep(i);
        };
        ScrollTrigger.create({ ...trigger, onUpdate: (self) => cut(self.progress) });
        cut(0);
      } else {
        tl.eventCallback("onUpdate", () => { render(); sync(tl.time()); });
        // Lenis already smooths the wheel; touch gets a little damping of its own.
        ScrollTrigger.create({ ...trigger, animation: tl, scrub: coarse ? 0.4 : true });
        render();
      }

      dropParcel.current = () => {
        if (reduced) return;
        gsap.killTweensOf(s, "orderDrop,squash");
        gsap.fromTo(s, { orderDrop: 0 }, { orderDrop: 1, duration: 0.95, ease: "bounce.out", onUpdate: render });
      };
    },
    { scope: root },
  );

  function placeOrder(e: FormEvent) {
    e.preventDefault();
    setName(draft.trim().toUpperCase() || DEFAULT_NAME);
    setPlaced(true);
    (document.activeElement as HTMLElement | null)?.blur(); // closes the phone keyboard over the belt
    dropParcel.current();
  }

  const beat = Math.max(0, step - 1);
  const now = systemAt(beat, name);
  const systemView = system && step > 0;

  return (
    <section ref={root} className="relative h-[850svh] motion-reduce:h-[500svh]" aria-label="Follow the order">
      <div ref={stage} data-system={systemView} className="order-stage sticky top-0 h-svh overflow-hidden bg-[#370232]">
        <div ref={world} className="absolute left-0 top-0 will-change-transform" aria-hidden>
          <WorldBack />
          <div ref={parcel} className="absolute left-0 top-0 will-change-transform">
            <Parcel name={name} system={systemView} />
          </div>
          <WorldFront name={name} />
        </div>

        <div data-hero className="absolute inset-x-0 top-[13svh] mx-auto max-w-[94rem] px-6 md:top-[19svh] md:px-12">
          <h1 className="siglitos-pop-white max-w-[11ch] text-[clamp(2.4rem,min(6.4vw,11svh),7rem)] uppercase leading-[0.92]">
            Place an order. <span className="mt-[0.35em] block max-w-[17ch] text-[0.56em] leading-none">I&apos;ll show you what I build.</span>
          </h1>
          {/* No `name` attribute on the input: a submit before hydration must not put it in the URL. */}
          <form onSubmit={placeOrder} className="mt-6 max-w-md md:mt-9">
            <label htmlFor="order-name" className="font-mono text-xs uppercase tracking-[0.2em] text-[#D1B8CE]">
              Name on the parcel
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="order-name"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={24}
                autoComplete="given-name"
                placeholder="Your name"
                className="h-12 min-w-0 flex-1 rounded-[10px] border-2 border-[#140112] bg-[#F2EEE5] px-4 text-base text-[#370232] placeholder:text-[#744470] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FFD000]"
              />
              <button
                type="submit"
                className="h-12 shrink-0 rounded-[10px] border-2 border-[#140112] bg-[#FFD000] px-5 text-base font-bold text-[#370232] shadow-[0_5px_0_#140112] transition-transform active:translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#F2EEE5]"
              >
                Place order
              </button>
            </div>
            <p role="status" className="mt-4 text-sm text-[#F2EEE5]">
              {placed ? `Order placed for ${name}. Scroll to follow it.` : "Or just scroll. Your name never leaves this page."}
            </p>
          </form>
        </div>

        <div data-panel className="invisible absolute inset-x-3 top-[96px] md:left-12 md:right-auto md:top-[13svh] md:w-[min(36vw,34rem)]">
          <div className={`rounded-[20px] border-2 p-4 shadow-[6px_6px_0_#140112] transition-colors duration-500 md:p-6 ${system ? "border-[#744470] bg-[#370232] text-[#F2EEE5]" : "border-[#140112] bg-[#F2EEE5] text-[#370232]"}`}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-bold leading-tight md:text-base">InMind Order Management System</h2>
              <button
                type="button"
                role="switch"
                aria-checked={system}
                onClick={() => setSystem((v) => !v)}
                className="flex min-h-11 shrink-0 items-center gap-2 text-xs font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-current md:text-sm"
              >
                See the system
                <span className={`flex h-6 w-11 rounded-full border-2 p-0.5 ${system ? "border-[#FFD000] bg-[#FFD000]" : "border-[#370232]"}`}>
                  <span className={`h-4 w-4 rounded-full bg-[#370232] transition-transform ${system ? "translate-x-5" : ""}`} />
                </span>
              </button>
            </div>

            <div key={`${beat}-${system}`} className="order-swap">
              <h3 className="font-hobeaux mt-1 text-2xl uppercase leading-none md:mt-3 md:text-4xl">{COPY[beat].title}</h3>
              {system ? (
                <>
                  <dl className="mt-3 grid gap-1.5 font-mono text-[11px] leading-snug md:gap-2 md:text-[13px]">
                    {([["Request", now.request], ["Queue", now.queue], ["Database", now.write]] as const).map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[4.6rem_1fr] gap-2 rounded-lg bg-[#140112] px-3 py-1.5 md:grid-cols-[6rem_1fr] md:py-3">
                        <dt className="text-[#D1B8CE]">{k}</dt>
                        <dd className="break-words">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2 text-[11px] text-[#D1B8CE] md:text-xs">Illustrative data for your parcel, not the production API.</p>
                </>
              ) : (
                <p className="mt-2 text-[13px] leading-snug md:mt-3 md:text-base md:leading-relaxed">{COPY[beat].body}</p>
              )}
            </div>

            {/* Kept mounted so scrolling back never reloads it */}
            <div className={beat === 0 && !system ? "mt-3 md:mt-4" : "hidden"}>
              <Image
                src="/projects/oms.jpg"
                alt="InMind order dashboard: order totals by status, filters, and a table of orders"
                width={1024}
                height={571}
                loading="eager"
                sizes="(min-width: 768px) 34rem, 100vw"
                className="w-full rounded-[10px] border-2 border-[#140112]"
              />
              <p className="mt-2 hidden font-mono text-xs text-[#744470] md:block">Next.js / TypeScript / PostgreSQL / Courier APIs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
