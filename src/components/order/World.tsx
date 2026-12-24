import { memo, type CSSProperties, type ReactNode } from "react";

const INK = "#140112";
const u = (n: number) => `calc(var(--u) * ${n})`;

export const HERO_BELT = 780;
export const BELT = 1700;
export const LANE = 1530;
export const RACK = 1550;
export const RAMP_DEG = -26.6;

/** Database writes, in route order: where each one drops through the floor. */
const WRITES = [
  { x: 820, label: "INSERT orders" },
  { x: 1300, label: "UPDATE orders" },
  { x: 2060, label: "UPDATE inventory" },
  { x: 2560, label: "INSERT shipments" },
  { x: 3080, label: "UPDATE orders" },
];

/** An SVG placed in the world whose viewBox is the world itself, so paths use world coordinates. */
function Art({ x, y, w, h, children, className = "", ...rest }: {
  x: number; y: number; w: number; h: number; children: ReactNode; className?: string;
} & Record<`data-${string}`, string>) {
  return (
    <svg
      aria-hidden
      viewBox={`${x} ${y} ${w} ${h}`}
      className={`absolute overflow-visible ${className}`}
      style={{ left: u(x), top: u(y), width: u(w), height: u(h) }}
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Belt surface. The treads are shifted by the parcel's travel, so belt and parcel move together. */
function Belt({ x, y, w, deg = 0 }: { x: number; y: number; w: number; deg?: number }) {
  const style: CSSProperties = {
    left: u(x), top: u(y), width: u(w), height: u(30), borderRadius: u(15), borderWidth: u(5),
    transform: `rotate(${deg}deg)`, transformOrigin: "0 0",
  };
  return (
    <div className="absolute overflow-hidden border-solid border-[#140112] bg-[#370232]" style={style}>
      <div data-tread className="order-tread" />
    </div>
  );
}

function Rack({ x, floor, fill, box }: { x: number; floor: number; fill: string; box: string }) {
  return (
    <g>
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect x={x} y={floor - 130 - row * 150} width={330} height={10} fill={fill} />
          {[0, 1, 2].map((col) => {
            const h = 50 + ((row * 5 + col * 7 + Math.abs(x)) % 4) * 14;
            return (row + col + Math.abs(x) / 10) % 5 === 0 ? null : (
              <rect key={col} x={x + 18 + col * 102} y={floor - 130 - row * 150 - h} width={84} height={h} rx={6} fill={box} />
            );
          })}
        </g>
      ))}
      <path d={`M${x} ${floor - 520}V${floor}M${x + 330} ${floor - 520}V${floor}`} stroke={fill} strokeWidth={12} />
    </g>
  );
}

const Legs = ({ xs, from, to, stroke = "var(--line)" }: { xs: number[]; from: number; to: number; stroke?: string }) => (
  <path d={xs.map((x) => `M${x} ${from}V${to}M${x - 22} ${to}h44`).join("")} stroke={stroke} strokeWidth={12} strokeLinecap="round" />
);

const Sign = ({ x, y, w, children }: { x: number; y: number; w: number; children: ReactNode }) => (
  <g>
    <rect x={x - w / 2 + 6} y={y + 6} width={w} height={44} rx={10} fill={INK} />
    <rect x={x - w / 2} y={y} width={w} height={44} rx={10} fill="#F2EEE5" stroke={INK} strokeWidth={5} />
    <text x={x} y={y + 30} textAnchor="middle" className="font-mono font-bold" fontSize={22} letterSpacing={2} fill="#370232">
      {children}
    </text>
  </g>
);

