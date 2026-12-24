"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion, useTransform, MotionValue } from "motion/react";
import { Check, MousePointer2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type VisualKind = "frontend" | "backend" | "data" | "devops";

/**
 * Animated scene for one Core Engineering Stack card. `progress` (0 → 1 as the card
 * scrolls into place) assembles the scene; small CSS/SVG loops keep it alive once it
 * is there, and pause whenever the card is off screen.
 */
export function CardVisual({ kind, progress: raw, note }: { kind: VisualKind; progress: MotionValue<number>; note: string }) {
  // Function form on purpose: a direct scroll→opacity map gets handed to the browser's
  // native scroll timeline, which mis-measures these sticky cards and pins opacity at 0.
  const progress = useTransform(raw, (v) => v);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const still = !!useReducedMotion();

  useEffect(() => {
    ref.current?.querySelectorAll("svg").forEach((svg) => (inView && !still ? svg.unpauseAnimations() : svg.pauseAnimations()));
  }, [inView, still]);

  const s = SCENES[kind];
  return (
    <div className="relative">
      <div
        ref={ref}
        className={cn(
          "relative h-[280px] sm:h-[320px] md:h-[340px] rounded-2xl overflow-hidden border shadow-inner",
          s.panel,
          (!inView || still) && "sv-paused"
        )}
      >
        <div className={cn("absolute inset-0 opacity-40", s.dots)} aria-hidden="true" />
        <div className="relative h-full p-4 sm:p-5">
          {kind === "frontend" && <FrontendScene progress={progress} />}
          {kind === "backend" && <BackendScene progress={progress} />}
          {kind === "data" && <DataScene progress={progress} />}
          {kind === "devops" && <DevopsScene progress={progress} />}
        </div>
      </div>
      <Note text={note} className={s.note} progress={progress} />
    </div>
  );
}

const SCENES: Record<VisualKind, { panel: string; dots: string; note: string }> = {
  frontend: { panel: "bg-[#F2EEE5] border-[#370232]/20", dots: "dot-grid", note: "bg-[#370232] text-[#FFD000]" },
  backend: { panel: "bg-[#140112] border-[#5A1653]", dots: "dot-grid-dark", note: "bg-[#FFD000] text-[#370232]" },
  data: { panel: "bg-[#370232] border-white/15", dots: "dot-grid-dark", note: "bg-[#FFD000] text-[#370232]" },
  devops: { panel: "bg-[#370232] border-[#370232]/30", dots: "dot-grid-dark", note: "bg-[#FFD000] text-[#370232]" },
};

function Note({ text, className, progress }: { text: string; className: string; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.8, 1], [0, 1]);
  const rotate = useTransform(progress, [0.8, 1], [-12, -4]);
  return (
    <motion.p
      style={{ opacity, rotate }}
      className={cn(
        "absolute -top-3 right-5 z-20 rounded-md px-2.5 py-1 shadow-[0_6px_14px_rgba(20,1,18,0.3)] font-[family-name:var(--font-fraunces)] italic text-sm sm:text-base font-semibold",
        className
      )}
    >
      {text}
    </motion.p>
  );
}

/** Opacity + rise for an element that appears between a and b of the card's arrival. */
function useAppear(progress: MotionValue<number>, a: number, b: number) {
  const opacity = useTransform(progress, [a, b], [0, 1]);
  const y = useTransform(progress, [a, b], [12, 0]);
  return { opacity, y };
}

// Inline on purpose: Tailwind cannot see class names built at runtime. Reduced motion pauses via .sv-paused.
const loop = (name: string, dur: string, timing = "ease-in-out", delay = 0) => ({ animation: `${name} ${dur} ${timing} ${delay}s infinite` });

/* ------------------------------------------------------------------ 01 FRONTEND */

