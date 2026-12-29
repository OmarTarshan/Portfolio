/**
 * Omar Tarshan — Standalone Bio-Link Micro-Site Script
 * Handles entrance choreography, 3D portrait tilt, role typewriter,
 * central WhatsApp username wiring, one-click Copy Email, and SVG QR modal.
 */

(function () {
  'use strict';

  const LINKS_CONFIG = {
    email: 'omarturshan9@gmail.com',
    whatsappUrl: 'https://wa.me/Omar_Tarshan',
    shareUrl: window.location.href.startsWith('http')
      ? window.location.href
      : 'https://omartarshan.github.io/Portfolio/links/'
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Trigger deliberate choreographed entrance after initial paint
  const app = document.getElementById('bio-app');
  if (app) {
    if (prefersReducedMotion) {
      app.classList.add('is-ready');
    } else {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => app.classList.add('is-ready'));
      });
    }
  }

  // Wire official WhatsApp username link
  document.querySelectorAll('[data-whatsapp-link]').forEach((a) => {
    a.setAttribute('href', LINKS_CONFIG.whatsappUrl);
  });

  // Lively Spring-Interpolated Layered 3D Portrait Tilt & Parallax (Desktop Hover + Mobile Touch Drag)
  const stage = document.getElementById('portrait-stage');
  const tilt = document.getElementById('portrait-tilt');
  const backing = document.getElementById('portrait-backing');
  const stamp = document.getElementById('portrait-stamp');

  if (stage && tilt && !prefersReducedMotion) {
    const pState = {
      rx: 0, ry: 0, tx: 0, ty: 0,
      vrx: 0, vry: 0, vtx: 0, vty: 0,
      trx: 0, try: 0, ttx: 0, tty: 0,
      rafId: null
    };

    function applyPortraitTransform() {
      tilt.style.transform = `translate3d(${pState.tx.toFixed(2)}px, ${pState.ty.toFixed(2)}px, 0) rotateX(${pState.rx.toFixed(2)}deg) rotateY(${pState.ry.toFixed(2)}deg)`;
      if (backing) {
        const bx = 8 - pState.tx * 0.65 - pState.ry * 0.25;
        const by = 8 - pState.ty * 0.65 + pState.rx * 0.25;
        backing.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, -18px)`;
      }
      if (stamp) {
        const sx = pState.tx * 0.55 + pState.ry * 0.45;
        const sy = pState.ty * 0.55 - pState.rx * 0.35;
        const sr = -4 + pState.ry * 0.22;
        stamp.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 26px) rotate(${sr.toFixed(2)}deg)`;
      }
    }

    function stepPortrait() {
      pState.rafId = null;
      const k = 0.16;
      const d = 0.74;

      pState.vrx = (pState.vrx + (pState.trx - pState.rx) * k) * d;
      pState.vry = (pState.vry + (pState.try - pState.ry) * k) * d;
      pState.vtx = (pState.vtx + (pState.ttx - pState.tx) * k) * d;
      pState.vty = (pState.vty + (pState.tty - pState.ty) * k) * d;

      pState.rx += pState.vrx;
      pState.ry += pState.vry;
      pState.tx += pState.vtx;
      pState.ty += pState.vty;

      applyPortraitTransform();

      const settled =
        Math.abs(pState.trx - pState.rx) < 0.03 &&
        Math.abs(pState.try - pState.ry) < 0.03 &&
        Math.abs(pState.ttx - pState.tx) < 0.03 &&
        Math.abs(pState.tty - pState.ty) < 0.03 &&
        Math.abs(pState.vrx) < 0.03 &&
        Math.abs(pState.vry) < 0.03;

      if (!settled) {
        pState.rafId = requestAnimationFrame(stepPortrait);
      }
    }

    function wakePortrait() {
      if (pState.rafId === null) pState.rafId = requestAnimationFrame(stepPortrait);
    }

    function setTargetFromPoint(clientX, clientY, boost) {
      const r = stage.getBoundingClientRect();
      const nx = Math.max(-0.75, Math.min(0.75, (clientX - r.left) / r.width - 0.5));
      const ny = Math.max(-0.75, Math.min(0.75, (clientY - r.top) / r.height - 0.5));
      pState.try = nx * 28 * boost;
      pState.trx = -ny * 22 * boost;
      pState.ttx = nx * 14 * boost;
      pState.tty = ny * 11 * boost - 3;
      wakePortrait();
    }

    function resetPortrait() {
      pState.trx = 0;
      pState.try = 0;
      pState.ttx = 0;
      pState.tty = 0;
      tilt.classList.remove('is-active');
      wakePortrait();
    }

    if (isFinePointer) {
      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'mouse') setTargetFromPoint(e.clientX, e.clientY, 1);
      });
      stage.addEventListener('pointerleave', resetPortrait);
    }

    let dragging = false;
    tilt.addEventListener('pointerdown', (e) => {
      dragging = true;
      tilt.classList.add('is-active');
      setTargetFromPoint(e.clientX, e.clientY, 1.25);
      try { tilt.setPointerCapture(e.pointerId); } catch (_) {}
    });
    tilt.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      setTargetFromPoint(e.clientX, e.clientY, 1.25);
    });
    tilt.addEventListener('pointerup', () => {
      dragging = false;
      resetPortrait();
    });
    tilt.addEventListener('pointercancel', () => {
      dragging = false;
      resetPortrait();
    });
  }

  // Live Rotating Typewriter Status Bar + Skill Tag Micro-Caption Override
  const typedEl = document.getElementById('bio-typewriter');
  let captionOverrideUntil = 0;

  if (typedEl && !prefersReducedMotion) {
    const roles = [
      'Full-Stack Software Engineer',
      'Building Web & Mobile Apps',
      'Programming Instructor'
    ];
    let rIdx = 0;
    let cIdx = roles[0].length;
    let deleting = true;

    function tick() {
      if (Date.now() < captionOverrideUntil) {
        setTimeout(tick, 320);
        return;
      }
      const current = roles[rIdx];
      if (!deleting) {
        cIdx++;
        typedEl.textContent = current.slice(0, cIdx);
        if (cIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 2200);
        } else {
          setTimeout(tick, 46);
        }
      } else {
        cIdx--;
        typedEl.textContent = current.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
          setTimeout(tick, 260);
        } else {
          setTimeout(tick, 24);
        }
      }
    }
    setTimeout(tick, 2000);
  }

  // Interactive Skill Tags: Press-and-Hold Squash/Invert + Release Pop + Status Caption Flash
  document.querySelectorAll('.mtag[data-caption]').forEach((tag) => {
    function flashCaption() {
      if (!typedEl) return;
      captionOverrideUntil = Date.now() + 2600;
      typedEl.textContent = tag.dataset.caption;
    }

    tag.addEventListener('pointerdown', () => {
      tag.classList.remove('is-popping');
      tag.classList.add('is-holding');
      flashCaption();
    });

    function releaseTag() {
      if (!tag.classList.contains('is-holding')) return;
      tag.classList.remove('is-holding');
      if (!prefersReducedMotion) {
        void tag.offsetWidth;
        tag.classList.add('is-popping');
        setTimeout(() => tag.classList.remove('is-popping'), 360);
      }
    }

    tag.addEventListener('pointerup', releaseTag);
    tag.addEventListener('pointerleave', releaseTag);
    tag.addEventListener('pointercancel', releaseTag);
    tag.addEventListener('click', flashCaption);
  });

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById('bio-toast');
    const txt = document.getElementById('bio-toast-text');
    if (!t || !txt) return;
    txt.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  // One-click Copy Email
  const copyBtn = document.getElementById('btn-copy-email');
  const emailTitle = document.getElementById('email-title');
  if (copyBtn && emailTitle) {
    copyBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(LINKS_CONFIG.email).catch(() => {});
      }
      emailTitle.textContent = 'Email Copied!';
      showToast(`Copied: ${LINKS_CONFIG.email}`);
      setTimeout(() => {
        emailTitle.textContent = 'Email · Click to Copy';
      }, 2000);
    });
  }

  // Self-contained Version-3 QR SVG generator
  function makeQrSvg(text) {
    const EXP = new Array(256);
    const LOG = new Array(256);
    for (let i = 0; i < 8; i++) EXP[i] = 1 << i;
    for (let i = 8; i < 256; i++) EXP[i] = EXP[i - 4] ^ EXP[i - 5] ^ EXP[i - 6] ^ EXP[i - 8];
    for (let i = 0; i < 255; i++) LOG[EXP[i]] = i;
    const gexp = (n) => EXP[((n % 255) + 255) % 255];
    const mul = (a, b) => {
      const out = new Array(a.length + b.length - 1).fill(0);
      for (let i = 0; i < a.length; i++)
        for (let j = 0; j < b.length; j++)
          if (a[i] && b[j]) out[i + j] ^= gexp(LOG[a[i]] + LOG[b[j]]);
      return out;
    };
    const mod = (a, b) => {
      const r = a.slice();
      while (r.length && r[0] === 0) r.shift();
      if (r.length < b.length) return r;
      const ratio = LOG[r[0]] - LOG[b[0]];
      for (let i = 0; i < b.length; i++) r[i] ^= gexp(LOG[b[i]] + ratio);
      return mod(r, b);
    };

    const bytes = Array.from(new TextEncoder().encode(text.slice(0, 50)));
    const mc = 29, dcCount = 55, ecCount = 15;
    const buf = [];
    let bl = 0;
    const put = (num, len) => {
      for (let i = 0; i < len; i++) {
        const idx = Math.floor(bl / 8);
        if (buf.length <= idx) buf.push(0);
        if ((num >>> (len - i - 1)) & 1) buf[idx] |= 0x80 >>> (bl % 8);
        bl++;
      }
    };
    put(4, 4);
    put(bytes.length, 8);
    bytes.forEach((b) => put(b, 8));
    if (bl + 4 <= dcCount * 8) put(0, 4);
    while (bl % 8 !== 0) put(0, 1);
    while (buf.length < dcCount) {
      buf.push(0xec);
      if (buf.length < dcCount) buf.push(0x11);
    }

    let rsPoly = [1];
    for (let i = 0; i < ecCount; i++) rsPoly = mul(rsPoly, [1, gexp(i)]);
    const rem = mod(buf.concat(new Array(ecCount).fill(0)), rsPoly);
    const ec = new Array(ecCount).fill(0);
    for (let i = 0; i < rem.length; i++) ec[ecCount - rem.length + i] = rem[i];
    const data = buf.concat(ec);

    const m = Array.from({ length: mc }, () => new Array(mc).fill(null));
    const finder = (r0, c0) => {
      for (let r = -1; r <= 7; r++)
        for (let c = -1; c <= 7; c++) {
          if (r0 + r < 0 || r0 + r >= mc || c0 + c < 0 || c0 + c >= mc) continue;
          m[r0 + r][c0 + c] =
            (r >= 0 && r <= 6 && (c === 0 || c === 6)) ||
            (c >= 0 && c <= 6 && (r === 0 || r === 6)) ||
            (r >= 2 && r <= 4 && c >= 2 && c <= 4);
        }
    };
    finder(0, 0);
    finder(mc - 7, 0);
    finder(0, mc - 7);
    for (let r = -2; r <= 2; r++)
      for (let c = -2; c <= 2; c++)
        m[22 + r][22 + c] = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
    for (let i = 8; i < mc - 8; i++) {
      if (m[i][6] === null) m[i][6] = i % 2 === 0;
      if (m[6][i] === null) m[6][i] = i % 2 === 0;
    }
    const fmt = 0x77c4;
    for (let i = 0; i < 15; i++) {
      const bit = ((fmt >> i) & 1) === 1;
      m[i < 6 ? i : i < 8 ? i + 1 : mc - 15 + i][8] = bit;
      m[8][i < 8 ? mc - i - 1 : i < 9 ? 15 - i : 15 - i - 1] = bit;
    }
    m[mc - 8][8] = true;

    let inc = -1, row = mc - 1, bi = 7, by = 0;
    for (let col = mc - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      while (true) {
        for (let c = 0; c < 2; c++) {
          if (m[row][col - c] === null) {
            let d = by < data.length ? ((data[by] >>> bi) & 1) === 1 : false;
            if ((row + col - c) % 2 === 0) d = !d;
            m[row][col - c] = d;
            if (--bi < 0) { by++; bi = 7; }
          }
        }
        row += inc;
        if (row < 0 || row >= mc) { row -= inc; inc = -inc; break; }
      }
    }

    const q = 2, s = mc + q * 2;
    let path = '';
    for (let r = 0; r < mc; r++)
      for (let c = 0; c < mc; c++)
        if (m[r][c]) path += `M${c + q},${r + q}h1v1h-1z`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}"><rect width="${s}" height="${s}" fill="#fff"/><path d="${path}" fill="#111111"/></svg>`;
  }

  const qrModal = document.getElementById('qr-modal');
  const qrHost = document.getElementById('qr-svg-host');
  const qrLabel = document.getElementById('qr-url-label');
  const btnOpen = document.getElementById('btn-qr');
  const btnClose = document.getElementById('btn-qr-close');
  let built = false;

  function setOpen(open) {
    if (!qrModal) return;
    if (open && !built) {
      if (qrHost) qrHost.innerHTML = makeQrSvg(LINKS_CONFIG.shareUrl);
      if (qrLabel) qrLabel.textContent = LINKS_CONFIG.shareUrl;
      built = true;
    }
    qrModal.classList.toggle('open', open);
    qrModal.setAttribute('aria-hidden', String(!open));
  }

  if (btnOpen) btnOpen.addEventListener('click', () => setOpen(true));
  if (btnClose) btnClose.addEventListener('click', () => setOpen(false));
  if (qrModal) {
    qrModal.addEventListener('click', (e) => {
      if (e.target === qrModal) setOpen(false);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
})();
