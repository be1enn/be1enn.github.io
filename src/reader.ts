import gsap from "gsap";
type State = { still: boolean; p: number };
export function swipe(el: HTMLElement, go: (step: number) => void) {
  let x = 0,
    y = 0,
    last = 0;
  el.addEventListener(
    "touchstart",
    (e) => {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    },
    { passive: true },
  );
  el.addEventListener(
    "touchend",
    (e) => {
      const dx = x - e.changedTouches[0].clientX;
      if (
        Math.abs(dx) > 42 &&
        Math.abs(dx) > Math.abs(y - e.changedTouches[0].clientY)
      ) {
        last = performance.now();
        go(Math.sign(dx));
      }
    },
    { passive: true },
  );
  el.addEventListener(
    "click",
    (e) => {
      if (last && performance.now() - last < 350) e.stopImmediatePropagation();
    },
    true,
  );
}
export function readers(state: State) {
  const glass = document.querySelector<HTMLDialogElement>("#loupe")!;
  const preview = glass.querySelector("img")!;
  const port = glass.querySelector<HTMLElement>(".scrollImage")!;
  let factor = 1;
  function scale(delta: number) {
    factor = Math.min(4, Math.max(1, factor + delta));
    preview.style.width = Math.round(port.clientWidth * factor) + "px";
    glass.querySelector("output")!.textContent =
      Math.round(factor * 100) + " %";
  }
  glass
    .querySelectorAll<HTMLButtonElement>(".magnify button")
    .forEach((b, i) => (b.onclick = () => scale(i ? 0.5 : -0.5)));
  preview.onclick = () => scale(factor >= 4 ? -3 : 1);
  for (const d of document.querySelectorAll<HTMLDialogElement>(".reader")) {
    const pages = Array.from(
      d.querySelectorAll<HTMLButtonElement>("[data-page]"),
    );
    const parts = Array.from(
      d.querySelectorAll<HTMLButtonElement>("[data-part]"),
    );
    const img = d.querySelector<HTMLImageElement>(".plate img")!;
    const label = d.querySelector(".frameLabel");
    const expand = () => {
      preview.src = img.src;
      preview.alt = img.alt;
      glass.showModal();
      factor = 1;
      scale(0);
      port.scrollTo(0, 0);
    };
    d.querySelector<HTMLButtonElement>(".expand")!.onclick = expand;
    let index = 0;
    const advance = d.querySelector<HTMLButtonElement>(".advance")!;
    if (!pages.length) {
      advance.onclick = expand;
      continue;
    }
    function select(n: number, initial = false) {
      const dir = n - index < 0 ? -1 : 1;
      index = (n + pages.length) % pages.length;
      const btn = pages[index],
        group = Number(btn.dataset.group);
      const subset = pages.filter((b) => Number(b.dataset.group) === group);
      const number = subset.indexOf(btn) + 1;
      const description =
        btn.dataset.label ||
        (parts[group]?.textContent ?? d.querySelector("h3")!.textContent) +
          " — página " +
          number;
      if (label) label.textContent = description;
      if (!initial && !state.still) {
        const old = img.cloneNode() as HTMLImageElement;
        old.className = "depart";
        old.alt = "";
        advance.append(old);
        gsap.to(old, {
          xPercent: -dir * 13,
          opacity: 0,
          rotateY: -dir * 14,
          duration: 0.38,
          onComplete: () => old.remove(),
        });
        gsap.fromTo(
          img,
          { xPercent: dir * 16, opacity: 0.1, rotationY: dir * 14 },
          {
            xPercent: 0,
            rotationY: 0,
            opacity: 1,
            ease: "power3.out",
            duration: 0.6,
            overwrite: true,
          },
        );
      }
      img.src = btn.dataset.page!;
      img.alt = description;
      d.querySelector("output")!.textContent = [number, subset.length]
        .map((v) => String(v).padStart(2, "0"))
        .join(" / ");
      pages.forEach((b) => {
        b.hidden = Number(b.dataset.group) !== group;
        b.setAttribute("aria-pressed", String(b === btn));
      });
      parts.forEach((b, i) =>
        b.setAttribute("aria-pressed", String(i === group)),
      );
      const strip = btn.parentElement!;
      strip.scrollTo({
        left: btn.offsetLeft - (strip.clientWidth - btn.offsetWidth) / 2,
        behavior: state.still ? "instant" : "smooth",
      });
    }
    select(0, true);
    pages.forEach((b, i) => (b.onclick = () => select(i)));
    parts.forEach(
      (b, i) =>
        (b.onclick = () =>
          select(pages.findIndex((p) => Number(p.dataset.group) === i))),
    );
    advance.onclick = () => select(index + 1);
    d.querySelectorAll<HTMLButtonElement>("[data-turn]").forEach(
      (b) => (b.onclick = () => select(index + Number(b.dataset.turn))),
    );
    d.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        select(index + (e.key === "ArrowRight" ? 1 : -1));
        if (pages.includes(e.target as HTMLButtonElement))
          pages[index].focus({ preventScroll: true });
      }
    });
    swipe(advance, (step) => select(index + step));
  }
}
export function exhibition(state: State) {
  const all = (s: string) =>
    Array.from(document.querySelectorAll<HTMLElement>(s));
  const spreads = all(".spread"),
    texts = all(".project"),
    root = document.getElementById("print")!;
  let i = 0;
  function next(step: number) {
    const last = spreads[i];
    i = (i + step + spreads.length) % spreads.length;
    texts.forEach((el, j) => (el.hidden = i !== j));
    spreads.forEach((el, j) => (el.hidden = i !== j));
    const curr = spreads[i];
    document
      .getElementById("wash")!
      .style.setProperty("--tint", curr.dataset.tint!);
    document.getElementById("index")!.textContent = "0" + (i + 1) + " / 05";
    if (state.still) return;
    const ghost = last.cloneNode(true) as HTMLElement;
    ghost.hidden = false;
    ghost.inert = true;
    ghost.classList.add("depart");
    root.append(ghost);
    gsap.to(ghost, {
      xPercent: -step * 40,
      rotationY: step * 42,
      opacity: 0,
      duration: 0.52,
      onComplete: () => ghost.remove(),
    });
    gsap.fromTo(
      curr,
      { xPercent: step * 40, z: -120, rotationY: -step * 28, opacity: 0 },
      {
        xPercent: 0,
        z: 0,
        rotationY: 0,
        opacity: 1,
        duration: 0.85,
        ease: "power4.out",
        overwrite: true,
      },
    );
    gsap.fromTo(
      texts[i],
      { y: 12, opacity: 0.3 },
      { y: 0, opacity: 1, duration: 0.52, overwrite: true },
    );
  }
  all("[data-jump]").forEach(
    (b) => (b.onclick = () => next(Number(b.dataset.jump))),
  );
  document.getElementById("next")!.onclick = () => next(1);
  document.getElementById("back")!.onclick = () => next(-1);
  swipe(root, next);
  addEventListener("keydown", (e) => {
    if (
      Math.round(state.p) === 1 &&
      !document.querySelector("dialog[open]") &&
      ["ArrowLeft", "ArrowRight"].includes(e.key)
    )
      next(e.key === "ArrowLeft" ? -1 : 1);
  });
  root.onpointermove = (e) => {
    if (!state.still && e.pointerType === "mouse")
      gsap.to(spreads[i], {
        rotateY: (e.clientX / innerWidth - 0.75) * 24,
        rotateX: (0.5 - e.clientY / innerHeight) * 14,
        duration: 0.6,
        overwrite: "auto",
      });
  };
  root.onpointerleave = () =>
    gsap.to(spreads[i], { rotateY: 0, rotateX: 0, duration: 0.5 });
}
