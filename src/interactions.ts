import { readers } from "./reader";
import { setupShowcase } from "./showcase";
import gsap from "gsap";
export function bind(state: { still: boolean; p: number }) {
  const $ = (x: string) => document.querySelector<HTMLElement>(x)!;
  const all = (x: string) =>
    Array.from(document.querySelectorAll<HTMLElement>(x));

  const choose = (
    selector: string,
    fn: (b: HTMLElement, i: number) => void,
  ) => {
    const list = all(selector);
    list.forEach(
      (b, i) =>
        (b.onclick = () => {
          list.forEach((n) => n.setAttribute("aria-pressed", String(b === n)));
          fn(b, i);
        }),
    );
  };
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
  const left = $("#leftprint") as HTMLImageElement,
    right = $("#rightprint") as HTMLImageElement;
  const works = all(".wall button");
  let shown = works,
    index = 0;
  function slide(delta: number) {
    index = (index + delta + shown.length) % shown.length;
    left.hidden = shown.length < 2;
    right.hidden = shown.length < 3;
    left.src =
      shown[(index + shown.length - 1) % shown.length].querySelector(
        "img",
      )!.src;
    right.src = shown[(index + 1) % shown.length].querySelector("img")!.src;
    works.forEach((w) => (w.hidden = w !== shown[index]));
    $("#index").textContent = [index + 1, shown.length]
      .map((n) => String(n).padStart(2, "0"))
      .join(" / ");
    for (const key of ["#back", "#next"])
      ($(key) as HTMLButtonElement).disabled = shown.length === 1;
    if (!state.still)
      gsap.fromTo(
        shown[index],
        { xPercent: (delta || 1) * 47, rotationY: 35, opacity: 0.25 },
        {
          xPercent: 0,
          rotationY: 0,
          opacity: 1,
          duration: 0.63,
          ease: "power3.out",
          overwrite: true,
        },
      );
  }
  choose("[data-filter]", (b) => {
    shown = works.filter(
      (w) => !b.dataset.filter || w.dataset.kind === b.dataset.filter,
    );
    index = 0;
    slide(0);
  });
  $("#back").onclick = () => slide(-1);
  $("#next").onclick = () => slide(1);
  let x = 0;
  $(".wall").addEventListener("touchstart", (e) => (x = e.touches[0].clientX), {
    passive: true,
  });
  $(".wall").addEventListener("touchend", (e) => {
    const dx = x - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 50) slide(Math.sign(dx));
  });
  addEventListener("keydown", (e) => {
    if (Math.round(state.p) === 1 && !document.querySelector("dialog[open]")) {
      if (e.key === "ArrowRight") slide(1);
      if (e.key === "ArrowLeft") slide(-1);
    }
  });
  readers(state);
  const view = new URLSearchParams(location.search).get("ver");
  const views: Record<string, string> = {
    obras: "catalog",
    historia: "portraits",
    memoria: "meetings",
    academia: "archive",
  };
  if (view && Object.hasOwn(views, view)) {
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLButtonElement>('[data-open="' + views[view] + '"]')
        ?.click(),
    );
  }
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || state.still) return;
    if (Math.round(state.p) === 1)
      gsap.to(".wall button:not([hidden])", {
        rotationY: (e.clientX / innerWidth - 0.5) * 16,
        rotationX: (0.5 - e.clientY / innerHeight) * 14,
        duration: 0.45,
        overwrite: "auto",
      });
  });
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
    const c = cli.value.trim().toLowerCase();
    cli.value = "";
    code = c === "code";
    if (["sin", "cos", "code"].includes(c))
      all("[data-site]")
        .find((n) => n.innerText === "Lab")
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
              : "sin — cos — code — π? pi — rgb — 42";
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
