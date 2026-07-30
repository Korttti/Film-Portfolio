/**
 * Returns a debounced version of `fn` that only runs after `waitMs`
 * has passed without being called again. Used to avoid rebuilding the
 * gallery on every single pixel of a window resize.
 */
export function debounce(fn, waitMs = 150) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), waitMs);
  };
}
