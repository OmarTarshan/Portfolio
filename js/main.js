/**
 * Omar Tarshan Portfolio v3 — Motion, Interactive Console, Deck/Index & Modals
 * ----------------------------------------------------------------------------
 * Engineered for 60fps: GPU-composited transforms only, throttled scroll via rAF,
 * and automatic pausing of off-screen animations.
 */

(function () {
  'use strict';

  const CONFIG = window.PORTFOLIO_CONFIG || {
    email: 'omarturshan9@gmail.com',
    whatsappUrl: 'https://wa.me/Omar_Tarshan',
    socials: {}
  };
  const PROJECTS = window.PROJECTS_DATA || [];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const text = document.getElementById('toast-text');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Central WhatsApp & Copy Email Wiring ---------- */
  function initContactWiring() {
    // Wire all WhatsApp triggers from single central config constant (zero phone number in visible text)
    document.querySelectorAll('[data-whatsapp-link]').forEach((a) => {
      a.setAttribute('href', CONFIG.whatsappUrl);
    });

    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const email = CONFIG.email;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).catch(() => {});
        } else {
          const ta = document.createElement('textarea');
          ta.value = email;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (_) {}
          document.body.removeChild(ta);
        }

        showToast(`Copied: ${email}`);
        const label = btn.querySelector('[data-copy-label]');
        const prev = label ? label.textContent : '';
        btn.classList.add('is-copied');
        if (label) label.textContent = 'Copied!';
        setTimeout(() => {
          btn.classList.remove('is-copied');
          if (label) label.textContent = prev;
        }, 2000);
      });
    });
  }

  /* ---------- Scroll Progress Hairline & Floating Top Dock ---------- */
  function initScrollAndDock() {
    const progressBar = document.getElementById('scroll-progress');
    const dockItems = document.querySelectorAll('.dock-item[data-section]');
    const sectionIds = ['hero', 'about', 'stack', 'projects', 'contact'];
    const sectionEls = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    // Mobile Top Dock Drawer
    const menuBtn = document.getElementById('dock-menu-btn');
    const mobilePanel = document.getElementById('dock-mobile-panel');
    const openIcon = document.getElementById('dock-open-icon');
    const closeIcon = document.getElementById('dock-close-icon');

    function setMobileOpen(open) {
      if (!menuBtn || !mobilePanel) return;
      mobilePanel.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      if (openIcon) openIcon.style.display = open ? 'none' : '';
      if (closeIcon) closeIcon.style.display = open ? '' : 'none';
    }

    if (menuBtn && mobilePanel) {
      menuBtn.addEventListener('click', () => setMobileOpen(mobilePanel.hidden));
      mobilePanel.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => setMobileOpen(false));
      });
    }

    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docH > 0 ? Math.max(0, Math.min(1, y / docH)) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      let current = 'hero';
      const threshold = y + window.innerHeight * 0.35;
      for (const el of sectionEls) {
        if (threshold >= el.offsetTop) current = el.id;
      }

      dockItems.forEach((item) => {
        item.classList.toggle('active', item.dataset.section === current);
      });
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ---------- Deliberate First-Second Hero Opening Choreography ---------- */
  function initHeroEntrance() {
    const hero = document.getElementById('hero');
    if (!hero) return;
    if (prefersReducedMotion) {
      hero.classList.add('is-ready');
      return;
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        hero.classList.add('is-ready');
      });
    });
  }

  /* ---------- Magnetic Buttons (GPU Transform Only, Desktop Fine Pointer) ---------- */
  function initMagneticButtons() {
    if (prefersReducedMotion || !isFinePointer) return;
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 6;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 5;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ---------- Typewriter Role Rotator (Pauses When Hero Is Off-Screen) ---------- */
  function initTypewriter() {
    const el = document.getElementById('typewriter-text');
    const hero = document.getElementById('hero');
    if (!el || !hero) return;

    const roles = [
      'Full-Stack Software Engineer',
      'Front-End & Back-End Developer',
      'Native Mobile Builder',
      'UI / Visual Designer'
    ];

    if (prefersReducedMotion) {
      el.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;
    let heroInView = true;
    let timer = null;

    function schedule(ms) {
      clearTimeout(timer);
      if (!heroInView) return;
      timer = setTimeout(tick, ms);
    }

    function tick() {
      if (!heroInView) return;
      const word = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        el.textContent = word.slice(0, charIdx);
        if (charIdx >= word.length) {
          deleting = true;
          schedule(1900);
        } else {
          schedule(52);
        }
      } else {
        charIdx--;
        el.textContent = word.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          schedule(280);
        } else {
          schedule(28);
        }
      }
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          heroInView = entries[0].isIntersecting;
          if (heroInView) schedule(600);
          else clearTimeout(timer);
        },
        { threshold: 0.05 }
      );
      io.observe(hero);
    }

    el.textContent = roles[0];
    deleting = true;
    schedule(1800);
  }

  /* ---------- B. Interactive Full-Stack Architecture Console ---------- */
  function initArchConsole() {
    const consoleEl = document.getElementById('arch-console');
    const tabs = document.querySelectorAll('.console-tab[data-arch-tab]');
    const stage = document.getElementById('schematic-stage');
    const logBox = document.getElementById('console-log-box');
    const statusEl = document.getElementById('console-status-text');
    const simBtn = document.getElementById('console-sim-btn');

    if (!consoleEl || !stage || !logBox) return;

    const SCHEMATICS = {
      frontend: {
        status: 'UI PIPELINE · 60FPS READY',
        nodes: [
          { tag: 'LAYER 01', title: 'Design System', sub: 'Modular tokens, RTL/LTR typography & accessible contrast' },
          { tag: 'LAYER 02', title: 'Component Engine', sub: 'React & Vanilla JS state with zero layout thrash' },
          { tag: 'LAYER 03', title: 'Motion & Delivery', sub: 'GPU transforms, static edge caching & snappy loads' }
        ],
        logs: [
          ['[UI]', 'Compiled responsive grid + RTL typography tokens (0ms blocking)'],
          ['[MOTION]', 'IntersectionObserver active — off-screen loops suspended']
        ]
      },
      backend: {
        status: 'API & DATA FLOW · ONLINE',
        nodes: [
          { tag: 'GATEWAY', title: 'REST & AI APIs', sub: 'Typed endpoints, auth tokens & structured JSON schemas' },
          { tag: 'DATA', title: 'Cloud Databases', sub: 'Relational SQL modeling, indexing & secure row policies' },
          { tag: 'SYNC', title: 'Real-Time Engine', sub: 'Low-latency room channels, OTP auth & edge functions' }
        ],
        logs: [
          ['[API]', 'Validated request payload → routed to cloud edge handler'],
          ['[DB]', 'Committed transaction + broadcasted real-time state delta']
        ]
      },
      mobile: {
        status: 'NATIVE FLUTTER · ANDROID',
        nodes: [
          { tag: 'CLIENT', title: 'Native Flutter UI', sub: 'Smooth 60fps Dart widgets, haptics & Arabic RTL layout' },
          { tag: 'STORAGE', title: 'Offline-First Cache', sub: 'Instant local reads with conflict-safe background sync' },
          { tag: 'BRIDGE', title: 'AI & Hybrid QR', sub: 'On-demand AI services + seamless multi-device rooms' }
        ],
        logs: [
          ['[FLUTTER]', 'Hydrated local offline store in 12ms — zero spinner wait'],
          ['[SYNC]', 'Cloud delta reconciled · Guest & OTP sessions verified']
        ]
      }
    };

    let currentTab = 'frontend';

    function renderTab(key, animatePulse) {
      const data = SCHEMATICS[key];
      if (!data) return;
      currentTab = key;

      tabs.forEach((t) => {
        const active = t.dataset.archTab === key;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      stage.innerHTML = data.nodes
        .map(
          (n, i) => `
          <div class="arch-node" data-node-idx="${i}">
            <span class="arch-node-tag">${n.tag}</span>
            <div class="arch-node-title">${n.title}</div>
            <div class="arch-node-sub">${n.sub}</div>
          </div>`
        )
        .join('');

      logBox.innerHTML = data.logs
        .map(
          ([tag, msg]) => `
          <div class="console-log-line">
            <span class="log-ok">${tag}</span>
            <span>${msg}</span>
          </div>`
        )
        .join('');

      if (statusEl) statusEl.textContent = data.status;

      if (animatePulse && !prefersReducedMotion) {
        const nodes = stage.querySelectorAll('.arch-node');
        nodes.forEach((node, idx) => {
          setTimeout(() => {
            node.classList.add('is-pulsing');
            setTimeout(() => node.classList.remove('is-pulsing'), 340);
          }, idx * 140);
        });
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => renderTab(tab.dataset.archTab, true));
    });

    if (simBtn) {
      simBtn.addEventListener('click', () => {
        renderTab(currentTab, true);
        if (statusEl) {
          statusEl.textContent = 'SIMULATING PIPELINE...';
          setTimeout(() => {
            statusEl.textContent = SCHEMATICS[currentTab].status;
          }, 680);
        }
      });
    }

    // Subtle cursor-aware sheen (desktop fine pointer only)
    if (isFinePointer && !prefersReducedMotion) {
      consoleEl.addEventListener('pointermove', (e) => {
        const r = consoleEl.getBoundingClientRect();
        consoleEl.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
        consoleEl.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
      });
    }

    renderTab('frontend', false);
  }

  /* ---------- Finished Neo-Brutalist SVG Covers (6 Projects) ---------- */
  function getCoverSvg(type) {
    switch (type) {
      case 'thamra':
        return `
          <svg viewBox="0 0 340 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="24" y="18" width="296" height="176" rx="16" fill="#111111"/>
            <rect x="18" y="12" width="296" height="176" rx="16" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <rect x="32" y="28" width="120" height="144" rx="12" fill="#ECFDF5" stroke="#111111" stroke-width="2.2"/>
            <circle cx="92" cy="72" r="26" fill="#10B981" stroke="#111111" stroke-width="2.2"/>
            <text x="92" y="79" text-anchor="middle" fill="#FFFFFF" font-family="Cairo, sans-serif" font-weight="800" font-size="19">ثمرة</text>
            <rect x="48" y="112" width="88" height="10" rx="5" fill="#111111"/>
            <rect x="60" y="130" width="64" height="8" rx="4" fill="#10B981"/>
            <rect x="48" y="146" width="88" height="14" rx="6" fill="#FFFFFF" stroke="#111111" stroke-width="1.8"/>
            <rect x="166" y="28" width="132" height="44" rx="10" fill="#EFF6FF" stroke="#111111" stroke-width="2"/>
            <circle cx="186" cy="50" r="10" fill="#2563EB" stroke="#111111" stroke-width="1.8"/>
            <rect x="204" y="42" width="80" height="7" rx="3.5" fill="#111111"/>
            <rect x="204" y="55" width="56" height="6" rx="3" fill="#64748B"/>
            <rect x="166" y="82" width="132" height="38" rx="10" fill="#FEF3C7" stroke="#111111" stroke-width="2"/>
            <text x="232" y="106" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">AI ASSISTANT · SYNC</text>
            <rect x="166" y="130" width="62" height="42" rx="10" fill="#10B981" stroke="#111111" stroke-width="2"/>
            <text x="197" y="156" text-anchor="middle" fill="#111111" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13">25:00</text>
            <rect x="236" y="130" width="62" height="42" rx="10" fill="#F3E8FF" stroke="#111111" stroke-width="2"/>
            <text x="267" y="156" text-anchor="middle" fill="#7C3AED" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">RTL</text>
          </svg>`;

      case 'mafioso':
        return `
          <svg viewBox="0 0 340 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="24" y="18" width="296" height="176" rx="16" fill="#F43F5E"/>
            <rect x="18" y="12" width="296" height="176" rx="16" fill="#111111" stroke="#FFFFFF" stroke-width="2.2"/>
            <rect x="34" y="26" width="264" height="24" rx="6" fill="#1E293B" stroke="#F43F5E" stroke-width="1.5"/>
            <text x="166" y="42" text-anchor="middle" fill="#F59E0B" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10" letter-spacing="1.4">DETECTIVE DOSSIER · 4–8 PLAYERS</text>
            <text x="166" y="100" text-anchor="middle" fill="#FFFFFF" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="33" letter-spacing="4">MAFIOSO</text>
            <text x="166" y="128" text-anchor="middle" fill="#F43F5E" font-family="Cairo, sans-serif" font-weight="800" font-size="17">مافيوسو · تحقيق وغموض</text>
            <rect x="44" y="146" width="114" height="26" rx="7" fill="#10B981"/>
            <text x="101" y="163" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-weight="700" font-size="9.5">REAL-TIME ROOMS</text>
            <rect x="174" y="146" width="114" height="26" rx="7" fill="#F59E0B"/>
            <text x="231" y="163" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-weight="700" font-size="9.5">HYBRID QR + AI</text>
          </svg>`;

      case 'codepath':
        return `
          <svg viewBox="0 0 340 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="24" y="18" width="296" height="176" rx="16" fill="#111111"/>
            <rect x="18" y="12" width="296" height="176" rx="16" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <rect x="18" y="12" width="296" height="34" rx="14" fill="#2563EB" stroke="#111111" stroke-width="2.5"/>
            <text x="166" y="34" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11.5">CODEPATH · مسارك البرمجي</text>
            <rect x="34" y="60" width="80" height="50" rx="10" fill="#EFF6FF" stroke="#111111" stroke-width="2"/>
            <text x="74" y="90" text-anchor="middle" fill="#2563EB" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13">WEB</text>
            <rect x="126" y="60" width="80" height="50" rx="10" fill="#ECFDF5" stroke="#111111" stroke-width="2"/>
            <text x="166" y="90" text-anchor="middle" fill="#10B981" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13">MOBILE</text>
            <rect x="218" y="60" width="80" height="50" rx="10" fill="#FFF1F2" stroke="#111111" stroke-width="2"/>
            <text x="258" y="90" text-anchor="middle" fill="#F43F5E" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="12">AI / SEC</text>
            <path d="M74 110V128H258V110" stroke="#111111" stroke-width="2.2" stroke-dasharray="4 3"/>
            <rect x="34" y="128" width="264" height="44" rx="10" fill="#FEF3C7" stroke="#111111" stroke-width="2"/>
            <text x="166" y="155" text-anchor="middle" fill="#111111" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13.5">CAREER ROADMAPS →</text>
          </svg>`;

      case 'focus':
        return `
          <svg viewBox="0 0 340 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="24" y="18" width="296" height="176" rx="16" fill="#111111"/>
            <rect x="18" y="12" width="296" height="176" rx="16" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <rect x="18" y="12" width="296" height="32" rx="14" fill="#111111"/>
            <circle cx="38" cy="28" r="4.5" fill="#F43F5E"/>
            <circle cx="53" cy="28" r="4.5" fill="#F59E0B"/>
            <circle cx="68" cy="28" r="4.5" fill="#10B981"/>
            <text x="176" y="32" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5">FOCUS · DEEP WORK</text>
            <circle cx="102" cy="114" r="46" fill="#EFF6FF" stroke="#2563EB" stroke-width="6"/>
            <text x="102" y="121" text-anchor="middle" fill="#111111" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="22">25:00</text>
            <rect x="164" y="66" width="132" height="26" rx="7" fill="#ECFDF5" stroke="#111111" stroke-width="2"/>
            <rect x="174" y="75" width="84" height="8" rx="4" fill="#10B981"/>
            <rect x="164" y="102" width="132" height="26" rx="7" fill="#FEF3C7" stroke="#111111" stroke-width="2"/>
            <rect x="174" y="111" width="96" height="8" rx="4" fill="#111111"/>
            <rect x="164" y="138" width="132" height="26" rx="7" fill="#F8FAFC" stroke="#111111" stroke-width="2"/>
            <text x="230" y="155" text-anchor="middle" fill="#2563EB" font-family="JetBrains Mono, monospace" font-weight="700" font-size="9.5">TIMELINE · JSON</text>
          </svg>`;

      case 'electronics':
        return `
          <svg viewBox="0 0 340 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="24" y="18" width="296" height="176" rx="16" fill="#111111"/>
            <rect x="18" y="12" width="296" height="176" rx="16" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <path d="M36 78H82L95 52L112 104L129 52L146 104L159 78H214" stroke="#10B981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="36" cy="78" r="6" fill="#111111"/>
            <circle cx="214" cy="78" r="6" fill="#111111"/>
            <rect x="228" y="44" width="68" height="68" rx="12" fill="#FEF3C7" stroke="#111111" stroke-width="2.2"/>
            <text x="262" y="76" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-weight="700" font-size="14">V=IR</text>
            <text x="262" y="96" text-anchor="middle" fill="#2563EB" font-family="JetBrains Mono, monospace" font-weight="700" font-size="9.5">80+ Qs</text>
            <rect x="34" y="130" width="264" height="42" rx="10" fill="#EFF6FF" stroke="#111111" stroke-width="2"/>
            <text x="166" y="156" text-anchor="middle" fill="#111111" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13.5">ELECTRONICS REVISION · AR/EN</text>
          </svg>`;

      case 'database':
        return `
          <svg viewBox="0 0 340 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="24" y="18" width="296" height="176" rx="16" fill="#111111"/>
            <rect x="18" y="12" width="296" height="176" rx="16" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <rect x="18" y="12" width="296" height="34" rx="14" fill="#2563EB" stroke="#111111" stroke-width="2.5"/>
            <text x="166" y="34" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">SQL &amp; DB REVISION · IT205</text>
            <rect x="34" y="58" width="112" height="58" rx="10" fill="#EFF6FF" stroke="#111111" stroke-width="2"/>
            <text x="90" y="84" text-anchor="middle" fill="#2563EB" font-family="JetBrains Mono, monospace" font-weight="700" font-size="12">ERD → MAP</text>
            <text x="90" y="103" text-anchor="middle" fill="#475569" font-family="JetBrains Mono, monospace" font-weight="700" font-size="9">THEORY + EXAMS</text>
            <rect x="160" y="58" width="138" height="58" rx="10" fill="#111111"/>
            <text x="172" y="80" fill="#10B981" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5">SELECT * FROM</text>
            <text x="172" y="99" fill="#F59E0B" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5">students WHERE;</text>
            <rect x="34" y="128" width="264" height="44" rx="10" fill="#ECFDF5" stroke="#111111" stroke-width="2"/>
            <text x="166" y="156" text-anchor="middle" fill="#111111" font-family="Cairo, sans-serif" font-weight="800" font-size="15">مراجعة قواعد البيانات · DDL &amp; DML</text>
          </svg>`;

      case 'revisions':
        return `
          <svg viewBox="0 0 340 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="24" y="18" width="296" height="176" rx="16" fill="#111111"/>
            <rect x="18" y="12" width="296" height="176" rx="16" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <rect x="18" y="12" width="296" height="34" rx="14" fill="#059669" stroke="#111111" stroke-width="2.5"/>
            <text x="166" y="34" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11.5">REVISIONS HUB · 4 COURSES</text>
            <rect x="34" y="58" width="124" height="52" rx="10" fill="#EFF6FF" stroke="#111111" stroke-width="2"/>
            <text x="96" y="88" text-anchor="middle" fill="#2563EB" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">ELECTRONICS</text>
            <rect x="174" y="58" width="124" height="52" rx="10" fill="#F3E8FF" stroke="#111111" stroke-width="2"/>
            <text x="236" y="88" text-anchor="middle" fill="#7C3AED" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">WINFORMS</text>
            <rect x="34" y="120" width="124" height="52" rx="10" fill="#ECFDF5" stroke="#111111" stroke-width="2"/>
            <text x="96" y="150" text-anchor="middle" fill="#059669" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">DATABASE</text>
            <rect x="174" y="120" width="124" height="52" rx="10" fill="#FFFBEB" stroke="#111111" stroke-width="2"/>
            <text x="236" y="150" text-anchor="middle" fill="#D97706" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">WEB (IT201)</text>
          </svg>`;

      case 'web':
        return `
          <svg viewBox="0 0 340 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="24" y="18" width="296" height="176" rx="16" fill="#111111"/>
            <rect x="18" y="12" width="296" height="176" rx="16" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <rect x="18" y="12" width="296" height="34" rx="14" fill="#2563EB" stroke="#111111" stroke-width="2.5"/>
            <text x="166" y="34" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11.5">WEB REVISION · HTML CSS ASP.NET</text>
            <rect x="34" y="58" width="132" height="114" rx="10" fill="#111111"/>
            <text x="46" y="82" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10">&lt;div class="box"&gt;</text>
            <text x="46" y="102" fill="#34D399" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10">  padding: 16px;</text>
            <text x="46" y="122" fill="#FBBF24" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10">  @Master Page</text>
            <text x="46" y="142" fill="#F472B6" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10">&lt;/div&gt;</text>
            <rect x="178" y="58" width="120" height="52" rx="10" fill="#EFF6FF" stroke="#111111" stroke-width="2"/>
            <text x="238" y="88" text-anchor="middle" fill="#2563EB" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5">LIVE COMPILER</text>
            <rect x="178" y="120" width="120" height="52" rx="10" fill="#ECFDF5" stroke="#111111" stroke-width="2"/>
            <text x="238" y="150" text-anchor="middle" fill="#059669" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10.5">10 VIDs + PDFs</text>
          </svg>`;

      case 'winforms':
      default:
        return `
          <svg viewBox="0 0 340 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="24" y="18" width="296" height="176" rx="16" fill="#111111"/>
            <rect x="18" y="12" width="296" height="176" rx="16" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <rect x="18" y="12" width="296" height="34" rx="14" fill="#7C3AED" stroke="#111111" stroke-width="2.5"/>
            <text x="166" y="34" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11.5">WINFORMS HUB · C# .NET</text>
            <rect x="34" y="60" width="102" height="110" rx="10" fill="#F3E8FF" stroke="#111111" stroke-width="2"/>
            <text x="85" y="112" text-anchor="middle" fill="#7C3AED" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="30">C#</text>
            <text x="85" y="138" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10">.NET DESKTOP</text>
            <rect x="148" y="60" width="148" height="50" rx="10" fill="#EFF6FF" stroke="#111111" stroke-width="2"/>
            <rect x="162" y="75" width="96" height="8" rx="4" fill="#111111"/>
            <rect x="162" y="90" width="68" height="7" rx="3.5" fill="#2563EB"/>
            <rect x="148" y="120" width="148" height="50" rx="10" fill="#ECFDF5" stroke="#111111" stroke-width="2"/>
            <text x="222" y="150" text-anchor="middle" fill="#059669" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11.5">RELATIONAL SQL</text>
          </svg>`;
    }
  }

  /* ---------- D. Projects: Sticky Stacking Deck + Interactive Hover Index ---------- */
  function initProjects() {
    const deckEl = document.getElementById('projects-deck');
    const indexListEl = document.getElementById('projects-index-list');
    const indexWrap = document.getElementById('projects-index');
    const previewCard = document.getElementById('hover-preview-card');
    const btnDeck = document.getElementById('view-deck-btn');
    const btnIndex = document.getElementById('view-index-btn');

    if (!deckEl || !indexListEl) return;

    // Render Deck View
    deckEl.innerHTML = PROJECTS.map((proj, idx) => {
      const isModal = proj.interaction === 'modal';
      const hasUrl = !isModal && proj.liveUrl && proj.liveUrl.trim().length > 0;
      const cueLabel = isModal ? 'Explore Details (عربي / EN)' : proj.ctaLabel || 'Open Live Site';
      const cueIcon = isModal ? 'fa-expand' : 'fa-arrow-up-right-from-square';
      const tagsHtml = proj.tech.map((t) => `<span class="project-tag">${t}</span>`).join('');

      const cardBody = `
        <div class="deck-visual accent-${proj.accent}">
          <span class="deck-num">${proj.num}</span>
          <span class="deck-badge">${proj.badge}</span>
          ${getCoverSvg(proj.coverType)}
        </div>
        <div class="deck-content">
          <div>
            <h3 class="deck-title">${proj.title}</h3>
            <p class="deck-tagline">${proj.tagline}</p>
            <p class="deck-summary">${proj.summary}</p>
            <div class="project-tags">${tagsHtml}</div>
          </div>
          <div class="deck-footer">
            <span>${cueLabel}</span>
            <span class="deck-arrow"><i class="fa-solid ${cueIcon}" aria-hidden="true"></i></span>
          </div>
        </div>
      `;

      if (isModal) {
        return `
          <div class="deck-card-slot" style="--stack-index:${idx}">
            <button type="button" class="deck-card" data-modal-project="${proj.id}" aria-label="Open details for ${proj.title}">
              ${cardBody}
            </button>
          </div>`;
      }

      return `
        <div class="deck-card-slot" style="--stack-index:${idx}">
          <a
            href="${hasUrl ? proj.liveUrl : '#projects'}"
            ${hasUrl ? 'target="_blank" rel="noopener noreferrer"' : `data-missing-url="${proj.title}"`}
            class="deck-card"
          >
            ${cardBody}
          </a>
        </div>`;
    }).join('');

    // Render Index View
    indexListEl.innerHTML = PROJECTS.map((proj) => {
      const isModal = proj.interaction === 'modal';
      const hasUrl = !isModal && proj.liveUrl && proj.liveUrl.trim().length > 0;
      const cueIcon = isModal ? 'fa-expand' : 'fa-arrow-up-right-from-square';
      const pills = proj.tech.slice(0, 3).map((t) => `<span class="project-tag">${t}</span>`).join('');

      const inner = `
        <span class="index-num">${proj.num}</span>
        <span>
          <span class="index-name">${proj.title}</span>
          <span class="index-sub">${proj.tagline}</span>
        </span>
        <span class="index-meta">${pills}</span>
        <span class="index-arrow"><i class="fa-solid ${cueIcon}" aria-hidden="true"></i></span>
      `;

      if (isModal) {
        return `<button type="button" class="index-row" data-modal-project="${proj.id}" data-preview-id="${proj.id}">${inner}</button>`;
      }
      return `
        <a
          href="${hasUrl ? proj.liveUrl : '#projects'}"
          ${hasUrl ? 'target="_blank" rel="noopener noreferrer"' : `data-missing-url="${proj.title}"`}
          class="index-row"
          data-preview-id="${proj.id}"
        >${inner}</a>`;
    }).join('');

    // Wire triggers across both views
    document.querySelectorAll('[data-modal-project]').forEach((el) => {
      el.addEventListener('click', () => openProjectModal(el.dataset.modalProject));
    });

    document.querySelectorAll('[data-missing-url]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(`Paste ${el.dataset.missingUrl} liveUrl in js/projects-data.js`);
      });
    });

    // View Switcher
    function setView(mode) {
      const isDeck = mode === 'deck';
      deckEl.hidden = !isDeck;
      if (indexWrap) indexWrap.hidden = isDeck;
      if (btnDeck) {
        btnDeck.classList.toggle('active', isDeck);
        btnDeck.setAttribute('aria-pressed', String(isDeck));
      }
      if (btnIndex) {
        btnIndex.classList.toggle('active', !isDeck);
        btnIndex.setAttribute('aria-pressed', String(!isDeck));
      }
      if (previewCard) previewCard.classList.remove('is-visible');
    }

    if (btnDeck) btnDeck.addEventListener('click', () => setView('deck'));
    if (btnIndex) btnIndex.addEventListener('click', () => setView('index'));

    // Desktop Hover Floating Preview Card in Index View
    if (previewCard && isFinePointer && !prefersReducedMotion) {
      const previewVisual = previewCard.querySelector('.hover-preview-visual');
      const previewTitle = previewCard.querySelector('[data-preview-title]');
      const previewBadge = previewCard.querySelector('[data-preview-badge]');

      indexListEl.querySelectorAll('.index-row[data-preview-id]').forEach((row) => {
        row.addEventListener('pointerenter', () => {
          const p = PROJECTS.find((item) => item.id === row.dataset.previewId);
          if (!p) return;
          if (previewVisual) {
            previewVisual.className = `hover-preview-visual deck-visual accent-${p.accent}`;
            previewVisual.innerHTML = getCoverSvg(p.coverType);
          }
          if (previewTitle) previewTitle.textContent = p.title;
          if (previewBadge) previewBadge.textContent = p.badge;
          previewCard.classList.add('is-visible');
        });

        row.addEventListener('pointermove', (e) => {
          const x = Math.min(window.innerWidth - 312, e.clientX + 26);
          const y = Math.max(80, Math.min(window.innerHeight - 250, e.clientY - 110));
          previewCard.style.transform = `translate3d(${x.toFixed(0)}px, ${y.toFixed(0)}px, 0) rotate(-2.5deg)`;
        });
      });

      indexListEl.addEventListener('pointerleave', () => {
        previewCard.classList.remove('is-visible');
      });
    }
  }

  /* ---------- Latest GitHub Release Direct APK Resolver (Zero-404 Prefetch) ---------- */
  const apkCache = {}; // { 'OmarTarshan/Mafioso': { apkUrl, repoExists } }

  async function resolveRepoApk(repo, fallbackUrl) {
    if (apkCache[repo]) return apkCache[repo];
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (res.ok) {
        const data = await res.json();
        const apkAsset = Array.isArray(data.assets)
          ? data.assets.find((a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk'))
          : null;
        if (apkAsset && apkAsset.browser_download_url) {
          apkCache[repo] = { apkUrl: apkAsset.browser_download_url, repoExists: true };
          return apkCache[repo];
        }
      }
    } catch (_) {}
    apkCache[repo] = { apkUrl: fallbackUrl || '', repoExists: Boolean(fallbackUrl) };
    return apkCache[repo];
  }

  function prefetchLatestApks() {
    const modalRepos = PROJECTS.filter((p) => p.githubRepo);
    if (!modalRepos.length) return;

    // Fetch public repo list first (HTTP 200) so unpublished repos like Thamra never log a 404
    fetch('https://api.github.com/users/OmarTarshan/repos?per_page=100', {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then((r) => (r.ok ? r.json() : []))
      .then((repos) => {
        const existingNames = new Set(
          Array.isArray(repos) ? repos.map((r) => String(r.full_name || '').toLowerCase()) : []
        );
        modalRepos.forEach((p) => {
          if (existingNames.has(p.githubRepo.toLowerCase())) {
            resolveRepoApk(p.githubRepo, p.fallbackApkUrl).then(() => {
              if (activeProject && activeProject.id === p.id) renderModal();
            });
          } else {
            apkCache[p.githubRepo] = { apkUrl: p.fallbackApkUrl || '', repoExists: false };
          }
        });
      })
      .catch(() => {
        // Offline / rate-limited fallback
        modalRepos.forEach((p) => {
          apkCache[p.githubRepo] = { apkUrl: p.fallbackApkUrl || '', repoExists: Boolean(p.fallbackApkUrl) };
        });
      });
  }

  function triggerDirectApkDownload(url, label) {
    if (!url) return;
    showToast(`Downloading ${label}…`);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', '');
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  /* ---------- Bilingual Modals (Thamra & Mafioso) ---------- */
  let activeProject = null;
  let activeLang = 'ar';

  function renderModal() {
    if (!activeProject || !activeProject.modal) return;
    const m = activeProject.modal;
    const copy = m[activeLang];
    const isAr = activeLang === 'ar';

    const banner = document.getElementById('modal-banner');
    const metaPill = document.getElementById('modal-meta-pill');
    const body = document.getElementById('modal-scroll-body');
    const btnAr = document.getElementById('lang-btn-ar');
    const btnEn = document.getElementById('lang-btn-en');

    banner.className = `modal-banner accent-${activeProject.accent}`;
    metaPill.textContent = m.headerMeta;
    btnAr.classList.toggle('active', isAr);
    btnEn.classList.toggle('active', !isAr);
    btnAr.setAttribute('aria-pressed', String(isAr));
    btnEn.setAttribute('aria-pressed', String(!isAr));
    body.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    const featuresHtml = copy.features
      .map(
        (f) => `
        <div class="modal-feature-card">
          <div class="modal-feature-top">
            <span class="modal-feature-icon ${f.accent}"><i class="fa-solid ${f.icon}" aria-hidden="true"></i></span>
            <h5>${f.title}</h5>
          </div>
          <p>${f.desc}</p>
        </div>`
      )
      .join('');

    const techHtml = activeProject.tech.map((t) => `<span class="project-tag">${t}</span>`).join('');

    const resolved = activeProject.githubRepo ? apkCache[activeProject.githubRepo] : null;
    const directApkUrl = (resolved && resolved.apkUrl) || activeProject.fallbackApkUrl || '';

    let actionsHtml = '';
    if (activeProject.id === 'thamra') {
      actionsHtml = `
        <button type="button" class="neo-btn neo-btn-emerald" id="modal-direct-apk-btn">
          <i class="fa-solid fa-download"></i>
          <span>${copy.apkCta}</span>
        </button>`;
    } else if (activeProject.id === 'mafioso') {
      actionsHtml = `
        <button type="button" class="neo-btn neo-btn-emerald" id="modal-direct-apk-btn">
          <i class="fa-solid fa-download"></i>
          <span>${copy.apkCta}</span>
        </button>
        <a href="${activeProject.links.github}" target="_blank" rel="noopener noreferrer" class="neo-btn neo-btn-dark neo-btn-sm">
          <i class="fa-brands fa-github"></i>
          <span>${copy.githubCta}</span>
        </a>`;
    }

    body.innerHTML = `
      <h3 class="modal-project-title">${copy.title}</h3>
      <p class="modal-overview">${copy.overview}</p>
      <h4 class="modal-subhead">${copy.howItWorksTitle}</h4>
      <div class="modal-features-grid">${featuresHtml}</div>
      <h4 class="modal-subhead">${copy.stackTitle}</h4>
      <div class="modal-tech-row">${techHtml}</div>
      <div class="modal-footer-actions">
        ${actionsHtml}
        <button type="button" class="neo-btn neo-btn-light neo-btn-sm" id="modal-close-footer">${copy.closeCta}</button>
      </div>
    `;

    const directBtn = document.getElementById('modal-direct-apk-btn');
    if (directBtn && directApkUrl) {
      directBtn.addEventListener('click', () => {
        triggerDirectApkDownload(directApkUrl, `${activeProject.id === 'mafioso' ? 'Mafioso' : 'Thamra'}.apk`);
      });
    }

    const closeFooter = document.getElementById('modal-close-footer');
    if (closeFooter) closeFooter.addEventListener('click', closeProjectModal);
  }

  function openProjectModal(id) {
    const proj = PROJECTS.find((p) => p.id === id);
    if (!proj || !proj.modal) return;
    activeProject = proj;
    activeLang = proj.modal.defaultLang || 'ar';
    renderModal();

    const backdrop = document.getElementById('project-modal');
    if (backdrop) {
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    const backdrop = document.getElementById('project-modal');
    if (backdrop) {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    activeProject = null;
    document.body.style.overflow = '';
  }

  function initModals() {
    const backdrop = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const btnAr = document.getElementById('lang-btn-ar');
    const btnEn = document.getElementById('lang-btn-en');

    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeProjectModal();
      });
    }
    if (btnAr) {
      btnAr.addEventListener('click', () => {
        if (activeLang !== 'ar') { activeLang = 'ar'; renderModal(); }
      });
    }
    if (btnEn) {
      btnEn.addEventListener('click', () => {
        if (activeLang !== 'en') { activeLang = 'en'; renderModal(); }
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeProject) closeProjectModal();
    });
  }

  /* ---------- Magnetic LET'S TALK. (Desktop Hover + Mobile Scroll Wave & Finger Slide) ---------- */
  function initLetsTalk() {
    const el = document.getElementById('lets-talk-headline');
    if (!el) return;

    const text = "LET'S TALK.";
    const accents = ['#2563EB', '#10B981', '#F59E0B', '#F43F5E'];
    el.innerHTML = '';
    const letters = [];

    [...text].forEach((ch, idx) => {
      const span = document.createElement('span');
      if (ch === ' ') {
        span.className = 'talk-space';
        span.innerHTML = '&nbsp;';
      } else {
        span.className = 'talk-letter';
        span.textContent = ch;
        span.dataset.accent = accents[idx % accents.length];
        span.style.setProperty('--wave-accent', accents[idx % accents.length]);
        span.style.setProperty('--wave-delay', `${idx * 55}ms`);
        letters.push(span);
      }
      el.appendChild(span);
    });

    if (prefersReducedMotion) return;

    // Automatic colorful letter wave when scrolling into view (great on mobile & desktop!)
    function playLetterWave() {
      letters.forEach((span) => span.classList.remove('is-wave'));
      void el.offsetWidth;
      letters.forEach((span) => span.classList.add('is-wave'));
      setTimeout(() => {
        letters.forEach((span) => span.classList.remove('is-wave'));
      }, letters.length * 55 + 650);
    }

    if ('IntersectionObserver' in window) {
      const waveIo = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            playLetterWave();
          }
        },
        { threshold: 0.45 }
      );
      waveIo.observe(el);
    }

    let cachedRects = [];
    function cacheRects() {
      cachedRects = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
      });
    }

    function applyProximity(clientX, clientY, radius) {
      if (!cachedRects.length) cacheRects();
      letters.forEach((span, i) => {
        const { cx, cy } = cachedRects[i];
        const dist = Math.hypot(clientX - cx, clientY - cy);
        if (dist < radius) {
          const p = 1 - dist / radius;
          const lift = -p * 15;
          const tilt = ((clientX - cx) / radius) * 13 * p;
          span.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
          span.style.color = p > 0.35 ? span.dataset.accent : '#111111';
        } else {
          span.style.transform = '';
          span.style.color = '';
        }
      });
    }

    function resetLetters() {
      cachedRects = [];
      letters.forEach((span) => {
        span.style.transform = '';
        span.style.color = '';
      });
    }

    // Desktop hover
    if (isFinePointer) {
      el.addEventListener('pointerenter', cacheRects);
      el.addEventListener('pointermove', (e) => applyProximity(e.clientX, e.clientY, 145));
      el.addEventListener('pointerleave', resetLetters);
    }

    // Mobile touch tap & finger slide across letters
    el.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      cacheRects();
      applyProximity(e.touches[0].clientX, e.touches[0].clientY, 95);
    }, { passive: true });

    el.addEventListener('touchmove', (e) => {
      if (!e.touches.length) return;
      applyProximity(e.touches[0].clientX, e.touches[0].clientY, 95);
    }, { passive: true });

    el.addEventListener('touchend', () => {
      setTimeout(resetLetters, 180);
    }, { passive: true });

    el.addEventListener('touchcancel', resetLetters, { passive: true });
  }

  /* ---------- Mobile Scroll-Active Card Focus (60fps IntersectionObserver) ---------- */
  function initMobileScrollMotion() {
    if (prefersReducedMotion || isFinePointer || !('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll('.skill-group, .arch-console, .deck-card');
    if (!targets.length) return;

    const focusIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('in-focus', entry.isIntersecting);
        });
      },
      { threshold: 0.35, rootMargin: '-18% 0px -18% 0px' }
    );

    targets.forEach((t) => focusIo.observe(t));
  }

  /* ---------- Lightweight IntersectionObserver Scroll Reveals ---------- */
  function initScrollReveals() {
    const items = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    items.forEach((el) => io.observe(el));
  }

  window.addEventListener('DOMContentLoaded', () => {
    initHeroEntrance();
    initContactWiring();
    initScrollAndDock();
    initMagneticButtons();
    initTypewriter();
    initArchConsole();
    initProjects();
    initModals();
    prefetchLatestApks();
    initLetsTalk();
    initScrollReveals();
    initMobileScrollMotion();
  });
})();
