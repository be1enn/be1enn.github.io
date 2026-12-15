import { story } from "./story";
import { archive } from "./archive";
import { readers, exhibition } from "./reader";
import { setupShowcase } from "./showcase";
import gsap from "gsap";
export function bind(state: { still: boolean; p: number }) {
  const $ = (x: string) => document.querySelector<HTMLElement>(x)!;
  const all = (x: string) =>
    Array.from(document.querySelectorAll<HTMLElement>(x));

  all("[data-open]").forEach(
    (b) =>
      (b.onclick = () => {
        const d = document.getElementById(b.dataset.open!) as HTMLDialogElement;
        d.showModal();
        if (!state.still)
          gsap.fromTo(
            d,
            { clipPath: "inset(48% 0)" },
            { clipPath: "inset(0% 0)", duration: 0.62, ease: "power4.out" },
          );
      }),
  );
  all("dialog").forEach((d) => {
    d.setAttribute("aria-label", d.querySelector("h3")!.textContent);
    d.querySelector("button")!.onclick = () => (d as HTMLDialogElement).close();
    d.onclose = () => d.querySelectorAll("video").forEach((v) => v.pause());
  });
  exhibition(state);
  readers(state);
  archive(state);
  story(state);
  const view = new URLSearchParams(location.search).get("ver");
  const views: Record<string, string> = {
    obras: "catalog",
    manual: "piece0",
    contacto: "credits",
    historia: "portraits",
    memoria: "meetings",
    academia: "archive",
  };
  if (view && Object.hasOwn(views, view)) {
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLButtonElement>(
          '[data-open="' + views[view] + '"]:not([data-year])',
        )
        ?.click(),
    );
  }
  setupShowcase();
  all(".signal").forEach((n) => (n.innerHTML = "<i></i>".repeat(64)));
  const bars = all(".signal i"),
    cli = $("#cli") as HTMLInputElement;
  let mode = "sin",
    code = false,
    phase = 0;
  const source = "y = Math.sin(x + t)";
  $("form").onsubmit = (e) => {
    e.preventDefault();
    const raw = cli.value.trim().toLowerCase();
    const c =
      (
        {
          seno: "sin",
          coseno: "cos",
          código: "code",
          codigo: "code",
        } as Record<string, string>
      )[raw] ?? raw;
    cli.value = "";
    code = c === "code";
    if (["sin", "cos", "code"].includes(c))
      all("[data-site]")
        .find((n) => n.innerText === "Laboratorio")
        ?.click();
    if (!state.still && (code || ["cos", "sin"].includes(c))) {
      phase = 0;
      gsap.fromTo(
        ".preview:not([hidden]) .signal i",
        { opacity: 0, scaleY: 0 },
        {
          opacity: 1,
          scaleY: 1,
          duration: 0.3,
          delay: code ? 1.45 : 0,
          stagger: 0.009,
          overwrite: true,
        },
      );
    }
    if (["cos", "sin"].includes(c)) mode = c;
    $("#log").textContent =
      c === "42"
        ? "✦ 101010"
        : c === "pi"
          ? "π ≈ 3.141592653589793"
          : c === "rgb"
            ? "✦ #ff0000 + #00ff00 + #0000ff"
            : c === "code" || c === mode
              ? source.replace("sin", mode)
              : "seno / coseno / código / pi / rgb / 42";
    draw();
  };
  function draw() {
    bars.forEach((bar, i) => {
      if (bar.closest("[hidden]")) return;
      const f = (mode === "sin" ? Math.sin : Math.cos)(i * 0.16 + phase);
      bar.style.transform =
        "translateY(" + f * 56 + "%) scaleY(" + (1 + f * 0.4) + ")";
    });
    all(".mock output").forEach(
      (o) =>
        (o.textContent = code
          ? source
              .replace("sin", mode)
              .slice(
                0,
                state.still ? source.length : 1 + (Math.floor(phase * 7) % 25),
              )
          : "f(x) = " + mode + "(x + t)"),
    );
  }
  draw();
  const slider = $("#radius") as HTMLInputElement;
  let r = 0,
    theta = 0;
  function position() {
    const a = 36 * Number(slider.value);
    $("#body").setAttribute("cx", String(a * Math.cos(theta)));
    $("#body").setAttribute("cy", String(-a * Math.sin(theta)));
  }
  function update() {
    r = Number(slider.value);
    $("#path").setAttribute("r", String(36 * r));
    $("#period").textContent =
      "r = " +
      r.toFixed(1) +
      "   —   T = 2π√(r³) = " +
      (2 * Math.PI * r ** 1.5).toFixed(2);
    position();
  }
  slider.oninput = update;
  update();
  let last = 0;
  function tick(ms: number) {
    requestAnimationFrame(tick);
    if (
      ms - last < 32 ||
      state.still ||
      document.hidden ||
      document.querySelector("dialog[open]")
    ) {
      if (state.still) last = ms;
      return;
    }
    const dt = Math.min(ms - last, 80) / 1000;
    last = ms;
    if (Math.abs(state.p - 2) < 0.83) {
      phase += dt * 2;
      draw();
    }
    if (Math.abs(state.p - 3) < 0.83) {
      theta += dt / r ** 1.5;
      position();
    }
  }
  requestAnimationFrame(tick);
  let audio: AudioContext | undefined;
  const sound = $("#sound");
  sound.onclick = async () => {
    if (!audio) {
      audio = new AudioContext();
      const gain = audio.createGain();
      gain.gain.value = 0;
      gain.gain.linearRampToValueAtTime(0.032, audio.currentTime + 2);
      gain.connect(audio.destination);
      for (const hz of [110, 164.81, 220.25, 329.63]) {
        const o = audio.createOscillator();
        o.frequency.value = hz;
        o.connect(gain);
        o.start();
      }
    } else if (audio.state === "running") await audio.suspend();
    else await audio.resume();
    sound.setAttribute("aria-pressed", String(audio.state === "running"));
  };
  addEventListener("pagehide", (e) => {
    if (!e.persisted) audio?.close();
  });
}
