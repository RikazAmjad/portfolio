"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Assistants, Booking, Connections, Dashboards, Payments, Servers, Sites, Store } from "./Screens";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SCENES = [
  { title: "Dashboards", text: "What sold, who's busy and what needs you, on one screen.", Art: Dashboards },
  { title: "Booking systems", text: "Clinics, courts, salons, rooms: people pick a time and it's theirs.", Art: Booking },
  { title: "Online stores", text: "Products, a cart and a checkout that stay open when you're closed.", Art: Store },
  { title: "Websites", text: "Fast, animated pages with their own character, on any screen.", Art: Sites },
  { title: "AI assistants", text: "Software that reads the paperwork and does the typing. You approve it.", Art: Assistants },
  { title: "Payments", text: "Card payments wired in, checked and matched to every order.", Art: Payments },
  { title: "Connections", text: "The tools you already use, finally talking to each other.", Art: Connections },
  { title: "Servers and data", text: "The part nobody sees: your data kept safe, tidy and quick to reach.", Art: Servers },
];

export function BuildScenes() {
  const root = useRef<HTMLElement>(null);
  const step = useRef<ScrollTrigger | null>(null);
  const shown = useRef(0);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      step.current = ScrollTrigger.create({
        trigger: "[data-pin]",
        start: "top top",
        end: "+=420%",
        pin: true,
        onUpdate: (s) => setActive(Math.min(SCENES.length - 1, Math.floor(s.progress * SCENES.length))),
      });
      // The whole picture tips toward the cursor, so its layers separate.
      const art = gsap.utils.toArray<HTMLElement>(".bs-art", root.current);
      const tip = art.map((a) => [gsap.quickTo(a, "rotationY", { duration: 0.8, ease: "power3" }), gsap.quickTo(a, "rotationX", { duration: 0.8, ease: "power3" })]);
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || !step.current?.isActive) return;
        tip.forEach(([y, x]) => { y((e.clientX / innerWidth - 0.5) * 16); x((0.5 - e.clientY / innerHeight) * 12); });
      };
      window.addEventListener("pointermove", move, { passive: true });
      return () => {
        step.current = null;
        window.removeEventListener("pointermove", move);
      };
    },
    { scope: root },
  );

  // The old picture drops back, the new one's parts fly in one after another.
  useGSAP(
    () => {
      const scenes = gsap.utils.toArray<HTMLElement>("[data-scene]", root.current);
      const from = scenes[shown.current];
      const to = scenes[active];
      if (from === to) return;
      shown.current = active;
      const pops = (el: HTMLElement) => el.querySelectorAll("[data-pop]");
      scenes.forEach((s) => {
        gsap.killTweensOf([s, ...pops(s)]);
        gsap.set(s, { autoAlpha: s === from || s === to ? 1 : 0, zIndex: s === to ? 1 : 0 });
      });
      if (!step.current) {
        gsap.set(from, { autoAlpha: 0 });
        return;
      }
      gsap.to(from, { autoAlpha: 0, duration: 0.2, ease: "none" });
      gsap.to(pops(from), { y: -40, scale: 0.9, duration: 0.22, ease: "power2.in" });
      gsap.fromTo(
        pops(to),
        { autoAlpha: 0, y: () => innerHeight * 0.32, scale: 0.7, rotation: (i) => (i % 2 ? 14 : -14) },
        { autoAlpha: 1, y: 0, scale: 1, rotation: 0, duration: 0.85, ease: "back.out(1.4)", stagger: 0.09, delay: 0.12 },
      );
    },
    { scope: root, dependencies: [active] },
  );

  const go = (i: number) => {
    const s = step.current;
    if (!s) return setActive(i);
    const y = s.start + ((s.end - s.start) * (i + 0.5)) / SCENES.length;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo(0, y);
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (i + move + SCENES.length) % SCENES.length;
    document.getElementById(`build-tab-${next}`)?.focus({ preventScroll: true });
    go(next);
  };

  return (
    <section ref={root} className="bp-build" id="build" aria-labelledby="build-title">
      <div className="bp-build-pin" data-pin>
        <div className="bp-list">
          <h2 id="build-title">What I can build for you</h2>
          <div role="tablist" aria-labelledby="build-title" aria-orientation="vertical">
            {SCENES.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                id={`build-tab-${i}`}
                aria-controls={`build-panel-${i}`}
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span>{s.title}</span>
              </button>
            ))}
          </div>
          <p className="bp-more">Something else that&apos;s slow, messy or done by hand? <a href="#contact">Bring it to me</a>.</p>
        </div>
        <div className="bp-panel" data-live>
          {SCENES.map(({ title, text, Art }, i) => (
            <div key={title} role="tabpanel" id={`build-panel-${i}`} aria-labelledby={`build-tab-${i}`} data-scene data-on={i === active || undefined} className="bp-scene" style={{ visibility: i ? "hidden" : undefined }}>
              <div className="bs-stage"><div className="bs-art"><Art /></div></div>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
