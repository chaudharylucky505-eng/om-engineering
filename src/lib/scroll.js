import Lenis from "lenis";

let lenis = null;

export const initLenis = () => {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  return lenis;
};

export const destroyLenis = () => {
  lenis?.destroy();
  lenis = null;
};

export const scrollToId = (href) => {
  if (lenis) {
    lenis.scrollTo(href, { offset: -72 });
  } else {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }
};
