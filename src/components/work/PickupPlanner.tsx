"use client";

import { useState } from "react";
import { Window } from "@/components/braces/Screens";

/** Clean and press prices in AED. shortcut: copied from washwell.ae/pricing in December 2026, update them when the site's list changes. */
const ITEMS: [name: string, price: number][] = [["Shirt", 12], ["Trousers", 14], ["Kandura", 17], ["Double bedsheet", 18]];
const DELIVERY = 7;
const MINIMUM = 30;
const WINDOWS = ["Today, within the hour", "Today, 5 to 8 PM", "Tomorrow morning"];
const STEPS = ["Booked", "Collected", "Cleaned", "Delivered"];
const NEXT = ["Book the pickup", "Rider collects it", "Clean and press it", "Bring it back"];
const START = [2, 0, 0, 0];

/** A working miniature of a WashWell pickup. It books nothing and nothing leaves the page. */
export function PickupPlanner() {
  const [bag, setBag] = useState(START);
  const [when, setWhen] = useState(WINDOWS[0]);
  const [step, setStep] = useState(0);
  const items = bag.reduce((sum, n, i) => sum + n * ITEMS[i][1], 0);
  const short = MINIMUM - items;
  const add = (at: number, by: number) => setBag((all) => all.map((n, i) => (i === at ? Math.min(20, Math.max(0, n + by)) : n)));

  const note = step
    ? [`Booked: ${when.toLowerCase()}. Nobody had to leave the house.`, "The bag is with the rider.", "Clean, pressed and ready to go back.", "Back at the door. The evening is still free."][step - 1]
    : short > 0 ? `Orders start at AED ${MINIMUM}. Add AED ${short} more.` : "Choose a time, then book it.";

  return (
    <Window title="WashWell, in miniature" className="bw-desk bw-pickup">
      <ol aria-label="Order progress">
        {STEPS.map((s, i) => <li key={s} data-done={i < step || undefined} aria-current={i === step - 1 ? "step" : undefined}>{s}</li>)}
      </ol>
      <ul>
        {ITEMS.map(([name, price], i) => (
          <li key={name}>
            <p><b>{name}</b><span>AED {price}</span></p>
            <button type="button" aria-label={`One ${name.toLowerCase()} less`} disabled={step > 0 || !bag[i]} onClick={() => add(i, -1)}>−</button>
            <output aria-label={`${name}, how many`}>{bag[i]}</output>
            <button type="button" aria-label={`One ${name.toLowerCase()} more`} disabled={step > 0 || bag[i] === 20} onClick={() => add(i, 1)}>+</button>
          </li>
        ))}
      </ul>
      <div className="bw-book">
        <label>Pickup time
          <select value={when} disabled={step > 0} onChange={(e) => setWhen(e.target.value)}>{WINDOWS.map((w) => <option key={w}>{w}</option>)}</select>
        </label>
        <p>AED {DELIVERY} delivery included<b>AED {items ? items + DELIVERY : 0}</b></p>
        <button type="button" aria-disabled={step === 4 || short > 0} onClick={() => { if (step < 4 && short <= 0) setStep(step + 1); }}>{NEXT[step] ?? "Done"}</button>
      </div>
      <div className="bw-note">
        <p role="status">{note}</p>
        <button type="button" onClick={() => { setBag(START); setWhen(WINDOWS[0]); setStep(0); }}>Start over</button>
      </div>
    </Window>
  );
}
