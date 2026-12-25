"use client";

import { useState } from "react";
import Image from "next/image";
import { Window } from "@/components/braces/Screens";

const INKS: [name: string, colour: string][] = [["Plum", "#370232"], ["Red", "#b3202a"], ["Green", "#1f5b3a"], ["Blue", "#1d3f91"]];
/** GSM, the weight of the cloth. CoAdvert's cotton bags run from 100 to 450. */
const CLOTHS: [name: string, gsm: number][] = [["Light", 100], ["Standard", 150], ["Heavy", 450]];
const AMOUNTS = ["500", "1,000", "5,000"];
const LONGEST = 24;

/** The largest size, in % of the bag's width, that keeps every word inside the printable part. */
const fit = (words: string[]) => Math.min(24, 62 / Math.max(...words.map((w) => [...w].reduce((em, c) => em + (/[mw@%]/i.test(c) ? 0.95 : 0.62), 0)), 0.62), 36 / Math.max(words.length, 1));

/** Design a cotton bag and see the request it makes. Nothing is sent and nothing leaves the page. */
export function BagMaker() {
  const [text, setText] = useState("Your name");
  const [ink, setInk] = useState(0);
  const [cloth, setCloth] = useState(1);
  const [amount, setAmount] = useState(AMOUNTS[0]);
  const [asked, setAsked] = useState(false);
  const words = text.trim().split(/\s+/).filter(Boolean);
  const change = (set: () => void) => { set(); setAsked(false); };
  const request = `${amount} cotton bags, ${CLOTHS[cloth][1]} GSM, ${words.length ? `“${words.join(" ")}” in ${INKS[ink][0].toLowerCase()}` : "no print"}.`;

  return (
    <Window title="CoAdvert, in miniature" className="bw-desk bw-bag">
      <div className="bw-bag-view">
        <Image src="/work/coadvert-blank-bag.webp" alt="A natural cotton bag from CoAdvert" width={760} height={995} sizes="(max-width: 820px) 70vw, 28vw" />
        <p aria-hidden="true" style={{ color: INKS[ink][1], fontSize: `${fit(words)}cqw` }}>{words.map((w, i) => <span key={i}>{w}</span>)}</p>
      </div>
      <div className="bw-bag-form">
        <label>Print on the bag
          <input type="text" value={text} maxLength={LONGEST} autoComplete="off" onChange={(e) => change(() => setText(e.target.value))} />
        </label>
        <fieldset className="bw-inks">
          <legend>Ink</legend>
          {INKS.map(([name, colour], i) => <label key={name}><input type="radio" name="bw-ink" aria-label={name} checked={ink === i} onChange={() => change(() => setInk(i))} style={{ backgroundColor: colour }} /></label>)}
        </fieldset>
        <label>Cloth
          <select value={cloth} onChange={(e) => change(() => setCloth(+e.target.value))}>{CLOTHS.map(([name, gsm], i) => <option key={gsm} value={i}>{name}, {gsm} GSM</option>)}</select>
        </label>
        <label>How many
          <select value={amount} onChange={(e) => change(() => setAmount(e.target.value))}>{AMOUNTS.map((n) => <option key={n}>{n}</option>)}</select>
        </label>
        <button type="button" onClick={() => setAsked(true)}>Ask for a quote</button>
        <p role="status">{asked ? <><b>{request}</b> On the real site, this is what the sales team would get.</> : "Design your bag, then ask."}</p>
      </div>
    </Window>
  );
}
