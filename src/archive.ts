import gsap from "gsap";
export function archive(state: { still: boolean }) {
  const all = (s: string) =>
    Array.from(document.querySelectorAll<HTMLElement>(s));
  function switcher(keys: string, blocks: string) {
    const buttons = all(keys),
      items = all(blocks);
    function open(n: number) {
      buttons.forEach((b, i) =>
        b.setAttribute("aria-pressed", String(n === i)),
      );
      items.forEach((b, i) => (b.hidden = i !== n));
      if (!state.still)
        gsap.fromTo(
          items[n],
          { opacity: 0.3, y: 12 },
          {
            opacity: 1,
            y: 0,
            ease: "power3.out",
            duration: 0.48,
            overwrite: true,
          },
        );
    }
    buttons.forEach((b, i) => (b.onclick = () => open(i)));
    return open;
  }
  const panel = switcher("[data-panel]", "[data-field]");
  const year = switcher("[data-moment]", ".milestone");
  switcher("[data-question]", ".question");
  all("[data-go]").forEach(
    (b) => (b.onclick = () => panel(Number(b.dataset.go))),
  );
  all("[data-next-year]").forEach(
    (b, i) => (b.onclick = () => year((i + 1) % 4)),
  );
  all("[data-open=archive]").forEach((b) =>
    b.addEventListener("click", () => {
      panel(0);
      year(Number(b.dataset.year ?? 3));
      document.getElementById("archive")!.scrollTop = 0;
    }),
  );
  all("[data-congress]").forEach((b, i) =>
    b.addEventListener("click", () => all("#meetings [data-page]")[i].click()),
  );
}