const CODE: { indent: number; parts: [string, string][] }[] = [
  { indent: 0, parts: [["#FFD000", "export"], ["#D1B8CE", " function "], ["#F2EEE5", "Hero"], ["#D1B8CE", "() {"]] },
  { indent: 1, parts: [["#D1B8CE", "return "], ["#A3849F", "<"], ["#FFD000", "Section"], ["#A3849F", ">"]] },
  { indent: 2, parts: [["#A3849F", "<"], ["#FFD000", "h1"], ["#A3849F", ">"], ["#F2EEE5", "Ship it"], ["#A3849F", "</h1>"]] },
  { indent: 2, parts: [["#A3849F", "<"], ["#FFD000", "Grid "], ["#D1B8CE", "cols"], ["#A3849F", "={3} />"]] },
  { indent: 2, parts: [["#A3849F", "<"], ["#FFD000", "Button "], ["#D1B8CE", "pop"], ["#A3849F", ">"], ["#F2EEE5", "Go"], ["#A3849F", "</…>"]] },
  { indent: 1, parts: [["#A3849F", "</"], ["#FFD000", "Section"], ["#A3849F", ">"]] },
];

function FrontendScene({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="grid h-full grid-cols-[0.95fr_1.05fr] gap-3">
      {/* Editor: the code types in as the card arrives */}
      <div className="rounded-xl bg-[#140112] border border-[#370232] overflow-hidden flex flex-col shadow-[4px_4px_0_#370232]">
        <div className="flex items-center gap-1.5 px-3 h-7 border-b border-white/10">
          {[0, 1, 2].map((d) => (
            <span key={d} className="h-2 w-2 rounded-full bg-[#744470]" />
          ))}
          <span className="ml-2 font-mono text-[9px] text-[#A3849F]">Hero.tsx</span>
        </div>
        <div className="flex-1 p-3 font-mono text-[9px] sm:text-[10px] leading-[1.9]">
          {CODE.map((line, i) => (
            <CodeLine key={i} line={line} n={i + 1} progress={progress} at={0.3 + i * 0.07} caret={i === CODE.length - 1} />
          ))}
        </div>
      </div>

      {/* Preview: the same UI, rendering live, on desktop and phone */}
      <div className="relative">
        <Preview progress={progress} />
        <div style={loop("sv-float", "4s")} className="absolute -bottom-1 -right-1 w-[64px] h-[118px] rounded-[14px] border-[3px] border-[#370232] bg-white p-1.5 flex flex-col gap-1 shadow-[0_10px_20px_rgba(55,2,50,0.3)]">
          <span className="mx-auto h-1 w-5 rounded-full bg-[#370232]/30" />
          <span className="h-3 w-full rounded-sm bg-[#370232]" />
          <span className="h-5 w-full rounded-sm bg-[#FFD000]/40 border border-[#FFD000]" />
          <span className="h-5 w-full rounded-sm bg-[#370232]/10" />
          <span className="mt-auto h-3 w-full rounded-sm bg-[#FFD000] border border-[#370232]" />
        </div>
        <Badge className="-top-1 left-2" progress={progress} at={0.85}>LCP 0.8s</Badge>
        <Badge className="top-6 -left-3" progress={progress} at={0.9}>A11Y 100</Badge>
      </div>
    </div>
  );
}

