// Success/error banners. Swipe sideways to dismiss (velocity decides),
// dragging down rubber-bands, letting go springs back from where it is.

const RUBBER = 0.55; // Apple's rubber-band constant

// Resistance grows with distance; never passes `limit`.
const rubberBand = (x: number, limit: number) => (1 - 1 / ((Math.abs(x) * RUBBER) / limit + 1)) * limit * Math.sign(x);

function dismiss(el: HTMLElement) {
  if (el.classList.contains('is-leaving')) return;
  el.classList.add('is-leaving');
  const done = () => el.remove();
  el.addEventListener('transitionend', done, { once: true });
  setTimeout(done, 300); // fallback (reduced motion, no transition)
}

function enableSwipe(el: HTMLElement) {
  let startX = 0, startY = 0, lastX = 0, lastT = 0, velocity = 0;

  el.addEventListener('pointerdown', (e) => {
    startX = lastX = e.clientX;
    startY = e.clientY;
    lastT = e.timeStamp;
    velocity = 0;
    el.setPointerCapture(e.pointerId);
    el.classList.remove('is-settling');
    el.classList.add('is-dragging');
  });

  el.addEventListener('pointermove', (e) => {
    if (!el.classList.contains('is-dragging')) return;
    const dt = e.timeStamp - lastT;
    if (dt > 0) velocity = (e.clientX - lastX) / dt; // px per ms
    lastX = e.clientX;
    lastT = e.timeStamp;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    // Sideways follows the finger 1:1; up/down is resisted (it isn't a way out)
    el.style.translate = `${dx}px ${rubberBand(dy, 40)}px`;
  });

  const release = (e: PointerEvent) => {
    if (!el.classList.contains('is-dragging')) return;
    el.classList.remove('is-dragging');
    const dx = e.clientX - startX;
    // A quick flick commits even if short; a slow drag must pass 40% of the width
    if (Math.abs(velocity) > 0.5 || Math.abs(dx) > el.offsetWidth * 0.4) {
      const dir = Math.sign(dx || velocity);
      el.style.transition = `translate 200ms var(--ease-out), opacity 200ms var(--ease-out)`;
      el.style.translate = `${dir * (innerWidth)}px 0`;
      el.style.opacity = '0';
      setTimeout(() => el.remove(), 200);
    } else {
      el.classList.add('is-settling'); // spring back from the current position
      el.style.translate = '';
    }
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
}

export function toast(message: string, type: 'success' | 'error' = 'success', ms = 6000) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const el = document.createElement('div');
  el.className =
    'toast pointer-events-auto w-full max-w-md touch-pan-y select-none rounded-md px-4 py-3 font-medium text-white shadow-lg ' +
    (type === 'success' ? 'bg-success' : 'bg-error');
  el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  el.textContent = message; // textContent, never innerHTML
  region.append(el);
  enableSwipe(el);
  setTimeout(() => dismiss(el), ms);
}
