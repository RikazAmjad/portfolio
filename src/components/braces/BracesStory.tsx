"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SiExpress, SiInertia, SiLaravel, SiMongodb, SiNextdotjs, SiPostgresql, SiReact, SiRedis, SiSupabase, SiTailwindcss, SiTypescript } from "react-icons/si";
import { LiquidMercuryCanvas } from "@/components/ui/liquid-mercury-canvas";
import { BuildScenes } from "./BuildScenes";
import { Foot, Ribbon, Untangle, Write } from "./MoreSections";
import { Phone } from "./Screens";
import "./braces.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* The statement, phrase by phrase. A shape sits in the sentence and then floods the screen. */
const PHRASES: { text: string; shape?: "burst" | "spark" }[] = [
  { text: "Somewhere, someone", shape: "burst" }, { text: "is doing a slow job" }, { text: "by hand.", shape: "spark" }, { text: "I build the software" }, { text: "that ends it." },
];
type VoxelName = "computer" | "code" | "pin" | "hourglass" | "hand" | "coffee" | "bolt" | "tick";
/* Which object goes with which phrase: its corner, the phrase it arrives on and the phrase it leaves on. */
const PROPS: [name: VoxelName, corner: string, enter: number, leave?: number][] = [
  ["pin", "is-tl", 0, 2], ["hourglass", "is-br", 1, 3], ["hand", "is-tl", 2, 3], ["coffee", "is-tl", 3, 4], ["bolt", "is-br", 3], ["tick", "is-tl", 4],
];
const PATH = [
  ["April 2024", "My first internship, at Websquads."],
  ["July 2024", "Frontend intern at Snow Dream Studios."],
  ["Feb 2025", "Intern at MilestoneZero."],
  ["May 2025", "They hired me full time."],
  ["Today", "Building for my job and for clients of my own."],
];
const TOOLS = [
  ["Next.js", SiNextdotjs], ["React", SiReact], ["Express", SiExpress], ["MongoDB", SiMongodb], ["Redis", SiRedis], ["Laravel", SiLaravel],
  ["Inertia", SiInertia], ["Supabase", SiSupabase], ["Tailwind", SiTailwindcss], ["TypeScript", SiTypescript], ["PostgreSQL", SiPostgresql],
] as const;

type Work = { name: string; was?: string; now: string; url?: string; site: string; shot: string; size: [number, number]; alt: string; phones?: [string, string][]; details?: [src: string, w: number, h: number, share: number][]; bg: string; light?: boolean };
const WORK: Work[] = [
  {
    name: "InMind", was: "Orders lived on paper and in Excel, the team ran on WhatsApp, and couriers meant jumping between tabs.",
    now: "Now orders, team and couriers are handled on one screen. I work on it at my job.",
    site: "InMind orders", shot: "/projects/oms.jpg", size: [1024, 571], alt: "InMind order management dashboard", bg: "#5A1653",
    details: [["inmind-orders", 620, 282, 50], ["inmind-counts", 704, 216, 44]],
  },
  {
    name: "WashWell", was: "Busy people in the UAE needed someone to collect, dry clean and return their clothes.",
    now: "Now they fill in the details, set a pickup spot, and a rider brings everything back clean.", url: "https://washwell.ae/",
    site: "washwell.ae", shot: "/work/washwell.webp", size: [1440, 900], alt: "WashWell website home page", bg: "#FFD000", light: true,
    phones: [["washwell-home", "WashWell home page on a phone"], ["washwell-book", "WashWell pickup booking form on a phone"]],
  },
  {
    name: "Madina Bites", was: "Everyone had to come to the restaurant just to see the menu and order.",
    now: "Now they order from home or the office, pay online if they like, and a rider brings it.", url: "https://madinabites.com/",
    site: "madinabites.com", shot: "/work/madinabites.webp", size: [1440, 900], alt: "Madina Bites online menu", bg: "#F2EEE5", light: true,
    phones: [["madinabites-menu", "Madina Bites menu on a phone"], ["madinabites-dish", "Madina Bites dish page on a phone"]],
  },
  {
    name: "CoAdvert", now: "A Swedish family business making bags, caps and textiles. Buyers browse the catalogue and ask for a quote online.", url: "https://www.coadvert.com/",
    site: "coadvert.com", shot: "/work/coadvert.webp", size: [1440, 900], alt: "CoAdvert website home page", bg: "#744470",
    phones: [["coadvert-home", "CoAdvert home page on a phone"], ["coadvert-catalogue", "CoAdvert product catalogue on a phone"]],
  },
];

