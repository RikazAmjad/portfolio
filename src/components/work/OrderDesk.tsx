"use client";

import { useState } from "react";
import { Window } from "@/components/braces/Screens";

const STAGES = ["Pending", "Confirmed", "Booked", "Dispatched", "Delivered"];
const NEXT = ["Confirm", "Book", "Dispatch", "Deliver"];
const COURIERS = ["TCS", "Leopards", "PostEx", "M&P"];
const ORDERS = [
  { id: 1042, item: "Desk lamp", city: "Lahore", stage: 0, courier: "" },
  { id: 1043, item: "Two mugs", city: "Karachi", stage: 0, courier: "" },
  { id: 1044, item: "Wool scarf", city: "Multan", stage: 1, courier: "" },
  { id: 1045, item: "Notebook set", city: "Islamabad", stage: 3, courier: "PostEx" },
];

/** A working miniature of the InMind order desk. Nothing here is real data and nothing leaves the page. */
export function OrderDesk() {
  const [orders, setOrders] = useState(ORDERS);
  const [note, setNote] = useState("Confirm an order to start.");
  const change = (id: number, to: Partial<(typeof ORDERS)[number]>) => setOrders((all) => all.map((o) => (o.id === id ? { ...o, ...to } : o)));

  const move = ({ id, stage, courier, city }: (typeof ORDERS)[number]) => {
    if (stage === 4) return;
    if (stage === 1 && !courier) return setNote(`Pick a courier for #${id} first.`);
    change(id, { stage: stage + 1 });
    setNote([`#${id} is confirmed. Pick a courier, then book it.`, `#${id} is booked with ${courier}.`, `#${id} is on its way to ${city}.`, `#${id} is delivered.`][stage]);
  };

  return (
    <Window title="InMind, in miniature" className="bw-desk">
      <dl>
        {STAGES.map((s, i) => <div key={s}><dt>{s}</dt><dd>{orders.filter((o) => o.stage === i).length}</dd></div>)}
      </dl>
      <ul>
        {orders.map((o) => (
          <li key={o.id}>
            <p><b>#{o.id}</b> {o.item}<span>{o.city}</span></p>
            <em data-stage={o.stage}>{STAGES[o.stage]}</em>
            <select aria-label={`Courier for order ${o.id}`} value={o.courier} disabled={o.stage > 1} onChange={(e) => change(o.id, { courier: e.target.value })}>
              <option value="">Courier</option>
              {COURIERS.map((c) => <option key={c}>{c}</option>)}
            </select>
            <button type="button" aria-disabled={o.stage === 4} aria-label={o.stage === 4 ? `Order ${o.id} is done` : `${NEXT[o.stage]} order ${o.id}`} onClick={() => move(o)}>{NEXT[o.stage] ?? "Done"}</button>
          </li>
        ))}
      </ul>
      <div className="bw-note">
        <p role="status">{orders.every((o) => o.stage === 4) ? "All delivered, and nobody opened a second tab." : note}</p>
        <button type="button" onClick={() => { setOrders(ORDERS); setNote("Confirm an order to start."); }}>Start over</button>
      </div>
    </Window>
  );
}