/** Everything the parcel passes in front of. */
export const WorldBack = memo(function WorldBack() {
  return (
    <>
      <Art x={-1700} y={0} w={5900} h={2100}>
        <defs>
          <pattern id="order-dots" width={40} height={40} patternUnits="userSpaceOnUse">
            <circle cx={4} cy={4} r={2.4} fill="#744470" opacity={0.45} />
          </pattern>
        </defs>

        {/* Hero floor */}
        <rect x={-1700} y={-200} width={5900} height={1200} fill="#370232" />
        <circle cx={60} cy={470} r={390} fill="#4A0E44" />
        <rect x={-1700} y={-200} width={5900} height={1200} fill="url(#order-dots)" />
        {[-1500, -1080, 420, 1180, 1620, 2060].map((x) => (
          <Rack key={x} x={x} floor={930} fill="#5A1653" box="#4A0E44" />
        ))}
        <Legs xs={[-1400, -1000, -600, -200, 200, 560]} from={810} to={930} stroke={INK} />

        {/* Slab between the two floors, with the shaft the parcel falls through */}
        <rect x={-1700} y={930} width={5900} height={120} fill={INK} />
        <rect x={735} y={925} width={170} height={130} fill="#5A1653" />
        <path d="M735 925V1050M905 925V1050" stroke="#F2EEE5" strokeWidth={10} strokeDasharray="22 14" />

        {/* Warehouse */}
        <rect x={-1700} y={1050} width={5900} height={740} fill="var(--wall)" />
        <path d="M735 1050L620 1790H1020L905 1050Z" fill="var(--wall-2)" />
        {[-900, -480, 1450, 2160, 2560, 3360, 3780].map((x) => (
          <Rack key={x} x={x} floor={1790} fill="var(--box)" box="var(--wall-2)" />
        ))}
        {[-300, 480, 1130, 1560, 2740, 3300].map((x) => (
          <path key={x} d={`M${x} 1050V1120M${x - 44} 1160Q${x} 1080 ${x + 44} 1160Z`} stroke="var(--line)" strokeWidth={8} fill="var(--solid)" />
        ))}

        {/* Loading dock door the scooter leaves through */}
        <rect x={2860} y={1230} width={520} height={560} fill="#370232" stroke="var(--line)" strokeWidth={16} />
        <circle cx={3230} cy={1390} r={60} fill="#744470" />
        <path d="M2868 1280H3372M2868 1320H3372" stroke="var(--solid-2)" strokeWidth={14} />
        <path d="M2868 1790V1640H2960V1580H3050V1670H3130V1610H3220V1690H3372V1790Z" fill="#5A1653" />

        {/* Floor */}
        <rect x={-1700} y={1790} width={5900} height={310} fill="var(--solid)" />
        <path d="M-1700 1790H4200" stroke="var(--line)" strokeWidth={10} />

        {/* Sorter: three lanes, one per city hub */}
        <path d="M1720 1712L2060 1372" stroke="var(--solid-2)" strokeWidth={16} />
        <Legs xs={[780, 1060, 1540, 1700, 1980, 2300]} from={1730} to={1790} />
        <path d="M2090 1390V1500M2420 1390V1500M2090 1560V1690M2420 1560V1690" stroke="var(--line)" strokeWidth={12} />
        <g fill="var(--solid-2)" stroke={INK} strokeWidth={5}>
          <rect x={2130} y={1272} width={110} height={86} rx={8} />
          <rect x={2290} y={1296} width={90} height={62} rx={8} />
          <rect x={2150} y={1620} width={120} height={78} rx={8} />
        </g>

        {/* Scanner: back half of the arch */}
        <rect x={1180} y={1440} width={240} height={60} rx={14} fill="var(--solid)" stroke={INK} strokeWidth={6} />
        <rect x={1382} y={1490} width={34} height={300} fill="var(--solid)" stroke={INK} strokeWidth={6} />
      </Art>

      {/* Hopper the parcel drops from. On phones the headline needs that space. */}
      <div className="hidden md:block">
        <Art x={-140} y={-10} w={280} h={270}>
          <path d="M-130 -10H130L100 210H-100Z" fill="#5A1653" stroke={INK} strokeWidth={8} />
          <rect x={-120} y={200} width={240} height={36} rx={10} fill="#744470" stroke={INK} strokeWidth={8} />
          <text x={0} y={150} textAnchor="middle" className="font-mono font-bold" fontSize={24} letterSpacing={4} fill="#F2EEE5">ORDERS IN</text>
        </Art>
      </div>

      <Belt x={-1700} y={HERO_BELT} w={2400} />
      <Belt x={740} y={BELT} w={1740} />
      <Belt x={1836} y={1642} w={256} deg={RAMP_DEG} />
      <Belt x={2050} y={LANE} w={400} />
      <Belt x={2050} y={1360} w={400} />

      {/* Orders queued behind the visitor's */}
      <Art x={-1700} y={600} w={1600} h={180} data-convoy="">
        {[-330, -640, -1010, -1320].map((x, i) => (
          <g key={x}>
            <rect x={x} y={HERO_BELT - 78 - (i % 2) * 28} width={120} height={78 + (i % 2) * 28} rx={8} fill="#744470" stroke={INK} strokeWidth={6} />
            <path d={`M${x + 60} ${HERO_BELT - 78 - (i % 2) * 28}v26`} stroke="#D1B8CE" strokeWidth={14} />
          </g>
        ))}
      </Art>

      {/* Diverter arm: lies flat until the parcel's hub is known */}
      <Art x={1720} y={1690} w={130} h={24} data-arm="">
        <rect x={1720} y={1698} width={130} height={20} rx={10} fill="#F2EEE5" stroke={INK} strokeWidth={5} />
      </Art>

      <Art x={2560} y={RACK} w={300} h={240} data-scooter="">
        <Scooter transform={`translate(2560 ${RACK})`} />
      </Art>
    </>
  );
});

