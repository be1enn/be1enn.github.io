import gsap from "gsap";
import { swipe } from "./reader";
export function story(state: { still: boolean }) {
  const d = document.querySelector<HTMLDialogElement>("#portraits")!;
  const slides = Array.from(d.querySelectorAll<HTMLElement>(".shot"));
  const markers = Array.from(
    d.querySelectorAll<HTMLButtonElement>("[data-shot]"),
  );
  const play = d.querySelector<HTMLButtonElement>(".playStory")!;
  let current = 0,
    playing = false;
  let sequence: gsap.core.Timeline | undefined;
  function cut(n: number) {
    sequence?.kill();
    current = (n + slides.length) % slides.length;
    slides.forEach((slide, i) => (slide.hidden = i !== current));
    markers.forEach((b, i) => {
      b.setAttribute("aria-pressed", String(i === current));
      b.querySelector("i")!.style.width = i <= current ? "100%" : "0%";
    });
    const shot = slides[current],
      image = shot.querySelector(".stillFrame img")!;
    sequence = gsap.timeline();
    if (!state.still) {
      sequence
        .fromTo(
          shot.querySelector(".stillFrame"),
          { clipPath: "inset(0 0 0 75%)" },
          { clipPath: "inset(0 0 0 0%)", duration: 1.15, ease: "power4.out" },
          0,
        )
        .fromTo(
          image,
          { scale: 1.015 },
          { scale: 1.095, duration: 9, ease: "none" },
          0,
        )
        .fromTo(
          shot.querySelectorAll(".caption > *"),
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.14,
            ease: "power3.out",
          },
          0.14,
        )
        .fromTo(
          shot.querySelector(".haze"),
          { opacity: 0.1, scale: 1.3 },
          { opacity: 0.52, scale: 1.08, duration: 6 },
          0,
        );
    }
    if (playing)
      sequence
        .fromTo(
          markers[current].querySelector("i"),
          { width: "0%" },
          { width: "100%", duration: 9, ease: "none" },
          0,
        )
        .call(
          () => {
            if (current + 1 === slides.length) {
              playing = false;
              label();
            } else cut(current + 1);
          },
          [],
          9,
        );
    label();
  }
  function label() {
    play.ariaLabel = playing ? "Pausar historia" : "Reproducir historia";
    play.textContent = playing ? "Ⅱ" : "▷";
  }
  function manual(n: number) {
    playing = false;
    cut(n);
  }
  play.onclick = () => {
    if (playing) {
      playing = false;
      sequence?.pause();
      label();
    } else {
      playing = true;
      if (sequence?.paused()) {
        sequence.resume();
        label();
      } else cut(current === slides.length - 1 ? 0 : current);
    }
  };
  markers.forEach((btn, i) => (btn.onclick = () => manual(i)));
  d.querySelectorAll<HTMLButtonElement>("[data-shift]").forEach(
    (b) => (b.onclick = () => manual(current + Number(b.dataset.shift))),
  );
  slides.forEach((el) => {
    const hit = el.querySelector("button")!;
    hit.onclick = () => manual(current + 1);
    swipe(hit, (n) => manual(current + n));
  });
  document.addEventListener("keydown", (e) => {
    if (!d.open) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      manual(current + (e.key === "ArrowRight" ? 1 : -1));
    }
  });
  d.addEventListener("close", () => sequence?.kill());
  document.querySelectorAll("[data-open=portraits]").forEach((b) =>
    b.addEventListener("click", () => {
      playing = !state.still;
      cut(0);
    }),
  );
}

