// Marks [data-reveal] elements with .is-visible once, when they enter the viewport.
// What it looks like is decided by the component; without JS and with reduced motion the end state shows at once.
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-visible");
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.2 });
  items.forEach((el) => io.observe(el));
}
