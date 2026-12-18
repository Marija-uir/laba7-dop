/* Pause the decorative animation off-screen and keep the fields fully interactive. */
(() => {
  const field = document.querySelector('.application-petals');
  const panel = document.querySelector('#application');
  if (!field || !panel) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let onScreen = !('IntersectionObserver' in window);
  const sync = () => field.classList.toggle('is-drifting', onScreen && !document.hidden && !motion.matches);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      onScreen = entries[0].isIntersecting; sync();
    });
    observer.observe(panel);
  }
  document.addEventListener('visibilitychange', sync);
  if (motion.addEventListener) motion.addEventListener('change', sync);
  else motion.addListener(sync);
  panel.addEventListener('pointermove', e => {
    if (motion.matches || e.pointerType !== 'mouse') return;
    const r = panel.getBoundingClientRect();
    field.style.setProperty('--petal-parallax-x', ((e.clientX-r.left)/r.width-.5)*9+'px');
    field.style.setProperty('--petal-parallax-y', ((e.clientY-r.top)/r.height-.5)*7+'px');
  }, {passive:true});
  panel.addEventListener('pointerleave', () => {
    field.style.removeProperty('--petal-parallax-x');
    field.style.removeProperty('--petal-parallax-y');
  });
  sync();
})();
