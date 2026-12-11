// Run an animation/widget for every matching element on each page view.
// Works with Astro's client-side navigation: elements are re-created on every slide,
// and the returned cleanup (stopping timers) runs before leaving the slide.
type Cleanup = void | (() => void);
const cleanups: (() => void)[] = [];
let listening = false;

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function onSlide(selector: string, setup: (el: HTMLElement) => Cleanup) {
  const run = () =>
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (el.dataset.ready) return;
      el.dataset.ready = '1';
      const c = setup(el);
      if (c) cleanups.push(c);
    });
  run();
  document.addEventListener('astro:page-load', run);
  if (!listening) {
    listening = true;
    document.addEventListener('astro:before-swap', () => cleanups.splice(0).forEach((c) => c()));
  }
}

/** A looping sequence of steps; each step is [delayBeforeNext ms, action]. */
export function sequence(steps: [number, () => void][], loop = true): () => void {
  let i = 0;
  let timer = 0;
  let stopped = false;
  const tick = () => {
    if (stopped) return;
    const [wait, action] = steps[i];
    action();
    i++;
    if (i >= steps.length) {
      if (!loop) return;
      i = 0;
    }
    timer = window.setTimeout(tick, wait);
  };
  tick();
  return () => {
    stopped = true;
    clearTimeout(timer);
  };
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
