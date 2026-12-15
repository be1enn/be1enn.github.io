import gsap from "gsap";

export function readers(state: { still: boolean }) {
  for (const d of document.querySelectorAll<HTMLDialogElement>(
    ".reader,#portraits",
  )) {
    const pages = Array.from(
      d.querySelectorAll<HTMLButtonElement>("[data-page],[data-portrait]"),
    );
    if (pages.length < 2) continue;
    const img = d.querySelector<HTMLImageElement>(".plate img,.heroPortrait")!;
    const label = d.querySelector(".frameLabel");
    const paragraphs = d.querySelectorAll<HTMLElement>(".voice");
    let index = 0,
      startX = 0,
      startY = 0;
    function select(position: number) {
      const prev = index;
      index = (position + pages.length) % pages.length;
      const b = pages[index];
      const url = b.dataset.page || b.querySelector("img")!.src;
      img.src = url;
      img.alt =
        b.dataset.label ||
        d.querySelector("h3")!.textContent + " — " + b.ariaLabel;
      if (label) label.textContent = b.dataset.label || "";
      d.querySelectorAll<HTMLAnchorElement>(".original").forEach(
        (a) => (a.href = url),
      );
      d.querySelector("output")!.textContent = [index + 1, pages.length]
        .map((n) => String(n).padStart(2, "0"))
        .join(" / ");
      pages.forEach((el, i) =>
        el.setAttribute("aria-pressed", String(index === i)),
      );
      paragraphs.forEach((p, i) => (p.hidden = i !== index));
      const strip = b.parentElement!;
      strip.scrollTo({
        left: b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2,
        behavior: state.still ? "instant" : "smooth",
      });
      if (!state.still)
        gsap.fromTo(
          img,
          { opacity: 0.32, xPercent: prev < position ? 5 : -5 },
          {
            opacity: 1,
            xPercent: 0,
            duration: 0.42,
            ease: "power3.out",
            overwrite: true,
          },
        );
    }
    pages.forEach((b, i) => (b.onclick = () => select(i)));
    d.querySelectorAll<HTMLButtonElement>("[data-turn]").forEach(
      (b) => (b.onclick = () => select(index + Number(b.dataset.turn))),
    );
    d.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      select(index + (e.key === "ArrowLeft" ? -1 : 1));
      if (pages.includes(e.target as HTMLButtonElement))
        pages[index].focus({ preventScroll: true });
    });
    img.addEventListener(
      "touchstart",
      (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      },
      { passive: true },
    );
    img.addEventListener(
      "touchend",
      (e) => {
        const x = e.changedTouches[0].clientX - startX;
        if (
          Math.abs(x) > 45 &&
          Math.abs(x) > Math.abs(e.changedTouches[0].clientY - startY)
        )
          select(index - Math.sign(x));
      },
      { passive: true },
    );
  }
}
