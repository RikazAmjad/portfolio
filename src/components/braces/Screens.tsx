import Image from "next/image";
import {
  SiApplepay, SiDhl, SiGmail, SiGooglemaps, SiMastercard, SiMongodb, SiPostgresql, SiRedis, SiShopify, SiStripe, SiVisa, SiWhatsapp,
} from "react-icons/si";

/*
 * One picture per category, made of the thing itself: real client screens plus live UI with sample data.
 * Everything is sized in `--u`, 1% of the stage width. `data-pop` parts arrive one after another; `z` is how far a part sits toward you.
 */

type Box = { x: number; y: number; w: number; z?: number; r?: number; className?: string; children: React.ReactNode };
function Part({ x, y, w, z = 0, r = 0, className = "", children }: Box) {
  return (
    <div className="bs-part" style={{ left: `calc(${x} * var(--u))`, top: `calc(${y} * var(--u))`, width: `calc(${w} * var(--u))`, transform: `translateZ(calc(${z} * var(--u))) rotate(${r}deg)` }}>
      <div data-pop className={className}>{children}</div>
    </div>
  );
}

export function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="bs-phone">
      <Image src={`/work/${src}.webp`} alt={alt} width={585} height={1266} sizes="(max-width: 820px) 45vw, 20vw" />
    </div>
  );
}

export function Window({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bs-win ${className}`}>
      <div className="bs-bar"><i /><i /><i /><span>{title}</span></div>
      {children}
    </div>
  );
}

const KPIS = [["Orders today", "128", "+12%"], ["Delivered", "94", "+8%"], ["On the road", "21", "live"], ["Returned", "3", "-2%"]];
const ORDERS = [["#2041", "Lahore", "Delivered"], ["#2042", "Karachi", "On the road"], ["#2043", "Islamabad", "Packed"]];
const BARS = [42, 58, 49, 71, 63, 88, 76];

export function Dashboards() {
  return (
    <>
      <Part x={29} y={-3} w={70} z={-8} r={3}>
        <div className="bs-win"><Image src="/projects/oms.jpg" alt="InMind order management screen" width={1024} height={571} sizes="(max-width: 820px) 70vw, 32vw" /></div>
      </Part>
      <Part x={1} y={15} w={86} z={4} r={-2}>
        <Window title="Orders overview (sample data)">
          <div className="bs-dash">
            <div className="bs-side"><b /><i /><i /><i /><i /></div>
            <div className="bs-main">
              <div className="bs-kpis">{KPIS.map(([k, v, d]) => <div key={k}><span>{k}</span><b>{v}</b><em>{d}</em></div>)}</div>
              <div className="bs-row">
                <div className="bs-card bs-chart">
                  <span>Orders this week</span>
                  <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
                    <path className="bs-area" d="M0 62 C20 58 28 38 50 42 S82 60 100 44 S134 14 152 22 S184 26 200 8 V80 H0Z" />
                    <path className="bs-line" d="M0 62 C20 58 28 38 50 42 S82 60 100 44 S134 14 152 22 S184 26 200 8" />
                  </svg>
                </div>
                <div className="bs-card bs-bars"><span>By courier</span><div>{BARS.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${0.5 + i * 0.06}s` }} />)}</div></div>
              </div>
              <div className="bs-card bs-table">{ORDERS.map(([id, city, s]) => <div key={id}><b>{id}</b><em data-s={s}>{s}</em><span>{city}</span></div>)}</div>
            </div>
          </div>
        </Window>
      </Part>
      <Part x={76} y={45} w={23} z={16} r={4}>
        <div className="bs-float bs-ring">
          <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" /><circle className="bs-arc" pathLength={1} cx="20" cy="20" r="15" /></svg>
          <b>92%</b><span>on time</span>
        </div>
      </Part>
    </>
  );
}

export function Booking() {
  return (
    <>
      <Part x={3} y={-4} w={37} z={4} r={-5}><Phone src="washwell-book" alt="WashWell pickup booking form" /></Part>
      <Part x={45} y={2} w={52} z={8} r={3}>
        <div className="bs-float bs-cal">
          <b>Pick a day</b>
          <div className="bs-days">{Array.from({ length: 28 }, (_, i) => <i key={i} data-on={i === 16 || undefined} data-off={i < 9 || i % 7 === 6 || undefined}>{i + 1}</i>)}</div>
          <div className="bs-slots"><i>9:00</i><i data-on>11:30</i><i>2:00</i><i>5:30</i></div>
        </div>
      </Part>
      <Part x={37} y={56} w={59} z={18} r={-2}>
        <div className="bs-float bs-done"><Tick /><div><b>Pickup booked</b><span>Wednesday 17, 11:30. A rider is on the way.</span></div></div>
      </Part>
    </>
  );
}

function Tick() {
  return <svg className="bs-tick" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" /><path pathLength={1} d="M11 21l6 6 12-14" /></svg>;
}

export function Ordering() {
  return (
    <>
      <Part x={3} y={2} w={36} z={0} r={-7}><Phone src="madinabites-menu" alt="Madina Bites menu on a phone" /></Part>
      <Part x={33} y={-7} w={38} z={10} r={3}><Phone src="madinabites-dish" alt="Madina Bites chicken biryani page on a phone" /></Part>
      <Part x={55} y={24} w={42} z={20} r={-3}>
        <div className="bs-float bs-cart">
          <b>Your order</b>
          <div><Image src="/work/dish-paratha.webp" alt="" width={168} height={116} unoptimized /><span>2 Paratha</span><em>4 SR</em></div>
          <div><Image src="/work/dish-channa.webp" alt="" width={168} height={116} unoptimized /><span>1 Channa</span><em>10 SR</em></div>
          <p><span>Total</span><b>14 SR</b></p>
          <i>Place order</i>
        </div>
      </Part>
    </>
  );
}

