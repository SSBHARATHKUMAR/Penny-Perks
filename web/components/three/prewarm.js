// Prewarm shaders during idle time so first scroll doesn't jank.
export function prewarm(renderer, scene, camera) {
  const run = () => {
    try {
      if (renderer.compileAsync) renderer.compileAsync(scene, camera).catch(() => {});
      else renderer.compile(scene, camera);
    } catch { /* best effort */ }
  };
  if (typeof window === 'undefined') return;
  if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 2500 });
  else setTimeout(run, 400);
}
