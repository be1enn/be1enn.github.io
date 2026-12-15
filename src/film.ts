import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const get = (s: string) => document.querySelector<HTMLElement>(s)!;
const root = document.documentElement,
  motion = get("#motion"),
  menu = get("#menu");
const en = root.lang === "en";
let still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sections = [...document.querySelectorAll("section")];
const state = { p: 0, x: 0, y: 0, still };
function progress() {
  const i = Math.max(
    0,
    sections.findLastIndex((s) => s.offsetTop <= scrollY + innerHeight * 0.5),
  );
  const a = sections.findLastIndex((s) => s.offsetTop <= scrollY + 1);
  const n = Math.max(0, a);
  state.p =
    n +
    Math.max(0, (scrollY - sections[n].offsetTop) / sections[n].offsetHeight);
  get(".counter strong").textContent = "0" + i;
  get(".counter i").style.width = Math.min(100, state.p * 25) + "%";
  document
    .querySelectorAll(".steps a")
    .forEach((a, j) => a.classList.toggle("active", i === j));
  document
    .querySelectorAll("nav a")
    .forEach((a, j) => a.classList.toggle("on", i === j + 1));
  get("#lang").setAttribute("href", (en ? "/" : "/en") + "#" + sections[i].id);
}
addEventListener("scroll", progress, { passive: true });
addEventListener("resize", progress);
progress();
let ctx: gsap.Context;
function direct(intro = false) {
  state.still = still;
  root.classList.toggle("still", still);
  motion.setAttribute("aria-pressed", String(still));
  motion.textContent = still ? "▶" : "Ⅱ";
  motion.ariaLabel = still
    ? en
      ? "Resume motion"
      : "Reanudar movimiento"
    : en
      ? "Pause motion"
      : "Pausar movimiento";
  if (!intro) return;
  ctx = gsap.context(() => {
    if (!still && intro && !location.hash) {
      gsap.from("h1>*", {
        yPercent: 35,
        opacity: 0,
        filter: "blur(12px)",
        duration: 1.15,
        stagger: 0.17,
        ease: "power3.out",
      });
      gsap.from(".copy small,.disc,.explore", {
        opacity: 0,
        duration: 1,
        delay: 0.45,
      });
    }
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#inicio",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      defaults: { ease: "none" },
    });
    for (const [i, target] of ["#tint", "#blue"].entries())
      gsap.to(target, {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sections[i + 1],
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    gsap.fromTo(
      "#colors",
      { opacity: 1 },
      {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#fisica",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    {
      for (const [i, selector] of [".lab", ".orbit", "#ana .notes"].entries()) {
        gsap.from(selector, {
          yPercent: 15 + i * 6,
          rotationX: i === 0 ? 34 : 0,
          ease: "none",
          scrollTrigger: {
            trigger: sections[i + 2],
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });
      }
    }
    gsap.fromTo(
      "#sky",
      { scale: 2.65, rotation: -13 },
      {
        immediateRender: false,
        scale: 1,
        rotation: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#fisica",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    tl.to("#wash", { opacity: 1, duration: 1 }, 0);
    tl.to("#sky", { scale: 2.65, rotation: -13, duration: 1 }, 0)
      .to(".copy", { yPercent: 28, opacity: 0, duration: 0.56 }, 0)
      .from("#print", { rotationY: 72, xPercent: 35, duration: 0.65 }, 0.35);
  });
}
direct(true);
motion.onclick = () => {
  still = !still;
  direct();
};
menu.onclick = () => {
  const open = get("nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  if (open) get("nav a").focus();
  else menu.focus({ preventScroll: true });
};
get("nav").onclick = () => {
  if (get("nav").classList.contains("open")) menu.click();
};
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && get("nav").classList.contains("open")) menu.click();
});
if (!document.fullscreenEnabled) get("#full").hidden = true;
get("#full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : root.requestFullscreen();
addEventListener("pointermove", (e) => {
  state.x = e.clientX / innerWidth - 0.5;
  state.y = e.clientY / innerHeight - 0.5;
});
const canvas = document.querySelector("canvas")!;
if (canvas.getContext("webgl2", { alpha: true, antialias: true }))
  import("./space").then((m) => m.start(canvas, state));
addEventListener("pagehide", (e) => {
  if (!e.persisted) ctx.revert();
});

import { bind } from "./interactions";
bind(state);