export function Scooter({ transform }: { transform: string }) {
  return (
    <g transform={transform} stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      <circle cx={10} cy={186} r={50} fill="#370232" />
      <circle cx={10} cy={186} r={18} fill="#D1B8CE" />
      <circle cx={282} cy={186} r={50} fill="#370232" />
      <circle cx={282} cy={186} r={18} fill="#D1B8CE" />
      <path d="M-70 4H70V20H-70Z" fill="#744470" />
      <path d="M-46 20H150Q160 60 120 70L128 142H200L236 20L262 14L290 176" fill="none" strokeWidth={26} />
      <path d="M-46 20H150Q160 60 120 70L128 142H200L236 20L262 14L290 176" fill="none" stroke="#744470" strokeWidth={13} />
      <path d="M-46 24H140Q150 60 116 74L122 146H40Q20 96 -40 90Z" fill="#744470" />
      {/* Courier */}
      <path d="M112 14L186 40L178 132H212" fill="none" stroke={INK} strokeWidth={40} />
      <path d="M112 14L186 40L178 132H212" fill="none" stroke="#5A1653" strokeWidth={27} />
      <path d="M88 16Q84 -96 124 -108Q162 -100 152 16Z" fill="#F2EEE5" />
      <path d="M132 -78L186 -28L244 -4" fill="none" stroke={INK} strokeWidth={32} />
      <path d="M132 -78L186 -28L244 -4" fill="none" stroke="#F2EEE5" strokeWidth={19} />
      <circle cx={138} cy={-142} r={36} fill="#D1B8CE" />
      <path d="M100 -146Q104 -188 142 -186Q176 -182 176 -150L200 -146V-138H100Z" fill="#5A1653" />
      <path d="M230 -14L262 -20" strokeWidth={12} />
    </g>
  );
}

