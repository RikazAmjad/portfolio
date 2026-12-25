import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Shared by every page: the logo steps aside while you read down, and [data-live] parts only animate while on screen. */
export function liven(el: HTMLElement) {
  let last = scrollY;
  const nav = () => {
    el.dataset.nav = scrollY < innerHeight * 0.3 ? "top" : scrollY > last ? "down" : scrollY < last ? "up" : el.dataset.nav ?? "down";
    last = scrollY;
  };
  nav();
  window.addEventListener("scroll", nav, { passive: true });
  const live = gsap.utils.toArray<HTMLElement>("[data-live]", el).map((n) => ScrollTrigger.create({ trigger: n, start: "top bottom", end: "bottom top", toggleClass: "is-live" }));
  // A page you left stays in the document, hidden, so its nav state has to go with it.
  return () => { window.removeEventListener("scroll", nav); live.forEach((s) => s.kill()); delete el.dataset.nav; };
}
