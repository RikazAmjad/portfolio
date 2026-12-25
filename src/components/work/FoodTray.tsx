"use client";

import { useState } from "react";
import { Window } from "@/components/braces/Screens";

/** Prices in SR. shortcut: copied from madinabites.com in December 2026, update them when the menu changes. Order matches madinabites-tray.webp. */
const DISHES: [name: string, price: number][] = [["Paratha", 2], ["Channa", 10], ["Omelette", 6], ["Halwa", 5], ["Murgh Channa", 18], ["Haleem", 18]];
const NEXT = ["Send to the kitchen", "Food is ready", "Rider is at the door"];
const EMPTY = DISHES.map(() => 0);

/** A working miniature of ordering from Madina Bites. It orders nothing and nothing leaves the page. */
export function FoodTray() {
  const [tray, setTray] = useState(EMPTY);
  const [online, setOnline] = useState(false);
  const [step, setStep] = useState(0);
  const total = tray.reduce((sum, n, i) => sum + n * DISHES[i][1], 0);
  const add = (at: number, by: number) => setTray((all) => all.map((n, i) => (i === at ? Math.min(9, Math.max(0, n + by)) : n)));

  const note = step
    ? [online ? "Paid online. The kitchen is cooking." : "The kitchen is cooking.", "The rider has your food.", online ? "Your food is here, and it's already paid for." : `Your food is here. That's ${total} SR in cash.`][step - 1]
    : total ? "Choose how to pay, then send it." : "Tap a dish to put it on the tray.";

  return (
    <Window title="Madina Bites, in miniature" className="bw-desk bw-tray">
      <ul>
        {DISHES.map(([name, price], i) => (
          <li key={name} data-on={tray[i] > 0 || undefined}>
            <button type="button" className="bw-dish" disabled={step > 0 || tray[i] === 9} aria-label={`Add ${name}, ${price} SR`} onClick={() => add(i, 1)}>
              <span style={{ backgroundPositionX: `${i * 20}%` }} />
              <b>{name}</b>{price} SR
            </button>
            {tray[i] > 0 && <button type="button" className="bw-less" disabled={step > 0} aria-label={`Take one ${name} off, ${tray[i]} on the tray`} onClick={() => add(i, -1)}>{tray[i]}{step === 0 && <i aria-hidden="true">−</i>}</button>}
          </li>
        ))}
      </ul>
      <div className="bw-book">
        <fieldset disabled={step > 0}>
          <legend>Pay with</legend>
          {["Cash", "Card online"].map((way, i) => <label key={way}><input type="radio" name="bw-pay" checked={online === !!i} onChange={() => setOnline(!!i)} />{way}</label>)}
        </fieldset>
        <p>Total<b>{total} SR</b></p>
        <button type="button" aria-disabled={step === 3 || !total} onClick={() => { if (step < 3 && total) setStep(step + 1); }}>{NEXT[step] ?? "Delivered"}</button>
      </div>
      <div className="bw-note">
        <p role="status">{note}</p>
        <button type="button" onClick={() => { setTray(EMPTY); setOnline(false); setStep(0); }}>Start over</button>
      </div>
    </Window>
  );
}
