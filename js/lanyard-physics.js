/**
 * Omar Tarshan Portfolio v3 — 60fps Off-Screen-Pausing Lanyard Physics
 * ---------------------------------------------------------------------
 * Runs requestAnimationFrame ONLY while #hero is visible in the viewport
 * (via IntersectionObserver), guaranteeing zero off-screen CPU/GPU overhead.
 */

(function () {
  'use strict';

  function initLanyardPhysics() {
    const hero = document.getElementById('hero');
    const stage = document.getElementById('lanyard-stage');
    const cardWrap = document.getElementById('id-card-wrapper');
    const cardEl = document.getElementById('id-card');
    const strapOuter = document.getElementById('lanyard-strap-outer');
    const strapInner = document.getElementById('lanyard-strap-inner');
    const strapStripe = document.getElementById('lanyard-strap-stripe');

    if (!hero || !stage || !cardWrap || !cardEl || !strapOuter || !strapInner) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let stageW = stage.clientWidth || 360;
    let cardW = cardWrap.offsetWidth || 298;
    let anchorX = stageW / 2;
    const anchorY = 14;
    let restLength = window.innerWidth < 960 ? 64 : 82;

    const state = {
      x: anchorX,
      y: anchorY + restLength,
      vx: 0,
      vy: 0,
      angle: 0,
      vAngle: 0,
      isDragging: false,
      pointerId: null,
      grabOffsetX: 0,
      grabOffsetY: 0,
      targetX: anchorX,
      targetY: anchorY + restLength,
      t: 0
    };

    let rafId = null;
    let isVisible = true;
    let lastTime = performance.now();

    function measure() {
      stageW = stage.clientWidth || 360;
      cardW = cardWrap.offsetWidth || 298;
      anchorX = stageW / 2;
      restLength = window.innerWidth < 960 ? 64 : 82;
      if (!state.isDragging && prefersReducedMotion) {
        state.x = anchorX;
        state.y = anchorY + restLength;
        state.angle = 0;
        render();
      }
    }

    function render() {
      const left = state.x - cardW / 2;
      const top = state.y;
      const clampedAngle = Math.max(-34, Math.min(34, state.angle));
      const tiltY = Math.max(-11, Math.min(11, (state.x - anchorX) * 0.075));

      cardWrap.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) rotate(${clampedAngle.toFixed(2)}deg) perspective(900px) rotateY(${tiltY.toFixed(2)}deg)`;

      const dx = state.x - anchorX;
      const dy = state.y - anchorY;
      const dist = Math.hypot(dx, dy) || 1;
      const slack = Math.max(0, restLength - dist);
      const midX = anchorX + dx * 0.5 - state.vx * 0.6;
      const midY = anchorY + dy * 0.5 + slack * 0.3;

      const d = `M ${anchorX.toFixed(1)} ${anchorY.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${state.x.toFixed(1)} ${(state.y + 8).toFixed(1)}`;
      strapOuter.setAttribute('d', d);
      strapInner.setAttribute('d', d);
      if (strapStripe) strapStripe.setAttribute('d', d);
    }

    if (prefersReducedMotion) {
      measure();
      window.addEventListener('resize', measure, { passive: true });
      return;
    }

    // Deliberate choreographed drop-in bounce (timed so the eye catches the drop after initial paint)
    measure();
    state.x = anchorX + 20;
    state.y = anchorY - 110;
    state.vx = -2.2;
    state.vy = 0;
    state.angle = -8;
    render();

    window.addEventListener('resize', measure, { passive: true });
    setTimeout(() => {
      state.vy = 4.2;
      startLoop();
    }, 420);

    function startLoop() {
      if (rafId !== null || !isVisible) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(step);
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function step(now) {
      rafId = null;
      if (!isVisible) return;

      const dt = Math.min(0.032, (now - lastTime) / 1000) || 0.016;
      const scale = dt * 60;
      lastTime = now;
      state.t += dt;

      if (state.isDragging) {
        const prevX = state.x;
        const prevY = state.y;
        state.x += (state.targetX - state.x) * Math.min(1, 0.38 * scale);
        state.y += (state.targetY - state.y) * Math.min(1, 0.38 * scale);

        state.vx = (state.x - prevX) * 0.85;
        state.vy = (state.y - prevY) * 0.85;

        const targetAngle = Math.max(-28, Math.min(28, state.vx * 1.4 - (state.x - anchorX) * 0.08));
        state.angle += (targetAngle - state.angle) * Math.min(1, 0.25 * scale);
        state.vAngle = 0;
      } else {
        const restX = anchorX;
        const restY = anchorY + restLength;
        const idleForceX = Math.sin(state.t * 1.3) * 0.04;

        const dx = state.x - anchorX;
        const dy = state.y - anchorY;
        const dist = Math.hypot(dx, dy) || 1;
        const stretch = dist - restLength;

        let ax = idleForceX;
        let ay = 0.56;

        const kCord = stretch > 0 ? 0.095 : 0.045;
        ax += -(dx / dist) * stretch * kCord;
        ay += -(dy / dist) * stretch * kCord;

        ax += (restX - state.x) * 0.014;
        ay += (restY - state.y) * 0.018;

        state.vx = (state.vx + ax * scale) * Math.pow(0.945, scale);
        state.vy = (state.vy + ay * scale) * Math.pow(0.92, scale);

        state.x += state.vx * scale;
        state.y += state.vy * scale;

        const pendulumAngle = -(state.x - anchorX) * 0.16 - state.vx * 0.85;
        const angularAcc = (pendulumAngle - state.angle) * 0.14;
        state.vAngle = (state.vAngle + angularAcc * scale) * Math.pow(0.88, scale);
        state.angle += state.vAngle * scale;
      }

      render();
      rafId = requestAnimationFrame(step);
    }

    // Pause physics loop automatically when hero scrolls out of viewport
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible) startLoop();
          else stopLoop();
        },
        { threshold: 0.02 }
      );
      io.observe(hero);
    }

    // Pointer drag, fling & playful spring tap bounce on mobile/desktop
    let downX = 0;
    let downY = 0;
    let downTime = 0;

    cardWrap.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const rect = stage.getBoundingClientRect();
      downX = e.clientX;
      downY = e.clientY;
      downTime = performance.now();
      state.isDragging = true;
      state.pointerId = e.pointerId;
      state.grabOffsetX = e.clientX - rect.left - state.x;
      state.grabOffsetY = e.clientY - rect.top - state.y;
      state.targetX = state.x;
      state.targetY = state.y;
      cardWrap.classList.add('is-dragging');
      try { cardWrap.setPointerCapture(e.pointerId); } catch (_) {}
      startLoop();
    });

    cardWrap.addEventListener('pointermove', (e) => {
      if (!state.isDragging || e.pointerId !== state.pointerId) return;
      const rect = stage.getBoundingClientRect();
      let nx = e.clientX - rect.left - state.grabOffsetX;
      let ny = e.clientY - rect.top - state.grabOffsetY;

      const maxStretch = restLength + 120;
      const dx = nx - anchorX;
      const dy = ny - anchorY;
      const dist = Math.hypot(dx, dy);
      if (dist > maxStretch) {
        const pull = maxStretch + (dist - maxStretch) * 0.22;
        nx = anchorX + (dx / dist) * pull;
        ny = anchorY + (dy / dist) * pull;
      }
      if (ny < anchorY + 24) ny = anchorY + 24;

      state.targetX = nx;
      state.targetY = ny;
    });

    function endDrag(e) {
      if (!state.isDragging) return;
      if (e && e.pointerId !== undefined && e.pointerId !== state.pointerId) return;
      state.isDragging = false;
      cardWrap.classList.remove('is-dragging');
      try { if (state.pointerId !== null) cardWrap.releasePointerCapture(state.pointerId); } catch (_) {}
      state.pointerId = null;

      // Playful spring bounce when user taps the badge without dragging
      if (e && Math.hypot(e.clientX - downX, e.clientY - downY) < 10 && performance.now() - downTime < 320) {
        const dir = Math.random() > 0.5 ? 1 : -1;
        state.vx += dir * 6.5;
        state.vy -= 5.2;
        state.vAngle += -dir * 3.2;
        startLoop();
      }
    }

    cardWrap.addEventListener('pointerup', endDrag);
    cardWrap.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', measure, { passive: true });
  }

  window.addEventListener('DOMContentLoaded', initLanyardPhysics);
})();
