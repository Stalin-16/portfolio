// One passive scroll/resize listener for the whole app, batched into a
// single requestAnimationFrame. Every scroll-linked effect subscribes here
// instead of attaching its own listener.
const subscribers = new Set();
let queued = false;

function flush() {
  queued = false;
  subscribers.forEach((fn) => fn());
}

function schedule() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(flush);
  }
}

export function subscribeScroll(fn) {
  if (subscribers.size === 0) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  subscribers.add(fn);
  fn();
  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
  };
}