/** Pieces that pass in front of the parcel, plus the system layer. */
export const WorldFront = memo(function WorldFront({ name }: { name: string }) {
  return (
    <>
      <Art x={1160} y={1360} w={280} h={440}>
        <rect x={1184} y={1490} width={34} height={300} fill="var(--solid)" stroke={INK} strokeWidth={6} />
        <rect x={1150} y={1366} width={300} height={64} rx={12} fill={INK} stroke="var(--line)" strokeWidth={6} />
        <text x={1300} y={1407} textAnchor="middle" className="font-mono font-bold" fontSize={22} fill="#A3849F" data-idle="">READY TO SCAN</text>
        <text x={1300} y={1407} textAnchor="middle" className="font-mono font-bold" fontSize={Math.min(24, 430 / (name.length + 3))} fill="#F2EEE5" data-read="">✓ {name}</text>
      </Art>
      <Art x={1215} y={1500} w={170} h={10} data-beam="">
        <rect x={1200} y={1496} width={200} height={34} fill="#FFD000" opacity={0.3} />
        <rect x={1200} y={1500} width={200} height={7} fill="#FFD000" />
      </Art>

      <Art x={2040} y={1300} w={440} h={400}>
        <Sign x={2330} y={1396} w={150}>KARACHI</Sign>
        <Sign x={2330} y={1566} w={150}>LAHORE</Sign>
        <Sign x={2330} y={1736} w={180}>ISLAMABAD</Sign>
      </Art>

      <div data-assigned className="absolute" style={{ left: u(2700), top: u(1300) }}>
        <div
          className="absolute -translate-x-1/2 whitespace-nowrap bg-[#F2EEE5] font-mono font-bold text-[#370232]"
          style={{ fontSize: u(22), padding: `${u(8)} ${u(16)}`, borderRadius: u(12), border: `${u(5)} solid ${INK}`, boxShadow: `${u(6)} ${u(6)} 0 ${INK}` }}
        >
          COURIER ASSIGNED
        </div>
      </div>

      {/* The system under the floor */}
      <div className="order-system">
        <Art x={-1700} y={1740} w={5900} h={200}>
          <rect x={-1700} y={1822} width={5900} height={46} fill="#370232" stroke="#D1B8CE" strokeWidth={4} />
          <path d={Array.from({ length: 42 }, (_, i) => `M${-1660 + i * 140} 1822v46`).join("")} stroke="#744470" strokeWidth={3} />
        </Art>
        {WRITES.map(({ x, label }, i) => (
          <div key={i}>
            <div data-write={i} className="absolute origin-top bg-[#FFD000]" style={{ left: u(x - 4), top: u(1734), width: u(8), height: u(88) }} />
            <div
              data-row={i}
              className="absolute -translate-x-1/2 whitespace-nowrap bg-[#FFD000] text-center font-mono font-bold text-[#370232]"
              style={{ left: u(x), top: u(1825), width: u(250), fontSize: u(20), lineHeight: u(40) }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
    </>
  );
});

/** Font size and squeeze so any name fits the label. Non-Latin glyphs are counted as full width. */
export function fitLabel(text: string, width: number, max: number) {
  const ems = [...text].reduce((n, c) => n + (c.charCodeAt(0) < 0x250 ? 0.61 : 1.05), 0);
  return Math.min(max, width / ems);
}

/** The one object that travels. 150 x 130 units, origin at the middle of its base. */
export function Parcel({ name, system }: { name: string; system: boolean }) {
  const paper = system ? INK : "#FFD000";
  const line = system ? "#FFD000" : INK;
  return (
    <Art x={-75} y={-130} w={150} h={130} className="pointer-events-none">
      {!system && <path d="M-67 -96L-52 -122H82L67 -96V-2H-67Z M67 -96L82 -122V-24L67 -2Z" transform="translate(6 6)" fill={INK} />}
      <path d="M-72 -100L-54 -128H80L66 -100Z" fill={paper} stroke={line} strokeWidth={6} strokeLinejoin="round" />
      <path d="M66 -100L80 -128V-26L66 -3Z" fill={system ? INK : "#744470"} stroke={line} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-72} y={-100} width={138} height={97} rx={3} fill={paper} stroke={line} strokeWidth={6} />
      <path d="M-14 -100L2 -128H22L8 -100V-84H-14Z" fill={system ? "none" : "#5A1653"} stroke={line} strokeWidth={system ? 3 : 0} />
      <rect x={-61} y={-78} width={116} height={64} rx={4} fill={system ? INK : "#F2EEE5"} stroke={line} strokeWidth={3} />
      <text x={-54} y={-62} className="font-mono" fontSize={10} fontWeight={700} fill={system ? "#D1B8CE" : "#744470"}>
        {system ? "customer:" : "ORDER FOR"}
      </text>
      <text x={-54} y={-40} className="font-mono" fontSize={fitLabel(name, 102, 20)} fontWeight={800} fill={system ? "#FFD000" : "#370232"}>
        {name}
      </text>
      <path d="M-54 -21v-9m5 9v-9m3 9v-9m7 9v-9m4 9v-9m3 9v-9m6 9v-9m4 9v-9" stroke={system ? "#D1B8CE" : "#370232"} strokeWidth={2.4} />
      <text x={49} y={-20} textAnchor="end" className="font-mono" fontSize={11} fontWeight={800} fill={system ? "#F2EEE5" : "#370232"} data-hub="">LAHORE</text>
      <g data-stamp="" transform="rotate(-10 34 -88)">
        <rect x={6} y={-101} width={66} height={22} rx={5} fill="#370232" stroke="#F2EEE5" strokeWidth={2.5} />
        <text x={39} y={-86} textAnchor="middle" className="font-mono" fontSize={12} fontWeight={800} fill="#F2EEE5">SCANNED</text>
      </g>
    </Art>
  );
}
