"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROJECTS } from "@/lib/projects";
import { liven } from "@/components/braces/liven";
import { Foot } from "@/components/braces/MoreSections";
import { Window } from "@/components/braces/Screens";
import { BagMaker } from "./BagMaker";
import { FoodTray } from "./FoodTray";
import { OrderDesk } from "./OrderDesk";
import { PickupPlanner } from "./PickupPlanner";
import "@/components/braces/braces.css";
import "./work.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Something to try, for the projects that have it. */
const DEMOS: Record<string, React.ComponentType> = { inmind: OrderDesk, washwell: PickupPlanner, "madina-bites": FoodTray, coadvert: BagMaker };
/** Where each scattered word starts: sideways (vw), down (vw), turn (deg). */
const MESS = [[34, 6, -14], [4, -5, 11], [22, 7, -8], [-3, -6, 9]];

export function ProjectStory({ slug }: { slug: string }) {
  const root = useRef<HTMLDivElement>(null);
  const project = PROJECTS.find((p) => p.slug === slug)!;
  const story = project.story!;
  const Demo = DEMOS[slug];
  const told = PROJECTS.filter((p) => p.story);
  const next = told[(told.indexOf(project) + 1) % told.length];

  useGSAP(() => {
    const el = root.current!;
    const stop = liven(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return stop;
    const vw = (n: number) => () => (innerWidth * n) / 100;

    gsap.from(".bw-top h1 span", { yPercent: 105, rotation: 6, stagger: 0.04, duration: 0.8, ease: "back.out(1.5)" });
    gsap.from(".bw-top figure", { y: () => innerHeight * 0.7, rotation: 10, duration: 1, delay: 0.15, ease: "power3.out" });
    gsap.to(".bw-screen", { yPercent: -10, rotation: 2.5, ease: "none", scrollTrigger: { trigger: ".bw-top", start: "top top", end: "bottom top", scrub: true } });

    // Four tools thrown about the page fall into one tidy list as you read.
    gsap.utils.toArray<HTMLElement>(".bw-mess li", el).forEach((n, i) => {
      const [x, y, r] = MESS[i % MESS.length];
      gsap.fromTo(n, { x: vw(x), y: vw(y), rotation: r }, { x: 0, y: 0, rotation: 0, ease: "power1.inOut", scrollTrigger: { trigger: ".bw-mess ul", start: "top 75%", end: "bottom 80%", scrub: 0.5, invalidateOnRefresh: true } });
    });
    gsap.utils.toArray<HTMLElement>(".bw-parts article > div", el).forEach((n, i) => {
      gsap.from(n, { rotation: i % 2 ? -7 : 7, yPercent: 22, ease: "none", scrollTrigger: { trigger: n.parentElement!, start: "top bottom", end: "top 25%", scrub: 0.4 } });
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return stop;
  }, { scope: root });

  return (
    <div ref={root} className="bp bw">
      <section className="bw-top" data-light={project.light ? "" : undefined} style={{ background: project.bg, "--n": project.name.length } as React.CSSProperties}>
        <h1 aria-label={project.name}>{[...project.name].map((c, i) => <span key={i} aria-hidden="true">{c === " " ? " " : c}</span>)}</h1>
        <div className="bw-intro">
          <p>{story.line}</p>
          <dl>{story.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          {project.url && <a className="bp-btn" href={project.url} target="_blank" rel="noreferrer">Visit {project.name}</a>}
        </div>
        <div className="bw-screen">
          <figure><Window title={project.site}><Image src={project.shot} alt={project.alt} width={project.size[0]} height={project.size[1]} preload sizes="(max-width: 820px) 100vw, 60vw" /></Window></figure>
        </div>
      </section>

      <section className="bw-mess">
        <h2>{story.before}</h2>
        <ul>{story.scattered.map(([thing, use]) => <li key={thing}><b>{thing}</b> <span>{use}</span></li>)}</ul>
      </section>

      <section className="bw-now">
        <div>
          <h2>{story.after}</h2>
          {Demo && <p>{story.tryIt}</p>}
        </div>
        {Demo && <Demo />}
      </section>

      <section className="bw-parts">
        {story.parts.map(([title, text], i) => {
          const [src, alt, w, h] = (story.pictures ?? project.details!)[i];
          return (
            <article key={title}>
              <div style={{ background: story.frame }}><Image src={`/work/${src}.webp`} alt={alt} width={w} height={h} sizes="(max-width: 820px) 90vw, 55vw" /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          );
        })}
        {story.also && <p className="bw-also">{story.also}</p>}
      </section>

      <section className="bw-mine">
        <h2>My part</h2>
        <p>{story.part}</p>
        <ul aria-label="Built with">{story.tools.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      <section className="bw-next">
        <h2>{next === project ? "Got something scattered too?" : <Link href={`/work/${next.slug}`} prefetch>Next, {next.name}</Link>}</h2>
        <p>
          <Link className="bp-btn" href="/#contact">Tell me the problem</Link>
          <Link className="bw-back" href="/#work">Back to selected work</Link>
        </p>
      </section>
      <Foot />
    </div>
  );
}
