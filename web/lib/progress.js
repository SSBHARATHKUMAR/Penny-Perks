// Scroll progress (0..1) of a pinned section relative to its tall wrapper.
export function sectionProgress(el) {
  const outer = el.closest('[data-scroll-section]');
  if (!outer) return 0;
  const r = outer.getBoundingClientRect();
  const total = r.height - window.innerHeight;
  if (total <= 0) return 0;
  return Math.max(0, Math.min(1, -r.top / total));
}
