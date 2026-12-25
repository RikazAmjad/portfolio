import Image from "next/image";
import {
  SiApplepay, SiDhl, SiGmail, SiGooglemaps, SiMastercard, SiMongodb, SiPostgresql, SiRedis, SiShopify, SiStripe, SiVisa, SiWhatsapp,
} from "react-icons/si";

/*
 * One picture per category, drawn as live UI with sample data. Client screens stay in "Selected work", so this shows range.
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

/** A phone with a drawn screen in it. */
function Handset({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className="bs-phone"><div className={`bs-screen ${className}`}>{children}</div></div>;
}

const Vox = ({ name }: { name: string }) => <Image src={`/vox/${name}.webp`} alt="" width={600} height={600} unoptimized />;

export function Window({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bs-win ${className}`}>
      <div className="bs-bar"><i /><i /><i /><span>{title}</span></div>
      {children}
    </div>
  );
}

const KPIS = [["Sales today", "4,280", "+12%"], ["New customers", "36", "+8%"], ["In the shop", "21", "live"], ["Refunds", "3", "-2%"]];
const TOP = [["Oat latte", "312 sold", "Rising"], ["Cold brew", "268 sold", "Steady"], ["House beans", "94 sold", "Order more"]];
const BARS = [42, 58, 49, 71, 63, 88, 76];
/** How busy each hour is, Monday to Sunday, 0 to 4. */
const BUSY = ["0123321002", "0122321012", "0133321012", "0123322013", "0134432124", "1344443234", "1234432112"];

export function Dashboards() {
  return (
    <>
      <Part x={41} y={-5} w={57} z={-8} r={3}>
        <div className="bs-float bs-busy"><b>Busy hours</b><div>{BUSY.flatMap((day, d) => [...day].map((n, h) => <i key={`${d}-${h}`} data-n={n} />))}</div></div>
      </Part>
      <Part x={1} y={15} w={86} z={4} r={-2}>
        <Window title="Today at a glance">
          <div className="bs-dash">
            <div className="bs-side"><b /><i /><i /><i /><i /></div>
            <div className="bs-main">
              <div className="bs-kpis">{KPIS.map(([k, v, d]) => <div key={k}><span>{k}</span><b>{v}</b><em>{d}</em></div>)}</div>
              <div className="bs-row">
                <div className="bs-card bs-chart">
                  <span>Sales this week</span>
                  <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
                    <path className="bs-area" d="M0 62 C20 58 28 38 50 42 S82 60 100 44 S134 14 152 22 S184 26 200 8 V80 H0Z" />
                    <path className="bs-line" d="M0 62 C20 58 28 38 50 42 S82 60 100 44 S134 14 152 22 S184 26 200 8" />
                  </svg>
                </div>
                <div className="bs-card bs-bars"><span>By day</span><div>{BARS.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${0.5 + i * 0.06}s` }} />)}</div></div>
              </div>
              <div className="bs-card bs-table">{TOP.map(([item, sold, s]) => <div key={item}><b>{item}</b><em data-s={s}>{s}</em><span>{sold}</span></div>)}</div>
            </div>
          </div>
        </Window>
      </Part>
      <Part x={76} y={45} w={23} z={16} r={4}>
        <div className="bs-float bs-ring">
          <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" /><circle className="bs-arc" pathLength={1} cx="20" cy="20" r="15" /></svg>
          <b>92%</b><span>of target</span>
        </div>
      </Part>
    </>
  );
}

export function Booking() {
  return (
    <>
      <Part x={3} y={-4} w={37} z={4} r={-5}>
        <Handset className="bs-courts">
          <b>Book a court</b>
          {[["Padel 1", "Indoor"], ["Padel 2", "Rooftop"]].map(([name, where]) => (
            <div key={name}>
              <svg viewBox="0 0 120 66" aria-hidden="true"><rect width="120" height="66" /><path d="M8 7h104v52H8ZM34 7v52M86 7v52M34 33h52" /><path className="bs-net" d="M60 3v60" /></svg>
              <p><b>{name}</b><span>{where}</span></p>
            </div>
          ))}
          <i>See free times</i>
        </Handset>
      </Part>
      <Part x={45} y={2} w={52} z={8} r={3}>
        <div className="bs-float bs-cal">
          <b>Pick a day</b>
          <div className="bs-days">{Array.from({ length: 28 }, (_, i) => <i key={i} data-on={i === 16 || undefined} data-off={i < 9 || i % 7 === 6 || undefined}>{i + 1}</i>)}</div>
          <div className="bs-slots"><i>9:00</i><i data-on>11:30</i><i>2:00</i><i>5:30</i></div>
        </div>
      </Part>
      <Part x={37} y={56} w={59} z={18} r={-2}>
        <div className="bs-float bs-done"><Tick /><div><b>Court booked</b><span>Wednesday 17, 11:30. We&apos;ll remind you an hour before.</span></div></div>
      </Part>
    </>
  );
}