function CodeLine({ line, n, progress, at, caret }: { line: (typeof CODE)[number]; n: number; progress: MotionValue<number>; at: number; caret: boolean }) {
  const clip = useTransform(progress, [at, at + 0.07], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  return (
    <div className="flex whitespace-nowrap">
      <span className="w-4 shrink-0 text-[#5A1653] select-none">{n}</span>
      <motion.span style={{ clipPath: clip, paddingLeft: `${line.indent * 10}px` }}>
        {line.parts.map(([c, t], j) => (
          <span key={j} style={{ color: c }}>
            {t}
          </span>
        ))}
        {caret && <span style={loop("sv-blink", "1s", "steps(1)")} className="inline-block ml-0.5 h-3 w-1.5 translate-y-0.5 bg-[#FFD000]" />}
      </motion.span>
    </div>
  );
}

function Preview({ progress }: { progress: MotionValue<number> }) {
  const nav = useAppear(progress, 0.4, 0.55);
  const h1 = useAppear(progress, 0.5, 0.65);
  const grid = useAppear(progress, 0.6, 0.75);
  const btn = useAppear(progress, 0.7, 0.85);
  return (
    <div className="h-full rounded-xl border-2 border-[#370232] bg-white overflow-hidden flex flex-col">
      <div className="h-6 border-b-2 border-[#370232] bg-[#E7E2D7] flex items-center px-2 gap-1">
        <span className="h-3.5 flex-1 rounded bg-white/80 font-mono text-[7px] text-[#744470] px-1.5 leading-[14px]">rikaz.dev</span>
      </div>
      <div className="flex-1 p-3 flex flex-col gap-2.5">
        <motion.div style={nav} className="flex items-center gap-1.5">
          <span className="h-3 w-8 rounded bg-[#370232]" />
          <span className="ml-auto h-2 w-6 rounded bg-[#370232]/20" />
          <span className="h-2 w-6 rounded bg-[#370232]/20" />
        </motion.div>
        <motion.div style={h1} className="font-[family-name:var(--font-hobeaux)] text-lg leading-none text-[#370232]">
          SHIP IT
        </motion.div>
        <motion.div style={grid} className="grid grid-cols-3 gap-1.5 h-10">
          <span className="rounded bg-[#FFD000]/40 border border-[#FFD000]" />
          <span className="rounded bg-[#370232]/8 border border-[#370232]/15" />
          <span className="rounded bg-[#370232]/8 border border-[#370232]/15" />
        </motion.div>
        <motion.div style={btn} className="relative mt-auto mr-14 self-start">
          <span style={loop("sv-press", "3.2s")} className="block rounded-md bg-[#FFD000] border-2 border-[#370232] px-3 py-1 font-mono text-[9px] font-bold text-[#370232] shadow-[2px_2px_0_#370232]">
            GO →
          </span>
          <span style={loop("sv-cursor", "3.2s")} className="absolute -bottom-3 -right-3">
            <MousePointer2 className="h-5 w-5 fill-[#370232] text-white" />
          </span>
        </motion.div>
      </div>
    </div>
  );
}

function Badge({ children, className, progress, at }: { children: React.ReactNode; className: string; progress: MotionValue<number>; at: number }) {
  const a = useAppear(progress, at, at + 0.08);
  return (
    <motion.span style={a} className={cn("absolute z-10 rounded-full bg-[#370232] px-2 py-0.5 font-mono text-[8px] font-bold tracking-widest text-[#FFD000] shadow-md", className)}>
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ 02 BACKEND */

// Architecture graph: client → load balancer → services → stores.
const NODES = {
  client: { x: 34, y: 100, label: "CLIENT" },
  lb: { x: 140, y: 100, label: "GATEWAY" },
  auth: { x: 262, y: 32, label: "AUTH" },
  api: { x: 262, y: 100, label: "API" },
  jobs: { x: 262, y: 168, label: "WORKERS" },
  db: { x: 392, y: 62, label: "POSTGRES" },
  cache: { x: 392, y: 140, label: "REDIS" },
};
type NodeId = keyof typeof NODES;
const EDGES: [NodeId, NodeId, number][] = [
  ["client", "lb", 1.6],
  ["lb", "auth", 2.2],
  ["lb", "api", 1.8],
  ["lb", "jobs", 2.6],
  ["api", "db", 2],
  ["api", "cache", 1.5],
  ["jobs", "db", 2.8],
];
const edgePath = (a: NodeId, b: NodeId) => {
  const p = NODES[a];
  const q = NODES[b];
  const mx = (p.x + q.x) / 2;
  return `M${p.x} ${p.y} C${mx} ${p.y} ${mx} ${q.y} ${q.x} ${q.y}`;
};

const LOGS = [
  ["POST", "/v1/orders", "201", "18ms"],
  ["GET", "/v1/users/42", "200", "6ms"],
  ["GET", "/v1/feed", "200", "11ms"],
  ["POST", "/v1/auth/token", "200", "9ms"],
  ["PUT", "/v1/cart", "204", "7ms"],
  ["GET", "/v1/search?q=", "200", "14ms"],
];

function BackendScene({ progress }: { progress: MotionValue<number> }) {
  const graph = useAppear(progress, 0.35, 0.6);
  const draw = useTransform(progress, [0.4, 0.8], [1, 0]);
  const logs = useAppear(progress, 0.7, 0.9);
  return (
    <div className="flex h-full flex-col gap-3">
      <motion.svg style={graph} viewBox="0 0 430 200" className="w-full flex-1 min-h-0" aria-hidden="true">
        {EDGES.map(([a, b]) => (
          <g key={a + b}>
            <path d={edgePath(a, b)} stroke="#4A0E44" strokeWidth="3" fill="none" />
            <motion.path d={edgePath(a, b)} stroke="#FFD000" strokeOpacity="0.55" strokeWidth="1.5" fill="none" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: draw }} />
          </g>
        ))}
        {EDGES.map(([a, b, dur], i) => (
          <circle key={"p" + a + b} r="3.5" fill="#FFD000" style={{ filter: "drop-shadow(0 0 4px #FFD000)" }}>
            <animateMotion dur={`${dur}s`} begin={`${i * 0.3}s`} repeatCount="indefinite" path={edgePath(a, b)} />
          </circle>
        ))}
        {(Object.keys(NODES) as NodeId[]).map((id) => (
          <ServiceNode key={id} id={id} />
        ))}
      </motion.svg>
      <motion.div style={logs} className="h-[66px] rounded-lg border border-white/10 bg-black/40 px-3 py-1.5 overflow-hidden font-mono text-[9px] leading-[1.75]">
        <div style={loop("sv-scroll-up", "9s", "linear")}>
          {[...LOGS, ...LOGS].map(([m, path, code, t], i) => (
            <div key={i} className="flex gap-2 whitespace-nowrap">
              <span className="w-9 text-[#FFD000]">{m}</span>
              <span className="flex-1 text-[#D1B8CE] truncate">{path}</span>
              <span className="text-[#F2EEE5]">{code}</span>
              <span className="w-9 text-right text-[#A3849F]">{t}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function ServiceNode({ id }: { id: NodeId }) {
  const n = NODES[id];
  const store = id === "db" || id === "cache";
  const hot = id === "lb";
  const w = hot ? 64 : 58;
  return (
    <g transform={`translate(${n.x - w / 2} ${n.y - 17})`}>
      <rect width={w} height="34" rx="7" fill={hot ? "#4A0E44" : "#370232"} stroke={hot ? "#FFD000" : "#744470"} strokeWidth="1.5" />
      {store ? (
        <ellipse cx={w / 2} cy="11" rx="10" ry="3.5" fill="none" stroke="#D1B8CE" strokeWidth="1.2" />
      ) : (
        // A 1U server face: two blinking status LEDs.
        [0, 1].map((k) => (
          <circle key={k} cx={8 + k * 7} cy="11" r="2.2" fill={k ? "#FFD000" : "#F2EEE5"} style={loop("sv-blink", `${1.1 + k * 0.7}s`, "steps(1)")} />
        ))
      )}
      <text x={w / 2} y="27" textAnchor="middle" fontFamily="var(--font-geist-mono), monospace" fontSize="7.5" letterSpacing="1" fill={hot ? "#FFD000" : "#D1B8CE"}>
        {n.label}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ 03 DATA */

const ROWS = [
  ["#1042", "rikaz@…", "$129.00"],
  ["#1043", "sana@…", "$48.50"],
  ["#1044", "omar@…", "$310.20"],
  ["#1045", "lee@…", "$22.00"],
  ["#1046", "ana@…", "$87.75"],
];

function DataScene({ progress }: { progress: MotionValue<number> }) {
  const dbs = useAppear(progress, 0.35, 0.55);
  const table = useAppear(progress, 0.5, 0.7);
  const cache = useAppear(progress, 0.65, 0.85);
  const hit = useTransform(progress, [0.7, 1], ["0%", "94%"]);
  return (
    <div className="grid h-full grid-cols-[0.9fr_1.1fr] gap-3">
      {/* Primary + replicas, with replication traffic */}
      <motion.div style={dbs} className="relative rounded-xl border border-white/10 bg-[#140112]/60 p-2">
        <svg viewBox="0 0 200 230" className="h-full w-full" aria-hidden="true">
          <path id="rep-a" d="M100 92 C100 130 50 130 50 162" stroke="#5A1653" strokeWidth="2" fill="none" strokeDasharray="4 4" />
          <path id="rep-b" d="M100 92 C100 130 150 130 150 162" stroke="#5A1653" strokeWidth="2" fill="none" strokeDasharray="4 4" />
          {["rep-a", "rep-b"].map((p, i) => (
            <circle key={p} r="3" fill="#FFD000">
              <animateMotion dur="1.6s" begin={`${i * 0.8}s`} repeatCount="indefinite">
                <mpath href={`#${p}`} />
              </animateMotion>
            </circle>
          ))}
          <Cylinder x={70} y={22} w={60} h={70} label="PRIMARY" hot />
          <Cylinder x={24} y={160} w={52} h={50} label="REPLICA" />
          <Cylinder x={124} y={160} w={52} h={50} label="REPLICA" />
        </svg>
      </motion.div>

      <div className="flex min-h-0 flex-col gap-3">
        {/* Rows streaming out of a query */}
        <motion.div style={table} className="flex-1 min-h-0 rounded-xl border border-[#FFD000]/40 bg-[#140112] overflow-hidden flex flex-col">
          <div className="px-2.5 py-1.5 font-mono text-[9px] text-[#F2EEE5] border-b border-white/10 whitespace-nowrap overflow-hidden">
            <span className="text-[#FFD000]">SELECT</span> id, email, total <span className="text-[#FFD000]">FROM</span> orders
          </div>
          <div className="relative flex-1 overflow-hidden">
            <div style={loop("sv-scroll-up", "7s", "linear")} className="absolute inset-x-0 top-0">
              {[...ROWS, ...ROWS].map((r, i) => (
                <div key={i} className="grid grid-cols-[3rem_1fr_auto] px-2.5 py-[3px] font-mono text-[9px] text-[#D1B8CE] border-b border-white/5">
                  <span className="text-[#A3849F]">{r[0]}</span>
                  <span>{r[1]}</span>
                  <span className="text-[#F2EEE5]">{r[2]}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
        {/* Cache hit rate + latency */}
        <motion.div style={cache} className="rounded-xl border border-white/10 bg-[#4A0E44] p-2.5 font-mono text-[9px] text-[#D1B8CE]">
          <div className="flex justify-between">
            <span>REDIS HIT RATE</span>
            <span className="text-[#FFD000] font-bold">94%</span>
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-[#370232] overflow-hidden">
            <motion.div style={{ width: hit }} className="h-full rounded-full bg-[#FFD000]" />
          </div>
          <div className="mt-2 flex items-end gap-[3px] h-5">
            {Array.from({ length: 18 }, (_, i) => (
              <span
                key={i}
                className="flex-1 origin-bottom rounded-sm bg-[#FFD000]/70"
                style={{ height: `${30 + ((i * 37) % 70)}%`, ...loop("sv-bar", `${1.4 + (i % 5) * 0.3}s`, "ease-in-out", i * -0.17) }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Cylinder({ x, y, w, h, label, hot }: { x: number; y: number; w: number; h: number; label: string; hot?: boolean }) {
  const ry = w * 0.18;
  const fill = hot ? "#FFD000" : "#5A1653";
  const ink = hot ? "#370232" : "#F2EEE5";
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 ${ry} V${h - ry} A${w / 2} ${ry} 0 0 0 ${w} ${h - ry} V${ry}`} fill={fill} stroke="#370232" strokeWidth="1.5" />
      {[0.38, 0.66].map((f) => (
        <path key={f} d={`M0 ${h * f} A${w / 2} ${ry} 0 0 0 ${w} ${h * f}`} fill="none" stroke={ink} strokeOpacity="0.35" strokeWidth="1.2" />
      ))}
      <ellipse cx={w / 2} cy={ry} rx={w / 2} ry={ry} fill={hot ? "#FFE15C" : "#744470"} stroke="#370232" strokeWidth="1.5" />
      <text x={w / 2} y={h + 13} textAnchor="middle" fontFamily="var(--font-geist-mono), monospace" fontSize="8" letterSpacing="1" fill="#D1B8CE">
        {label}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ 04 DEVOPS */

const STEPS = ["BUILD", "TEST", "DEPLOY"];
const REGIONS = ["us-east-1", "eu-west-1", "ap-south-1"];

function DevopsScene({ progress }: { progress: MotionValue<number> }) {
  const regions = useAppear(progress, 0.65, 0.85);
  const uptime = useAppear(progress, 0.75, 0.95);
  return (
    <div className="flex h-full flex-col gap-3">
      {/* Pipeline: stages tick off on arrival, a fresh run keeps looping underneath */}
      <div>
        <div className="flex items-center gap-2">
          {STEPS.map((s, i) => (
            <Step key={s} label={s} progress={progress} at={0.4 + i * 0.1} />
          ))}
        </div>
        <div className="mt-2 h-1 rounded-full bg-[#140112] overflow-hidden">
          <div style={loop("sv-fill", "4s", "ease-out")} className="h-full w-full origin-left rounded-full bg-[#FFD000]" />
        </div>
      </div>

      {/* Containers shipping to regions */}
      <motion.div style={regions} className="grid flex-1 min-h-0 grid-cols-3 gap-2">
        {REGIONS.map((r, i) => (
          <div key={r} className="relative rounded-lg border border-white/10 bg-[#140112]/70 p-2 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span style={loop("sv-ping", "1.8s", "ease-out", i * 0.6)} className="absolute inset-0 rounded-full bg-[#FFD000]" />
                <span className="relative h-2 w-2 rounded-full bg-[#FFD000]" />
              </span>
              <span className="font-mono text-[8px] tracking-widest text-[#F2EEE5]">{r}</span>
            </div>
            {/* Rack of pods; a fresh container ships across on each deploy */}
            <div className="relative my-1.5 flex flex-1 flex-col justify-center gap-1">
              {[0, 1, 2].map((u) => (
                <div key={u} className="flex h-4 items-center gap-1 rounded-[3px] border border-white/10 bg-[#370232] px-1.5">
                  <span style={loop("sv-blink", `${0.9 + u * 0.4}s`, "steps(1)", i * 0.3)} className="h-1.5 w-1.5 rounded-full bg-[#FFD000]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2EEE5]/60" />
                  <span className="ml-auto h-1 w-1/3 rounded-full bg-white/10" />
                </div>
              ))}
              <span style={loop("sv-ship", "3s", "linear", i * 0.9)} className="absolute left-0 top-1/2 -mt-2.5 h-5 w-7 rounded-[3px] bg-[#FFD000] border border-[#370232] shadow-[0_0_10px_rgba(255,208,0,0.5)]" />
            </div>
            <span className="font-mono text-[8px] text-[#A3849F]">v2.4.1 · 3 pods</span>
          </div>
        ))}
      </motion.div>

      {/* Uptime record */}
      <motion.div style={uptime} className="rounded-lg border border-white/10 bg-[#140112] px-3 py-2">
        <div className="flex justify-between font-mono text-[9px]">
          <span className="text-[#D1B8CE]">UPTIME · 90 DAYS</span>
          <span className="font-bold text-[#FFD000]">99.99%</span>
        </div>
        <div className="mt-1.5 flex gap-[2px] h-3">
          {Array.from({ length: 45 }, (_, i) => (
            <span key={i} className={cn("flex-1 rounded-[1px]", i === 31 ? "bg-[#744470]" : "bg-[#FFD000]")} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function Step({ label, progress, at }: { label: string; progress: MotionValue<number>; at: number }) {
  const bg = useTransform(progress, [at, at + 0.08], ["rgba(255,208,0,0)", "rgba(255,208,0,1)"]);
  const color = useTransform(progress, [at, at + 0.08], ["#D1B8CE", "#370232"]);
  const check = useTransform(progress, [at + 0.04, at + 0.1], [0, 1]);
  return (
    <motion.div style={{ backgroundColor: bg, color }} className="flex-1 rounded-lg border-2 border-[#FFD000]/60 py-2 flex items-center justify-center gap-1.5 font-mono text-[10px] font-bold tracking-widest">
      <motion.span style={{ opacity: check, scale: check }}>
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </motion.span>
      {label}
    </motion.div>
  );
}
