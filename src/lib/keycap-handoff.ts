import type { Keycap } from "@/components/ui/keycap-orb";

// The caps that leave the hero orb and land in Philosophy's skill row.
// They take the orb's front-centre slots, so the gaps they leave face the viewer.
export const HANDOFF_KEYS: Keycap[] = [
  { label: "HTML", finish: "ink" },
  { label: "CSS", finish: "cobalt" },
  { label: "JS", finish: "lime" },
  { label: "TS", finish: "ash" },
  { label: "React", finish: "ink" },
  { label: "Next", finish: "cobalt" },
  { label: "Node", finish: "ash" },
  { label: "SQL", finish: "ink" },
  { label: "Docker", finish: "cobalt" },
  { label: "⌘", finish: "lime" },
];

export const KEYCAP_PALETTE = {
  ink: { cap: "#5A1653", legend: "#F2EEE5" },
  ash: { cap: "#744470", legend: "#FFD000" },
  glass: { cap: "#4A0E44", legend: "#FFD000" },
  cobalt: { cap: "#4A0E44", legend: "#FFD000" },
  lime: { cap: "#FFD000", legend: "#370232" },
};

// 1 = cap i has left the orb. Written by the flying caps on scroll, read by the orb every frame.
export const detachedCaps = new Float32Array(HANDOFF_KEYS.length);
