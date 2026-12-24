"use client";

import { useTransform, motion, useScroll, MotionValue } from "motion/react";
import { useRef, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { CardVisual, type VisualKind } from "@/components/ui/stack-visuals";
import { ArrowUpRight, Sparkles } from "lucide-react";

export interface ProjectData {
  title: string;
  description: string;
  visual: VisualKind;
  /** Handwritten aside shown in the visual. */
  note: string;
  color: string;
  number?: string;
  category?: string;
  badge?: string;
  skills?: string[];
  textColor?: string;
}

export interface CardProps {
  i: number;
  title: string;
  description: string;
  visual: VisualKind;
  note: string;
  color: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  number?: string;
  category?: string;
  badge?: string;
  skills?: string[];
  textColor?: string;
}

export const Card = ({
  i,
  title,
  description,
  visual,
  note,
  color,
  progress,
  range,
  targetScale,
  number,
  category,
  badge,
  skills,
  textColor,
}: CardProps) => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(progress, range, [1, targetScale]);

  const isLightCard = color === "#FFD000" || color === "#F2EEE5" || textColor === "#370232" || textColor === "#140112";
  const mainTextClass = isLightCard ? "text-[#370232]" : "text-[#F2EEE5]";
  const mutedTextClass = isLightCard ? "text-[#370232]/80" : "text-[#F2EEE5]/80";
  const borderClass = isLightCard ? "border-[#370232]/15 shadow-[0_20px_50px_rgba(55,2,50,0.18)]" : "border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.5)]";
  // Skills are keycaps, matching the ones the hero orb hands down.
  const keycapClass = isLightCard ? "bg-[#370232] text-[#F2EEE5] border-black/50" : "bg-[#FFD000] text-[#370232] border-[#8a7000]";

  return (
    <div
      ref={container}
      className="min-h-screen flex items-center justify-center sticky top-0 py-8 px-4 sm:px-6"
    >
      <motion.div
        style={{
          backgroundColor: color,
          scale,
          top: `calc(7vh + ${i * 28}px)`,
        }}
        className={cn(
          "flex flex-col relative w-full max-w-[1020px] rounded-3xl p-6 sm:p-8 md:p-10 origin-top will-change-transform shadow-[0_24px_60px_rgba(0,0,0,0.35)] border overflow-hidden",
          borderClass
        )}
      >
        {/* Top Card Meta Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-current/10">
          <div className="flex items-center gap-3">
            <span className={cn("font-mono text-sm sm:text-base font-black tracking-widest", mainTextClass)}>
              {number || `0${i + 1}`}
            </span>
            {category && (
              <span className={cn("font-mono text-xs font-semibold tracking-widest uppercase opacity-75", mainTextClass)}>
                // {category}
              </span>
            )}
          </div>

          {badge && (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase shadow-sm",
                isLightCard
                  ? "bg-[#370232]/10 text-[#370232] border border-[#370232]/15"
                  : "bg-[#FFD000]/20 text-[#FFD000] border border-[#FFD000]/30"
              )}
            >
              <Sparkles className="w-3 h-3" />
              {badge}
            </span>
          )}
        </div>

        {/* Card Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 mt-6 items-stretch">
          {/* Left Column: Title & Description */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className={cn("text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight uppercase leading-[1.05] font-['Hobeaux',cursive,sans-serif]", mainTextClass)}>
                {title}
              </h2>
              <p className={cn("text-sm sm:text-base leading-relaxed", mutedTextClass)}>
                {description}
              </p>
            </div>

            {/* Skills & CTA */}
            <div className="pt-6 space-y-4">
              {skills && skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={cn(
                        "px-2.5 py-1.5 rounded-[8px] border-b-[4px] text-xs font-mono font-bold tracking-wide shadow-[0_4px_8px_rgba(20,1,18,0.2)]",
                        keycapClass
                      )}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div>
                <a
                  href="#contact"
                  className={cn(
                    "inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-bold tracking-wider uppercase underline underline-offset-4 transition-transform hover:translate-x-1",
                    isLightCard
                      ? "text-[#370232] hover:text-[#744470]"
                      : "text-[#FFD000] hover:text-[#F2EEE5]"
                  )}
                >
                  Explore System
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: coded scene; the character steps in as this card arrives */}
          <div className="lg:col-span-7">
            <CardVisual kind={visual} note={note} progress={scrollYProgress} />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export interface StackingCardsProps {
  projects?: ProjectData[];
  className?: string;
}

export const SKILL_CARDS_DATA: ProjectData[] = [
  {
    number: "01",
    category: "FRONTEND SYSTEMS",
    title: "DISCOVERY",
    badge: "Free 15 min call",
    description:
      "A deep dive into your product vision. High-performance interfaces, fluid motion systems, Next.js 16, TypeScript, and accessible responsive architecture.",
    skills: ["React 19", "Next.js", "TypeScript", "Tailwind v4", "Three.js"],
    visual: "frontend",
    note: "ships pixel-perfect",
    color: "#FFD000", // Signature Electric Gold
    textColor: "#370232",
  },
  {
    number: "02",
    category: "BACKEND ARCHITECTURE",
    title: "DESIGN",
    description:
      "Scalable RESTful & GraphQL microservices, async event loops, zero-copy serialization, and secure authentication flows.",
    skills: ["Node.js", "Express", "Python", "API Security", "GraphQL"],
    visual: "backend",
    note: "heavy-traffic ready",
    color: "#370232", // Signature Deep Plum Base
    textColor: "#F2EEE5",
  },
  {
    number: "03",
    category: "DATA & PERSISTENCE",
    title: "BUILD",
    description:
      "Relational schema design, caching topologies, analytical columnar storage, and query optimization for high-concurrency throughput.",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma ORM", "BigQuery"],
    visual: "data",
    note: "queries in ms",
    color: "#744470", // Signature Amethyst Elevated Plum
    textColor: "#F2EEE5",
  },
  {
    number: "04",
    category: "DEVOPS & CLOUD",
    title: "LAUNCH",
    badge: "It's live!",
    description:
      "Automated zero-downtime CI/CD pipelines, Docker containerization, AWS & Vercel edge deployment, and ongoing observability after shipping.",
    skills: ["Docker", "GitHub Actions", "AWS / Vercel", "Linux", "Kubernetes"],
    visual: "devops",
    note: "zero-downtime",
    color: "#F2EEE5", // Signature Warm Archival Cream (comes at last)
    textColor: "#370232",
  },
];

const Component = forwardRef<HTMLElement, StackingCardsProps>(
  ({ projects = SKILL_CARDS_DATA, className }, ref) => {
    const container = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
      target: container,
      offset: ["start start", "end end"],
    });

    return (
      <div
        ref={container}
        className={cn(
          "relative w-full bg-[#140112] text-white pt-16 pb-24 overflow-visible rounded-3xl md:rounded-[48px] shadow-[inset_0_2px_40px_rgba(0,0,0,0.6)]",
          className
        )}
      >
        {/* Subtle Background Radial & Grid Accent */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(116,68,112,0.18),transparent_60%)] pointer-events-none rounded-3xl md:rounded-[48px]" />

        {/* Section Header */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 mb-8 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-semibold tracking-widest text-[#FFD000] uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FFD000] animate-pulse" />
            ( 02 // TECHNICAL SKILL SET & CAPABILITIES )
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F2EEE5] uppercase font-['Hobeaux',cursive,sans-serif]">
            <span className="siglitos-pop-white">Core Engineering Stack</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#D1B8CE] leading-relaxed font-sans">
            Scroll down to inspect the full-stack architecture deck. Each layer scales and stacks cleanly into a cohesive engineering system.
          </p>
        </div>

        {/* Stack of Sticky Cascading Cards */}
        <div className="relative w-full">
          {projects.map((project, i) => {
            const targetScale = 1 - (projects.length - i) * 0.04;
            return (
              <Card
                key={`skill_card_${i}`}
                i={i}
                visual={project.visual}
                note={project.note}
                title={project.title}
                color={project.color}
                description={project.description}
                number={project.number}
                category={project.category}
                badge={project.badge}
                skills={project.skills}
                textColor={project.textColor}
                progress={scrollYProgress}
                range={[i * 0.22, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </div>
      </div>
    );
  }
);

Component.displayName = "StackingCards";

export default Component;
export { Component as StackingCards };

