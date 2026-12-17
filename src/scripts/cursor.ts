// Custom cursor: follows the mouse, grows over links and buttons.
// CSS hides it on touch devices and for reduced motion.
const dot = document.querySelector<HTMLElement>('.cursor-dot');

if (dot && matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  addEventListener('pointermove', (e) => {
    dot.style.translate = `${e.clientX}px ${e.clientY}px`;
    dot.classList.add('is-visible');
    dot.classList.toggle('is-active', !!(e.target as Element).closest('a, button, [role="button"]'));
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => dot.classList.remove('is-visible'));
}