/** Text split for animation, still read as one sentence. */
function Split({ text, by }: { text: string; by: "word" | "letter" }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((w, i) => [
          i ? " " : null,
          <span key={i} className="bp-piece" data-piece={by === "word" ? "" : undefined}>
            {by === "word" ? w : [...w].map((c, j) => <span key={j} className="bp-piece" data-piece>{c}</span>)}
          </span>,
        ])}
      </span>
    </>
  );
}

/** An object built from small blocks, rendered to a picture (own work). */
function Voxel({ name }: { name: VoxelName }) {
  return <Image src={`/vox/${name}.webp`} alt="" width={600} height={600} unoptimized className="bp-voxel" />;
}

/** A loose object. `drift` is how far it moves against the scroll. */
function Loose({ drift, className, name }: { drift?: number; className: string; name: VoxelName }) {
  return (
    <div className={`bp-loose ${className}`} data-drift={drift}>
      <div data-lean><Voxel name={name} /></div>
    </div>
  );
}

export function BracesStory() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      el.dataset.ready = "";
      const all = (s: string, from: Element = el) => gsap.utils.toArray<HTMLElement>(s, from);
      const one = (s: string, from: Element = el) => from.querySelector<HTMLElement>(s)!;

      // The logo steps aside while you read down, and comes back on its own plate when you scroll up.
      let last = scrollY;
      const nav = () => {
        el.dataset.nav = scrollY < innerHeight * 0.3 ? "top" : scrollY > last ? "down" : scrollY < last ? "up" : el.dataset.nav ?? "down";
        last = scrollY;
      };
      nav();
      window.addEventListener("scroll", nav, { passive: true });
      const live = all("[data-live]").map((n) => ScrollTrigger.create({ trigger: n, start: "top bottom", end: "bottom top", toggleClass: "is-live" }));
      const stop = () => { window.removeEventListener("scroll", nav); live.forEach((s) => s.kill()); };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        all(".bp-date").forEach((d) => d.style.setProperty("--fill", "104%"));
        return stop;
      }

      /* Hero: the letters stand up, I drop onto them, they feel it. */
      const letters = all("h1 [data-piece]");
      const mid = (letters.length - 1) / 2;
      gsap.set(letters, { transformOrigin: "50% 100%" });
      const intro = gsap.timeline({ paused: true })
        .from(letters, { yPercent: 130, rotation: (i) => (i - mid) * 3, opacity: 0, stagger: 0.028, duration: 0.7, ease: "back.out(1.7)" })
        .from(".bp-me", { y: () => -innerHeight * 1.1, rotation: -14, duration: 0.75, ease: "power3.in" }, 0.45)
        .to(letters, { scaleY: (i) => 0.62 + Math.min(0.3, Math.abs(i - mid) * 0.035), duration: 0.1, ease: "power1.out" }, 1.18)
        .to(letters, { scaleY: 1, duration: 0.9, ease: "elastic.out(1.1,.35)", stagger: { each: 0.018, from: "center" } }, 1.28)
        .to(".bp-me", { scaleY: 0.955, transformOrigin: "50% 100%", duration: 0.1 }, 1.18)
        .to(".bp-me", { scaleY: 1, duration: 0.7, ease: "elastic.out(1,.4)" }, 1.28)
        .from(".bp-top [data-lean]", { scale: 0, rotation: -18, stagger: 0.14, duration: 0.7, ease: "back.out(1.8)" }, 1.2)
        .from(".bp-foot > *", { opacity: 0, duration: 0.5 }, 1.45);
      // Hold it until both halves of me have decoded, so the hand never arrives without the body.
      Promise.allSettled(gsap.utils.toArray<HTMLImageElement>(".bp-me img", el).map((i) => i.decode())).then(() => intro.play());
      gsap.to(".bp-line", { yPercent: -24, ease: "none", scrollTrigger: { trigger: ".bp-top", start: "top top", end: "bottom top", scrub: true } });

      /* Depth: loose objects drift at their own speed and lean toward the cursor. */
      all("[data-drift]").forEach((n) => {
        const d = Number(n.dataset.drift);
        const top = n.closest(".bp-top");
        const box = top ?? n.closest("article, section")!;
        gsap.fromTo(n, { y: () => (top ? 0 : innerHeight * 0.32 * d) }, {
          y: () => -innerHeight * 0.5 * Math.abs(d), ease: "none",
          scrollTrigger: { trigger: box, start: top ? "top top" : "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        });
      });
      const leans = all("[data-lean]").map((n, i) => ({
        x: gsap.quickTo(n, "x", { duration: 0.9, ease: "power3" }), y: gsap.quickTo(n, "y", { duration: 0.9, ease: "power3" }), m: 22 + (i % 3) * 16,
      }));
      const lean = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        leans.forEach((l) => { l.x((e.clientX / innerWidth - 0.5) * l.m); l.y((e.clientY / innerHeight - 0.5) * l.m); });
      };
      window.addEventListener("pointermove", lean, { passive: true });

      /* The statement: each phrase arrives big, then drops into its place in the sentence. Shapes flood the colour, objects change with the words. */
      const why = one(".bp-why");
      const line = one("h2", why);
      const phrases = all("[data-phrase]", line).map((p) => all("[data-w]", p));
      const pose = new Map<Element, { x: number; y: number; scale: number }>();
      const middle = (n: HTMLElement) => ({ x: n.offsetLeft + n.offsetWidth / 2 - line.offsetWidth / 2, y: n.offsetTop + n.offsetHeight / 2 - line.offsetHeight / 2 });
      // Set each phrase on one to three centred rows, whichever makes it biggest.
      const compose = () => {
        const em = parseFloat(getComputedStyle(line).fontSize);
        const gap = em * 0.24;
        const span = (row: HTMLElement[]) => row.reduce((w, n) => w + n.offsetWidth + gap, -gap);
        phrases.forEach((words) => {
          const total = span(words);
          const best = [1, 2, 3].map((n) => {
            const rows: HTMLElement[][] = [[]];
            words.forEach((w) => {
              const row = rows[rows.length - 1];
              if (row.length && rows.length < n && span([...row, w]) > (total / n) * 1.12) rows.push([w]); else row.push(w);
            });
            return { rows, scale: Math.min((innerWidth * 0.88) / Math.max(...rows.map(span)), (innerHeight * 0.5) / (rows.length * em), 2.4) };
          }).reduce((a, b) => (b.scale > a.scale * 1.05 ? b : a));
          best.rows.forEach((row, i) => {
            let x = -span(row) / 2;
            row.forEach((w) => {
              const c = middle(w);
              pose.set(w, { x: (x + w.offsetWidth / 2) * best.scale - c.x, y: (i - (best.rows.length - 1) / 2) * em * best.scale - c.y, scale: best.scale });
              x += w.offsetWidth + gap;
            });
          });
        });
      };
      compose();
      ScrollTrigger.addEventListener("refreshInit", compose);

      const STEP = 2.1;
      const cover = () => (Math.hypot(innerWidth, innerHeight) / (Math.max(innerWidth, innerHeight) * 0.076)) * 1.06;
      const t = gsap.timeline({
        scrollTrigger: { trigger: why, start: "top top", end: "+=430%", pin: true, refreshPriority: 1, scrub: 0.6, invalidateOnRefresh: true },
      });
      // Its own colour, so rewinding does not pick up the plum the sentence turns later.
      gsap.set(phrases[0], { color: "#F2EEE5" });
      const shapes = all(".bp-shape");
      phrases.forEach((words, k) => {
        const s = k * STEP;
        const before: HTMLElement[] = [...phrases.slice(0, k).flat(), ...shapes.slice(0, k < 3 ? 1 : 2)];
        if (k) {
          t.fromTo(words.flatMap((w) => all("[data-c]", w)), { yPercent: 125 }, { yPercent: 0, duration: 0.45, stagger: { amount: 0.4 }, ease: "power3.out" }, s)
            // Solid tints, switched at once: see-through plum over yellow looks golden.
            .set(before, { color: k < 3 ? "#FFE680" : "#DDD2DA" }, s)
            .set(before, { color: "#370232" }, s + 1.5);
        }
        t.fromTo(words, { x: (_, w) => pose.get(w)!.x, y: (_, w) => pose.get(w)!.y, scale: (_, w) => pose.get(w)!.scale }, { x: 0, y: 0, scale: 1, duration: 0.65, stagger: 0.03, ease: "power3.inOut" }, s + 1.15);
      });
      shapes.forEach((shape, k) => {
        const s = [1, 3][k] * STEP;
        const from = () => middle(shape);
        t.fromTo(shape, { scale: 0 }, { scale: 1, duration: 0.35, ease: "back.out(2)" }, s - 0.55)
          .fromTo(all(".bp-flood")[k], { scale: 0, x: () => from().x, y: () => from().y }, { scale: cover, x: 0, y: 0, rotation: 70, duration: 0.75, ease: "power2.in" }, s - 0.5);
      });
      t.set([line, shapes[1]], { color: "#370232" }, STEP - 0.02);
      PROPS.forEach(([, , enter, leave], k) => {
        const n = all("[data-prop]")[k];
        t.fromTo(n, { autoAlpha: 0, scale: 0, rotation: k % 2 ? 60 : -60 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)", immediateRender: true }, enter * STEP + (enter ? 0.15 : 0));
        if (leave) t.to(n, { autoAlpha: 0, scale: 0, rotation: k % 2 ? -40 : 40, duration: 0.35, ease: "power2.in" }, leave * STEP - 0.25);
      });
      t.to({}, { duration: 0.9 });
      gsap.from(".bp-why [data-stay]", { scale: 0, rotation: -50, duration: 0.8, stagger: 0.12, ease: "back.out(1.6)", scrollTrigger: { trigger: why, start: "top 45%", toggleActions: "play none none reverse" } });

      /* About, dates, tools */
      gsap.from(".bp-about h2 [data-piece]", { yPercent: 110, rotation: 8, opacity: 0, stagger: 0.05, ease: "back.out(1.5)", duration: 0.7, scrollTrigger: { trigger: ".bp-about h2", start: "top 82%" } });
      gsap.from(".bp-desk > img", { xPercent: 22, ease: "none", scrollTrigger: { trigger: ".bp-desk", start: "top bottom", end: "bottom bottom", scrub: 0.5 } });
      all(".bp-date").forEach((d) => gsap.fromTo(d, { "--fill": "0%" }, { "--fill": "104%", ease: "none", scrollTrigger: { trigger: d, start: "top 88%", end: "top 46%", scrub: 0.4 } }));
      gsap.fromTo(".bp-tools ul", { xPercent: 0 }, { xPercent: -50, ease: "none", scrollTrigger: { trigger: ".bp-tools", start: "top bottom", end: "bottom top", scrub: 0.5 } });

      /* The line I work by: words ink in as you read, and each picture drops into its place in the sentence. */
      const read = gsap.timeline({ scrollTrigger: { trigger: ".bp-knots", start: "top 60%", end: "bottom 85%", scrub: 0.5 } });
      all(".bp-knots :is([data-word], [data-inline])").forEach((n, i) => (n.matches("[data-word]")
        ? read.from(n, { opacity: 0.16, duration: 1 }, i * 0.5)
        : read.from(n, { scale: 0, rotation: i % 2 ? 40 : -40, duration: 2, ease: "back.out(2)" }, i * 0.5 - 0.5)));

      gsap.fromTo(".bp-ribbon svg", { xPercent: 0 }, { xPercent: -36, ease: "none", scrollTrigger: { trigger: ".bp-ribbon", start: "top bottom", end: "bottom top", scrub: 0.5 } });

      /* Work: each card slides over the last */
      gsap.from(".bp-work > h2", { xPercent: -35, ease: "none", scrollTrigger: { trigger: ".bp-work", start: "top bottom", end: "top 10%", scrub: 0.4 } });
      all(".bp-card").forEach((c, i, cards) => {
        all(".bp-phone", c).forEach((n, k) => gsap.from(n, { yPercent: 70 + k * 45, rotation: k ? 16 : -16, ease: "none", scrollTrigger: { trigger: c, start: "top 70%", end: "top top", scrub: 0.4 } }));
        gsap.from(one("figure", c), { rotation: i % 2 ? -9 : 9, yPercent: 34, scale: 0.86, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "top top", scrub: 0.4 } });
        if (cards[i + 1]) gsap.to(c, { scale: 0.9, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top", scrub: true } });
      });

      /* Contact */
      gsap.from(".bp-contact h2 [data-piece]", { yPercent: 120, rotation: -9, opacity: 0, stagger: 0.06, duration: 0.8, ease: "back.out(1.6)", scrollTrigger: { trigger: ".bp-contact", start: "top 45%" } });
      gsap.from(".bp-stand", { yPercent: 70, ease: "power2.out", scrollTrigger: { trigger: ".bp-contact", start: "top 70%", end: "top top", scrub: 0.5 } });

      // The page can't scroll past the ending, so play this once it is in view instead of tying it to the scroll.
      gsap.from(".bp-mail [data-c]", { yPercent: 60, rotation: 10, opacity: 0, stagger: 0.025, duration: 0.7, ease: "back.out(1.8)", scrollTrigger: { trigger: ".bp-mail", start: "top 92%" } });

      // BuildScenes pins first (child effects run first) but sits lower, so measure the statement before it.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      document.fonts.ready.then(() => ScrollTrigger.refresh());
      return () => { stop(); window.removeEventListener("pointermove", lean); ScrollTrigger.removeEventListener("refreshInit", compose); };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="bp">
      <section className="bp-top" data-live>
        <Loose drift={-0.35} className="is-hero-1" name="code" />
        <Loose drift={-0.6} className="is-hero-2" name="bolt" />
        <Loose drift={-0.2} className="is-hero-3" name="computer" />
        <div className="bp-line">
          <div className="bp-me">
            <Image src="/character/lie-hand.webp" alt="" width={1500} height={852} unoptimized preload className="bp-layer bp-hand" />
            <Image src="/character/lie-body.webp" alt="Rikaz lying back with a coffee, waving" width={1500} height={852} unoptimized preload className="bp-layer" />
          </div>
          <h1><span><Split text="Relax." by="letter" /></span> <span><Split text="I'll build it." by="letter" /></span></h1>
        </div>
        <div className="bp-foot">
          <p>I&apos;m Rikaz, a full stack software engineer. Bring me the problem and I&apos;ll bring you the software that solves it.</p>
          <a className="bp-btn" href="#contact">Tell me the problem</a>
        </div>
      </section>

      <section className="bp-why" data-live>
        <i className="bp-flood is-burst" style={{ background: "#FFD000" }} />
        <i className="bp-flood is-spark" style={{ background: "#F2EEE5" }} />
        <div className="bp-prop is-bl"><div data-stay><div data-lean><Voxel name="computer" /></div></div></div>
        <div className="bp-prop is-tr"><div data-stay><div data-lean><Voxel name="code" /></div></div></div>
        {PROPS.map(([name, corner, , leave]) => (
          <div key={name} className={`bp-prop ${corner}`} data-leaves={leave}><div data-prop><div data-lean><Voxel name={name} /></div></div></div>
        ))}
        <h2>
          <span className="sr-only">{PHRASES.map((p) => p.text).join(" ")}</span>
          <span aria-hidden="true">
            {PHRASES.map(({ text, shape }) => (
              <span key={text} data-phrase>
                {text.split(" ").map((w, i, { length }) => {
                  const word = <span className="bp-w" data-w>{[...w].map((c, j) => <span key={j} className="bp-piece" data-c>{c}</span>)}</span>;
                  return <Fragment key={w}>{shape && i === length - 1 ? <span className="whitespace-nowrap">{word} <i className="bp-shape"><i className={`is-${shape}`} /></i></span> : word}{" "}</Fragment>;
                })}
              </span>
            ))}
          </span>
        </h2>
      </section>

      <section className="bp-about" id="about">
        <h2><Split text="I do the front, the back and everything between." by="word" /></h2>
        <div className="bp-text">
          <p>Full stack means one person can take your problem all the way: the screens people touch, the server behind them, and the data underneath.</p>
          <p>Some of my work comes from my job. The rest comes from clients I went out and found, each with something slow, manual or scattered that needed fixing.</p>
        </div>
        <div className="bp-desk">
          <Image src="/character/desk.webp" alt="Rikaz working at his desk with a laptop, a big monitor and a coffee" width={1300} height={1156} unoptimized />
        </div>
      </section>

      <section className="bp-path" id="path">
        <h2>How I got here</h2>
        <ol>
          {PATH.map(([when, what]) => (
            <li key={when}><b className="bp-date" data-text={when}>{when}</b><span>{what}</span></li>
          ))}
        </ol>
      </section>

      <Ribbon />
      <Untangle />

      <BuildScenes />

      <section className="bp-tools" aria-label="Tools I use">
        <ul>
          {[0, 1].flatMap((copy) => TOOLS.map(([name, Icon]) => (
            <li key={`${copy}${name}`} aria-hidden={copy ? true : undefined}><Icon aria-hidden="true" />{name}</li>
          )))}
        </ul>
      </section>

      <section className="bp-work" id="work">
        <h2>Selected work</h2>
        <p className="bp-picks">These are four picks, not the full list. The next problem doesn&apos;t have to look like any of them.</p>
        {WORK.map((w) => (
          <article key={w.name} className="bp-card" data-light={w.light ? "" : undefined} style={{ background: w.bg }}>
            <div>
              <h3>{w.name}</h3>
              {w.was && <p className="bp-was">{w.was}</p>}
              <p>{w.now}</p>
              {w.url && <a className="bp-btn" href={w.url} target="_blank" rel="noreferrer">Visit {w.name}</a>}
            </div>
            <div className="bp-shot">
              <figure className="bs-win">
                <div className="bs-bar"><i /><i /><i /><span>{w.site}</span></div>
                <Image src={w.shot} alt={w.alt} width={w.size[0]} height={w.size[1]} sizes="(max-width: 820px) 100vw, 60vw" />
              </figure>
              {w.phones?.map(([src, alt], i) => <div key={src} className="bp-phone" data-phone={i}><Phone src={src} alt={alt} /></div>)}
              {w.details?.map(([src, dw, dh, share], i) => (
                <div key={src} className="bp-phone bp-detail" data-phone={i} style={{ width: `${share}%` }}><Image src={`/work/${src}.webp`} alt="" width={dw} height={dh} unoptimized /></div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="bp-contact" id="contact" data-live>
        <LiquidMercuryCanvas />
        <div>
          <h2><Split text="So, what's slowing you down?" by="word" /></h2>
          <Write />
        </div>
        <div className="bp-stand">
          <Image src="/character/rikaz-body.webp" alt="Rikaz waving" width={592} height={1404} unoptimized className="bp-layer" />
          <Image src="/character/rikaz-arm.webp" alt="" width={592} height={1404} unoptimized className="bp-layer bp-arm" />
        </div>
      </section>
      <Foot />
    </div>
  );
}