export function Payments() {
  return (
    <>
      <Part x={2} y={6} w={55} z={0} r={-3}>
        <Window title="Checkout (sample)">
          <div className="bs-pay">
            <span>Card number</span><p>4242 4242 4242 4242</p>
            <div><div><span>Expiry</span><p>08 / 29</p></div><div><span>CVC</span><p>•••</p></div></div>
            <i>Pay 91.30</i>
            <div className="bs-brands"><SiVisa /><SiMastercard /><SiApplepay /><SiStripe /></div>
          </div>
        </Window>
      </Part>
      <Part x={42} y={-1} w={56} z={16} r={8}>
        <div className="bs-bank">
          <div><svg viewBox="0 0 44 34" aria-hidden="true"><rect width="44" height="34" rx="7" /><path d="M0 12h14M0 22h14M30 12h14M30 22h14M14 0v34M30 0v34M14 17h16" /></svg><SiVisa /></div>
          <p>4242 4242 4242 4242</p>
          <div><span>SAMPLE CARD</span><span>08/29</span></div>
        </div>
      </Part>
      <Part x={45} y={41} w={51} z={24} r={-3}>
        <div className="bs-float bs-receipt">
          <div className="bs-done"><Tick /><div><b>Payment received</b><span>Matched to order #2041</span></div></div>
          <p><span>Subtotal</span><em>80.00</em></p><p><span>Delivery</span><em>11.30</em></p><p><b>Total</b><b>91.30</b></p>
        </div>
      </Part>
    </>
  );
}

const APPS = [
  { Icon: SiWhatsapp, name: "WhatsApp", bg: "#25D366", x: 14, y: 14 }, { Icon: SiStripe, name: "Stripe", bg: "#635BFF", x: 50, y: 5 }, { Icon: SiGmail, name: "Gmail", bg: "#EA4335", x: 86, y: 14 },
  { Icon: SiDhl, name: "DHL", bg: "#D40511", x: 14, y: 60 }, { Icon: SiShopify, name: "Shopify", bg: "#5E8E3E", x: 50, y: 69 }, { Icon: SiGooglemaps, name: "Google Maps", bg: "#4285F4", x: 86, y: 60 },
];

export function Connections() {
  return (
    <>
      <svg className="bs-wires" viewBox="0 0 100 80" aria-hidden="true">
        {APPS.map(({ name, x, y }) => {
          const d = `M${x} ${y} C${x} 37 ${(x + 50) / 2} 37 50 37`;
          return <g key={name}><path d={d} /><path className="bs-flow" pathLength={1} d={d} /></g>;
        })}
      </svg>
      {APPS.map(({ Icon, name, bg, x, y }, i) => (
        <Part key={name} x={x - 9} y={y - 9} w={18} z={6 + (i % 3) * 5}><div className="bs-app" style={{ background: bg }} title={name}><Icon /></div></Part>
      ))}
      <Part x={33} y={24} w={34} z={18}>
        <div className="bs-float bs-hub"><Image src="/logo.png" alt="" width={120} height={120} /><b>Your system</b><span>6 tools in sync</span></div>
      </Part>
    </>
  );
}

const SERVERS = [["web", 34], ["api", 58], ["worker", 22]] as const;
/** One beat every 60 units, so half the drawing scrolls past without a seam. */
const BEAT = `M0 14${"h22l5-9 7 16 6-12 5 5h15".repeat(4)}`;
const LOG = ["git push origin main", "Tests passed", "Image built", "Rolling out, no downtime", "Live"];

export function Servers() {
  return (
    <>
      <Part x={37} y={-7} w={60} z={-4} r={3}>
        <Window title="deploy (sample)" className="is-dark"><ol className="bs-log">{LOG.map((l, i) => <li key={l} style={{ animationDelay: `${0.7 + i * 0.35}s` }}>{l}</li>)}</ol></Window>
      </Part>
      <Part x={2} y={27} w={58} z={8} r={-3}>
        <Window title="Servers (sample)">
          <div className="bs-servers">
            {SERVERS.map(([n, load], i) => (
              <div key={n}>
                <i className="bs-led" style={{ animationDelay: `${i * 0.4}s` }} /><b>{n}</b>
                <div className="bs-pulse"><svg viewBox="0 0 240 24" preserveAspectRatio="none" aria-hidden="true" style={{ animationDelay: `${i * -0.7}s` }}><path d={BEAT} /></svg></div>
                <span>{load}%</span>
              </div>
            ))}
          </div>
        </Window>
      </Part>
      <Part x={40} y={52} w={57} z={20} r={2}>
        <div className="bs-float bs-dbs">
          {([[SiPostgresql, "PostgreSQL"], [SiMongodb, "MongoDB"], [SiRedis, "Redis"]] as const).map(([Icon, n]) => <div key={n}><Icon /><b>{n}</b><span>Backed up</span></div>)}
        </div>
      </Part>
    </>
  );
}