function Tick() {
  return <svg className="bs-tick" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" /><path pathLength={1} d="M11 21l6 6 12-14" /></svg>;
}

const GOODS = [["coffee", "Coffee block", "12"], ["hourglass", "Slow hour", "18"], ["bolt", "Desk bolt", "9"], ["pin", "Map pin", "11"]];

export function Store() {
  return (
    <>
      <Part x={1} y={1} w={35} z={0} r={-7}>
        <Handset className="bs-shop">
          <b>Tiny desk things</b>
          <div>{GOODS.map(([v, name, price]) => <p key={v}><Vox name={v} /><b>{name}</b><span>${price}</span></p>)}</div>
        </Handset>
      </Part>
      <Part x={28} y={-7} w={37} z={10} r={3}>
        <Handset className="bs-item">
          <Vox name="computer" />
          <b>Pocket computer</b><span>Built from 2,140 blocks. Does nothing, beautifully.</span>
          <p><b>$24</b><em>In stock</em></p>
          <i>Add to cart</i>
        </Handset>
      </Part>
      <Part x={59} y={16} w={39} z={20} r={-3}>
        <div className="bs-float bs-cart">
          <b>Your cart</b>
          <div><Vox name="computer" /><span>1 Pocket computer</span><em>$24</em></div>
          <div><Vox name="coffee" /><span>2 Coffee block</span><em>$24</em></div>
          <p><span>Total</span><b>$48</b></p>
          <i>Check out</i>
        </div>
      </Part>
    </>
  );
}

export function Sites() {
  return (
    <>
      <Part x={1} y={3} w={82} z={0} r={-3}>
        <Window title="A coffee roaster's site">
          <div className="bs-site">
            <p><b>Low Tide</b><span>Beans</span><span>Visit</span><span>Our story</span></p>
            <strong>Slow mornings, strong coffee.</strong>
            <i>Find your roast</i>
            <Vox name="coffee" />
          </div>
        </Window>
      </Part>
      <Part x={69} y={5} w={28} z={18} r={5}>
        <Handset className="bs-site is-small">
          <p><b>Low Tide</b></p>
          <strong>Slow mornings, strong coffee.</strong>
          <Vox name="coffee" />
          <i>Find your roast</i>
        </Handset>
      </Part>
    </>
  );
}

const FOUND = [["From", "Northside Paper Co."], ["Due", "Friday 19"], ["Total", "$640.00"]];

export function Assistants() {
  return (
    <>
      <Part x={4} y={-4} w={46} z={0} r={-5}>
        <div className="bs-paper">
          <b>Invoice</b><mark>Northside Paper Co.</mark>
          <p><span>Box paper, A4</span><span>$420.00</span></p><p><span>Labels</span><span>$160.00</span></p><p><span>Delivery</span><span>$60.00</span></p>
          <p><b>Total</b><mark>$640.00</mark></p>
          <p><span>Please pay by</span><mark>Friday 19</mark></p>
          <i className="bs-scan" />
        </div>
      </Part>
      <Part x={45} y={7} w={52} z={12} r={3}>
        <div className="bs-float bs-found"><b>Read and filled in</b>{FOUND.map(([k, v]) => <p key={k}><span>{k}</span><b>{v}</b></p>)}</div>
      </Part>
      <Part x={33} y={53} w={63} z={20} r={-2}>
        <div className="bs-float bs-done"><Tick /><div><b>Ready for your OK</b><span>Payment set, reply drafted. Nothing goes out without you.</span></div></div>
      </Part>
    </>
  );
}

export function Payments() {
  return (
    <>
      <Part x={2} y={6} w={55} z={0} r={-3}>
        <Window title="Checkout">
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
        <Window title="deploy  " className="is-dark"><ol className="bs-log">{LOG.map((l, i) => <li key={l} style={{ animationDelay: `${0.7 + i * 0.35}s` }}>{l}</li>)}</ol></Window>
      </Part>
      <Part x={2} y={27} w={58} z={8} r={-3}>
        <Window title="Servers  ">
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
