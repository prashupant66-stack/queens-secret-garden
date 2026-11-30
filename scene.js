/* Queen Jazmin's Secret Garden — 2.5D scene camera (Phase 1–2)
   Purely presentational: reads no storage, touches no audio, writing or photo logic. */
(() => {
  'use strict';

  const cams = Array.from(document.querySelectorAll('.stage .camera'));
  if (!cams.length) return;

  const root = document.documentElement;
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fineQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  const MAX_TRAVEL = 16;   // px the camera can wander horizontally
  const MAX_RISE = 11;     // px vertically from pointer
  const SCROLL_FACTOR = 0.045;
  const SCROLL_MAX = 26;
  const EASE = 0.055;

  let pointerX = 0, pointerY = 0;
  let scrollY = 0;
  let curX = 0, curY = 0;
  let frame = 0;
  let running = false;
  let startedAt = 0;

  function write(x, y) {
    const xs = x.toFixed(2);
    const ys = y.toFixed(2);
    for (let i = 0; i < cams.length; i++) {
      cams[i].style.setProperty('--cam-x', xs);
      cams[i].style.setProperty('--cam-y', ys);
    }
  }

  function loop(now) {
    if (!startedAt) startedAt = now;
    const t = now - startedAt;

    curX += (pointerX - curX) * EASE;
    curY += ((pointerY + scrollY) - curY) * EASE;

    // Slow breathing drift so the garden never feels like a frozen photograph.
    const driftX = Math.sin(t / 8600) * 3.4 + Math.sin(t / 3300) * 0.9;
    const driftY = Math.cos(t / 10400) * 2.2;

    write(curX + driftX, curY + driftY);
    frame = requestAnimationFrame(loop);
  }

  function start() {
    if (running || reduceQuery.matches) return;
    running = true;
    startedAt = 0;
    frame = requestAnimationFrame(loop);
    root.classList.add('scene-live');
  }

  function stop() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(frame);
    frame = 0;
    root.classList.remove('scene-live');
  }

  function clamp(n, max) {
    return n < -max ? -max : n > max ? max : n;
  }

  function onPointerMove(event) {
    if (!fineQuery.matches) return;
    pointerX = clamp((event.clientX / window.innerWidth - 0.5) * 2 * MAX_TRAVEL, MAX_TRAVEL);
    pointerY = clamp((event.clientY / window.innerHeight - 0.5) * 2 * MAX_RISE, MAX_RISE);
  }

  function onScroll() {
    scrollY = clamp(window.scrollY * SCROLL_FACTOR, SCROLL_MAX);
  }

  function onVisibility() {
    if (document.hidden) stop();
    else start();
  }

  function onMotionChange() {
    if (reduceQuery.matches) {
      stop();
      pointerX = pointerY = scrollY = curX = curY = 0;
      write(0, 0);
    } else {
      start();
    }
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  if (typeof reduceQuery.addEventListener === 'function') {
    reduceQuery.addEventListener('change', onMotionChange);
  }

  onScroll();
  if (reduceQuery.matches) write(0, 0);
  else start();
})();
