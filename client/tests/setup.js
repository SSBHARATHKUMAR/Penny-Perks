// jsdom lacks IntersectionObserver / matchMedia — stub both so
// scroll-triggered motion (Framer Motion, GSAP helpers) can run in tests.
// The observer stub immediately reports elements as intersecting,
// which mirrors "already scrolled into view" for test purposes.
class IOStub {
  constructor(cb) {
    this.cb = cb;
  }
  observe(target) {
    this.cb([{ target, isIntersecting: true, intersectionRatio: 1 }], this);
  }
  unobserve() {}
  disconnect() {}
}
if (typeof globalThis.IntersectionObserver === "undefined") {
  globalThis.IntersectionObserver = IOStub;
}
if (typeof window !== "undefined" && !window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
  });
}
