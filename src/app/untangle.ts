"use server";

import { headers } from "next/headers";
import { untangleProblem, type UntangleResult } from "@/lib/untangle-problem";

/** Anyone can call this, so the checks and limits live in untangleProblem, not on the page. */
export async function untangle(problem: string, trap: string): Promise<UntangleResult> {
  if (trap) return "failed"; // people never see this field, so only a bot fills it in
  // Vercel sets this header itself, so a visitor can't fake a new address to get around the limit.
  const visitor = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  return untangleProblem(problem, visitor);
}
