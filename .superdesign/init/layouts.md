# Layouts

Root layout wraps every page with fonts, SmoothScrollProvider (Lenis), PreloaderProvider, CustomCursor and Navbar.

### `src/app/layout.tsx`

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk, Fraunces } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { PreloaderProvider } from "@/components/providers/PreloaderProvider";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { Navbar } from "@/components/navigation/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["italic", "normal"],
});

const hobeaux = localFont({
  src: "../../public/fonts/Hobeaux-Bold.woff2",
  variable: "--font-hobeaux",
  weight: "700",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rikaz Amjad — Software Engineer",
  description:
    "Original high-performance software engineering portfolio featuring 3D procedural WebGL shaders, scroll choreography, distributed systems architecture, and fluid kinetic design.",
  keywords: [
    "Software Engineer",
    "Creative Development",
    "Three.js",
    "WebGL",
    "Distributed Systems",
    "Next.js App Router",
    "TypeScript",
    "React",
  ],
  authors: [{ name: "Rikaz Amjad" }],
  openGraph: {
    title: "Rikaz Amjad — Software Engineer",
    description: "Bridging distributed systems scalability with precision spatial WebGL interaction.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`fluid ${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${fraunces.variable} ${hobeaux.variable} antialiased selection:bg-[#FFD000] selection:text-[#370232]`}
    >
      <head>
        {/* Preload Critical Display Font for Instant First-Frame Paint */}
        <link
          rel="preload"
          href="/fonts/Hobeaux-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body
        suppressHydrationWarning
        className="relative min-h-screen bg-[#370232] text-[#F2EEE5] overflow-x-hidden font-sans"
      >
        <PreloaderProvider>
          <SmoothScrollProvider>
            {/* Custom Precision Magnetic & Gooey Cursor */}
            <CustomCursor />

            {/* Sticky Adaptive Header - Visible on Frame 1 */}
            <Navbar />

            {/* Main Spatial Narrative Content - Paints Instantly */}
            <main className="relative w-full">{children}</main>
          </SmoothScrollProvider>
        </PreloaderProvider>
      </body>
    </html>
  );
}

```

### `src/components/navigation/Navbar.tsx`

```tsx
"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

/**
 * Optical Microscope Loupe for the Brand Name.
 * Magnifies the typography under the cursor (1.5x scale) within an optical bezel.
 */
function MicroscopeBrandName() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      data-microscope="true"
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      className="relative hidden sm:flex flex-col select-none py-1 px-1.5 -my-1 -mx-1.5 cursor-crosshair"
    >
      {/* ── Base Normal Layer (1x Cream) ── */}
      <div className="flex flex-col">
        <span className="font-mono text-[11px] font-bold tracking-widest text-[#F2EEE5] uppercase whitespace-nowrap">
          RIKAZ AMJAD
        </span>
        <span className="font-mono text-[9px] tracking-wider text-[#F2EEE5]/70 uppercase whitespace-nowrap">
          software engineer
        </span>
      </div>

      {/* ── Microscope Magnification Lens Overlay ── */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none overflow-visible"
          style={{ zIndex: 100 }}
        >
          {/* Zoomed Lens Content (Clipped to circular aperture) */}
          <div
            className="absolute inset-0 flex flex-col justify-center"
            style={{
              clipPath: `circle(36px at ${coords.x}px ${coords.y}px)`,
              WebkitClipPath: `circle(36px at ${coords.x}px ${coords.y}px)`,
              transformOrigin: `${coords.x}px ${coords.y}px`,
              transform: "scale(1.52)",
              backgroundColor: "#370232",
              filter: "contrast(1.2) brightness(1.12)",
            }}
          >
            <span
              className="font-mono text-[11px] font-black tracking-widest text-[#F2EEE5] uppercase whitespace-nowrap"
              style={{
                textShadow: "0 0 8px rgba(242, 238, 229, 0.6), 0 0 1px #F2EEE5",
              }}
            >
              RIKAZ AMJAD
            </span>
            <span className="font-mono text-[9px] font-semibold tracking-wider text-[#F2EEE5]/90 uppercase whitespace-nowrap">
              software engineer
            </span>
          </div>

          {/* Microscope Optical Bezel / Ring */}
          <div
            style={{
              position: "absolute",
              left: coords.x,
              top: coords.y,
              width: 72,
              height: 72,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              border: "1.5px solid #F2EEE5",
              boxShadow:
                "0 0 16px rgba(242, 238, 229, 0.35), inset 0 0 12px rgba(242, 238, 229, 0.15)",
              background:
                "radial-gradient(circle, rgba(242, 238, 229, 0.08) 0%, rgba(55, 2, 50, 0.25) 75%, transparent 100%)",
            }}
          >
            {/* Crosshair Hairline Reticle */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
              <div className="w-3 h-[1px] bg-[#F2EEE5]" />
              <div className="h-3 w-[1px] bg-[#F2EEE5] absolute" />
            </div>

            {/* Calibration Ticks at cardinal directions */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-[1px] bg-[#F2EEE5]/70" />
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-[1px] bg-[#F2EEE5]/70" />
            <div className="absolute left-1 top-1/2 -translate-y-1/2 h-1.5 w-[1px] bg-[#F2EEE5]/70" />
            <div className="absolute right-1 top-1/2 -translate-y-1/2 h-1.5 w-[1px] bg-[#F2EEE5]/70" />
          </div>
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Architecture", href: "#architecture", num: "01" },
    { label: "Selected Works", href: "#works", num: "02" },
    { label: "Engineering Story", href: "#story", num: "03" },
    { label: "Field Notes", href: "#notes", num: "04" },
    { label: "Dispatch Terminal", href: "#contact", num: "05" },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 w-full pointer-events-none"
      >
        <nav className="mx-auto flex w-full max-w-[94rem] items-center justify-between px-6 py-6 md:px-12 pointer-events-auto">
          {/* Monogram Brandmark with Microscope Loupe */}
          <a
            href="#"
            aria-label="Rikaz Amjad Home"
            className="group flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <img
              src="/logo.png"
              alt="Logo"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain select-none pointer-events-none"
            />
            <MicroscopeBrandName />
          </a>

          {/* Magnetic Hamburger Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            data-magnetic="true"
            aria-label={isOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
            className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-full border border-[#F2EEE5]/20 bg-[#F2EEE5]/10 p-3 outline-none backdrop-blur-md transition-colors hover:border-[#F2EEE5]/40"
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="block h-[1.5px] w-5 bg-[#F2EEE5] origin-center"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -2 } : { rotate: 0, y: 0 }}
              className="block h-[1.5px] w-5 bg-[#F2EEE5] origin-center"
            />
          </button>
        </nav>
      </motion.header>

      {/* Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#140112] p-8 md:p-16"
          >
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,208,0,0.06),transparent_50%)] pointer-events-none" />

            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <span className="font-mono text-xs font-semibold tracking-widest text-[#FFD000] uppercase">
                // SYSTEM NAVIGATION
              </span>
              <span className="font-mono text-xs tracking-wider text-[#F2EEE5]/40 uppercase">
                STATUS: ONLINE
              </span>
            </div>

            <div className="my-auto flex flex-col gap-4 sm:gap-6">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  data-cursor-text="GOTO"
                  className="group flex items-baseline gap-4 text-3xl font-bold tracking-tight text-[#F2EEE5] transition-colors hover:text-[#FFD000] sm:text-5xl md:text-6xl font-['Hobeaux',cursive,sans-serif]"
                >
                  <span className="font-mono text-xs sm:text-sm font-normal text-[#FFD000]/60 transition-colors group-hover:text-[#FFD000]">
                    ({item.num})
                  </span>
                  <span>{item.label}</span>
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between font-mono text-xs text-[#F2EEE5]/60">
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="https://white-tildi-78.tiiny.site"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#FFD000] font-bold hover:underline transition-colors"
                >
                  CV / RESUME ↗
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FFD000] transition-colors"
                >
                  GITHUB
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FFD000] transition-colors"
                >
                  LINKEDIN
                </a>
              </div>
              <p className="tracking-widest uppercase">
                DESIGNED &amp; ENGINEERED // 2026
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;

```

### `src/components/providers/SmoothScrollProvider.tsx`

```tsx
"use client";

import { useEffect, useRef, ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis with crisp, responsive deceleration parameters
    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.5,
      wheelMultiplier: 1.0,
    });
    lenisRef.current = lenis;

    // Connect Lenis scroll to GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis via GSAP's unified ticker for zero-latency frame synchronization
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(500, 33);

    // Provide global reference for programmatic scrolling (e.g., Back to Top button)
    if (typeof window !== "undefined") {
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

```

### `src/components/sections/Footer.tsx`

```tsx
"use client";

import * as React from "react";
import PushpinTearFooter from "@/components/ui/pushpin-tear-footer";

export function Footer() {
  return (
    <footer id="footer" className="relative w-full overflow-hidden bg-[#370232] z-20">
      <PushpinTearFooter
        brand="rikaz"
        name="rikaz amjad"
        logo={
          <span className="font-['Hobeaux',cursive,sans-serif] text-2xl font-bold tracking-tight text-[#FFD000] select-none hover:opacity-90 transition-opacity">
            Rikaz Amjad
          </span>
        }
        logoHref="#hero"
        sheet="#370232"
        paper="#F2EEE5"
        sheetInk="#F2EEE5"
        paperInk="#370232"
        pinColor="#FFD000"
        fontSans="var(--font-geist-sans), system-ui, -apple-system, sans-serif"
        email="rikazamjad@gmail.com"
        newsletter={{
          label: "Let me know what you think and let's build it",
          placeholder: "your@email.com",
        }}
        status={{
          label: "open for the system you want",
          href: "mailto:rikazamjad@gmail.com",
        }}
        mark=""
        timeZone="Asia/Karachi"
        timeLabel="PKT"
        socials={[
          { icon: "github", label: "GitHub", href: "https://github.com" },
          { icon: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
          { icon: "x", label: "X / Twitter", href: "https://x.com" },
        ]}
        columns={[
          {
            title: "Navigate",
            links: [
              { label: "01 // Architecture", href: "#architecture" },
              { label: "02 // Selected Works", href: "#works" },
              { label: "03 // Engineering Matrix", href: "#matrix" },
              { label: "04 // Field Notes", href: "#notes" },
              { label: "05 // Dispatch", href: "#contact" },
            ],
            cta: { label: "dispatch.", href: "#contact" },
          },
          {
            title: "Connect",
            links: [
              { label: "GitHub", href: "https://github.com" },
              { label: "LinkedIn", href: "https://linkedin.com" },
              { label: "X / Twitter", href: "https://x.com" },
              { label: "Terminal Console", href: "#contact" },
            ],
            cta: { label: "email.", href: "mailto:rikazamjad@gmail.com" },
          },
        ]}
        sideLinks={[
          { icon: "globe", label: "rikazamjad.com", href: "https://rikazamjad.com" },
          { icon: "doc", label: "Get CV", href: "https://white-tildi-78.tiiny.site" },
        ]}
        chat={{ label: "let's talk", href: "mailto:rikazamjad@gmail.com" }}
        copyright="© 2026 Rikaz Amjad"
        // credit="crafted with precision & physics"
        handle={{ label: "rikazamjad@gmail.com", href: "mailto:rikazamjad@gmail.com" }}
      />
    </footer>
  );
}

export default Footer;

```

