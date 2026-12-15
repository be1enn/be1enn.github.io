import { sites } from "./sites";

export function setupShowcase() {
  const frame = document.querySelector<HTMLIFrameElement>("#live iframe")!;
  const viewer = document.getElementById("viewer")!;
  const device = document.getElementById("device")!;
  const zoom = document.getElementById("zoom")!;
  const live = document.getElementById("live")!;
  const wave = document.getElementById("wave")!;
  const buttons = Array.from(
    document.querySelectorAll<HTMLButtonElement>("[data-site]"),
  );
  const screens = Array.from(
    document.querySelectorAll<HTMLButtonElement>("[data-screen]"),
  );
  const sizes = [
    [1440, 900],
    [768, 1024],
    [390, 844],
  ];
  let screen = 0,
    large = false,
    near = false;
  function fit() {
    const [width, height] = sizes[screen];
    const limit = large
      ? innerHeight - 120
      : Math.min(
          innerHeight *
            (innerWidth <= 800 ? (innerHeight < 800 ? 0.25 : 0.3) : 0.43),
          540,
        );
    const scale = Math.min(
      (viewer.clientWidth - 20) / width,
      limit / height,
      1,
    );
    frame.style.width = width + "px";
    frame.style.height = height + "px";
    frame.style.transform = "scale(" + scale + ")";
    live.style.height = height * scale + "px";
    device.style.width = live.hidden
      ? ["100%", "75%", "48%"][screen]
      : width * scale + 20 + "px";
  }
  const loading = document.getElementById("loading")!;
  let timeout = 0;
  function reveal() {
    clearTimeout(timeout);
    loading.hidden = true;
    live.removeAttribute("aria-busy");
  }
  frame.addEventListener("load", () => {
    if (frame.hasAttribute("src")) reveal();
  });
  function load() {
    if (
      near &&
      !live.hidden &&
      frame.getAttribute("src") !== frame.dataset.url
    ) {
      loading.hidden = false;
      live.setAttribute("aria-busy", "true");
      clearTimeout(timeout);
      timeout = window.setTimeout(reveal, 8500);
      frame.src = frame.dataset.url!;
    }
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      load();
    },
    { rootMargin: "300px" },
  );
  observer.observe(viewer);
  buttons.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        buttons.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn)),
        );
        document
          .querySelectorAll<HTMLElement>(".site")
          .forEach((el, j) => (el.hidden = i !== j));
        const site = sites[i];
        live.hidden = !site.url;
        wave.hidden = !!site.url;
        zoom.hidden = !site.url;
        if (site.url) {
          frame.dataset.url = site.url;
          frame.title = site.name;
          load();
        }
        document.getElementById("log")!.textContent = "";
        fit();
      }),
  );
  screens.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        screens.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn)),
        );
        screen = i;
        fit();
      }),
  );
  const en = document.documentElement.lang === "en";
  zoom.onclick = () => {
    large = !large;
    document.body.classList.toggle("viewing", large);
    zoom.setAttribute("aria-expanded", String(large));
    zoom.ariaLabel = large
      ? en
        ? "Close preview"
        : "Cerrar vista"
      : en
        ? "Expand view"
        : "Ampliar vista";
    zoom.textContent = large ? "×" : "⤢";
    document
      .querySelectorAll<HTMLElement>(
        "header,footer,section:not(#codigo),#codigo .notes,.lab form",
      )
      .forEach((el) => (el.inert = large));
    fit();
  };
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && large) zoom.click();
  });
  new ResizeObserver(fit).observe(viewer);
  addEventListener("resize", fit);
  fit();
}
