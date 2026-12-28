/**
 * 12-Cursor Full-Page Self-Building Website Animation Engine
 * A swarm of 12 named Figma-style cursors collaboratively builds EVERY section
 * step-by-step from Header to Footer with guided smooth scroll, selection boxes,
 * click ripples, cursor trails, Skip (Esc), and a Replay Build button.
 */

(function () {
  "use strict";

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  // 12 collaborating builder cursors across the full page
  const CREW = [
    { id: "html", label: "HTML", short: "H", color: "#38bdf8", spawn: [-90, 0.12] },
    { id: "css", label: "CSS", short: "C", color: "#34d399", spawn: [-90, 0.65] },
    { id: "js", label: "JS", short: "J", color: "#fbbf24", spawn: [1.08, 0.58] },
    { id: "ui", label: "UI", short: "U", color: "#a78bfa", spawn: [1.08, 0.14] },
    { id: "ux", label: "UX", short: "X", color: "#f472b6", spawn: [-90, 0.36] },
    { id: "grid", label: "GRID", short: "G", color: "#22d3ee", spawn: [0.35, -80] },
    { id: "type", label: "TYPE", short: "T", color: "#60a5fa", spawn: [0.68, -80] },
    { id: "data", label: "DATA", short: "D", color: "#4ade80", spawn: [1.08, 0.85] },
    { id: "motion", label: "MOTN", short: "M", color: "#c084fc", spawn: [-90, 0.9] },
    { id: "a11y", label: "A11Y", short: "A", color: "#fb923c", spawn: [0.22, 1.12] },
    { id: "git", label: "GIT", short: "I", color: "#f87171", spawn: [0.78, 1.12] },
    { id: "qa", label: "QA", short: "Q", color: "#2dd4bf", spawn: [0.5, 1.14] }
  ];

  // Collect all elements tagged for step-by-step construction
  const buildNodes = [];
  const registerEl = (el, ox = "0px", oy = "26px") => {
    if (!el || el.hasAttribute("data-sb")) return el;
    el.setAttribute("data-sb", "");
    el.style.setProperty("--sb-ox", ox);
    el.style.setProperty("--sb-oy", oy);
    buildNodes.push(el);
    return el;
  };

  const q = (sel) => document.querySelector(sel);
  const qa = (sel) => Array.from(document.querySelectorAll(sel));

  // Register elements across ALL 10 sections
  const headerEl = q("header#header");

  const mapHero = {
    avatar: registerEl(q(".hero .avatar"), "-34px", "-22px"),
    status: registerEl(q(".hero .status"), "34px", "-16px"),
    ticker: registerEl(q(".hero .role-ticker"), "-28px", "14px"),
    headline: registerEl(q(".hero h1"), "0px", "32px"),
    lead: registerEl(q(".hero .lead"), "28px", "18px"),
    actions: registerEl(q(".hero .actions"), "-26px", "20px"),
    socials: registerEl(q(".hero .socials"), "26px", "18px"),
    terminal: registerEl(q(".hero .dev-terminal"), "0px", "40px")
  };

  const stackSection = q("#clients");
  const stackPills = qa("#clients .stack-pill").map((el, i) =>
    registerEl(el, i % 2 === 0 ? "-22px" : "22px", "18px")
  );
  const stackEyebrow = registerEl(q("#clients .eyebrow"), "0px", "14px");

  const aboutSec = q("#about");
  const aboutEls = [
    registerEl(q("#about .section-title"), "0px", "22px"),
    registerEl(q("#about .story"), "-20px", "22px"),
    registerEl(q("#about .banner-preview"), "0px", "30px"),
    ...qa("#about .counter").map((el, i) => registerEl(el, i % 2 === 0 ? "-20px" : "20px", "24px"))
  ].filter(Boolean);

  const focusSec = q("#services");
  const focusEls = [
    registerEl(q("#services .section-title"), "0px", "22px"),
    ...qa("#services .row-item").map((el, i) => registerEl(el, i % 2 === 0 ? "-32px" : "32px", "14px"))
  ].filter(Boolean);

  const skillsSec = q("#skills");
  const skillsEls = [
    registerEl(q("#skills .section-title"), "0px", "22px"),
    registerEl(q("#skills .intro"), "-28px", "20px"),
    ...qa("#skills .progress").map((el) => registerEl(el, "28px", "12px"))
  ].filter(Boolean);

  const journeySec = q("#experience");
  const journeyEls = [
    registerEl(q("#experience .section-title"), "0px", "22px"),
    registerEl(q("#experience .activity-card"), "0px", "28px"),
    ...qa("#experience .timeline").map((el, i) => registerEl(el, i === 0 ? "-28px" : "28px", "20px")),
    registerEl(q("#experience .btn-row"), "0px", "20px")
  ].filter(Boolean);

  const portfolioSec = q("#portfolio");
  const portfolioEls = [
    registerEl(q("#portfolio .section-title"), "0px", "22px"),
    registerEl(q("#portfolio .portfolio-filters"), "0px", "18px"),
    ...qa("#portfolio .case").map((el, i) => registerEl(el, i % 2 === 0 ? "-32px" : "32px", "26px"))
  ].filter(Boolean);

  const highlightsSec = q("#highlights");
  const highlightsEls = [
    registerEl(q("#highlights .section-title"), "0px", "22px"),
    ...qa("#highlights .q-card").map((el, i) => registerEl(el, (i - 1) * 20 + "px", "24px"))
  ].filter(Boolean);

  const processSec = q("#process");
  const processEls = [
    registerEl(q("#process .section-title"), "0px", "22px"),
    ...qa("#process .step").map((el, i) => registerEl(el, i % 2 === 0 ? "-18px" : "18px", "22px"))
  ].filter(Boolean);

  const ctaSec = q("#cta");
  const ctaEl = registerEl(q("#cta .cta-center"), "0px", "28px");

  const contactSec = q("#contact");
  const contactEls = [
    registerEl(q("#contact .section-title"), "0px", "22px"),
    registerEl(q("#contact .quick"), "0px", "18px"),
    registerEl(q("#contact form"), "0px", "28px")
  ].filter(Boolean);

  const footerSec = q("footer#footer");
  const footerCols = qa("footer .footer-top > .row > div").map((el, i) =>
    registerEl(el, i % 2 === 0 ? "-20px" : "20px", "22px")
  );

  // Skip preloader so build starts immediately
  document.body.classList.add("sb-has-intro");
  const preloader = document.getElementById("preloader");
  if (preloader) preloader.remove();

  // Inject overlays + 12 cursors + HUD + Replay pill
  const grid = document.createElement("div");
  grid.id = "sb-grid-overlay";
  grid.setAttribute("aria-hidden", "true");

  const cursorsLayer = document.createElement("div");
  cursorsLayer.id = "sb-cursors-layer";
  cursorsLayer.setAttribute("aria-hidden", "true");

  const cursorNodes = {};
  const cursorPos = {};
  CREW.forEach((m) => {
    const node = document.createElement("div");
    node.className = "sb-cursor";
    node.style.setProperty("--c", m.color);
    node.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.2 3.2L19.4 10.6L12.6 12.8L10.4 19.6L5.2 3.2Z" fill="${m.color}" stroke="#06121f" stroke-width="1.6" stroke-linejoin="round"/>
      </svg>
      <span class="sb-cursor-tag">${m.label}</span>
    `;
    cursorsLayer.appendChild(node);
    cursorNodes[m.id] = node;
    cursorPos[m.id] = { x: -120, y: -120 };
  });

  const shownCrew = CREW.slice(0, 6);
  const hud = document.createElement("div");
  hud.id = "sb-hud";
  hud.className = "sb-hud-hidden";
  hud.setAttribute("role", "status");
  hud.setAttribute("aria-live", "polite");
  hud.innerHTML = `
    <div class="sb-hud-bar">
      <span class="sb-hud-status"><span class="sb-hud-dot" id="sb-hud-dot"></span><span id="sb-hud-label">12 cursors building...</span></span>
      <button type="button" id="sb-skip-btn" class="sb-skip-btn">Skip (Esc)</button>
    </div>
    <div class="sb-hud-crew">
      <div class="sb-avatars">
        ${shownCrew.map((c) => `<span style="background:${c.color}" title="${c.label}">${c.short}</span>`).join("")}
        <span class="sb-more">+${CREW.length - shownCrew.length}</span>
      </div>
      <div class="sb-hud-step" id="sb-hud-step">Step 1/10</div>
    </div>
    <div class="sb-hud-action" id="sb-hud-action">joining canvas...</div>
    <div class="sb-hud-progress"><div id="sb-hud-fill"></div></div>
  `;

  const replayBtn = document.createElement("button");
  replayBtn.id = "sb-replay-btn";
  replayBtn.type = "button";
  replayBtn.innerHTML = `<i class="bi bi-cursor-fill"></i> Replay 12-Cursor Build`;
  replayBtn.setAttribute("aria-label", "Replay 12-cursor full-page self-building animation");

  document.body.appendChild(grid);
  document.body.appendChild(cursorsLayer);
  document.body.appendChild(hud);
  document.body.appendChild(replayBtn);

  const hudLabel = document.getElementById("sb-hud-label");
  const hudDot = document.getElementById("sb-hud-dot");
  const hudStep = document.getElementById("sb-hud-step");
  const hudAction = document.getElementById("sb-hud-action");
  const hudFill = document.getElementById("sb-hud-fill");
  const skipBtn = document.getElementById("sb-skip-btn");

  let timers = [];
  let isBuilding = false;
  let autoScrollAllowed = true;
  const SPEED = 0.5; // 2x snappy build speed (~7.2s total across all 10 steps)

  const clearTimers = () => {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  };

  const schedule = (ms, fn) => {
    timers.push(setTimeout(fn, Math.round(ms * SPEED)));
  };

  const getSpawnCoords = (spawn) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const x = spawn[0] <= 2 && spawn[0] >= -0.5 ? spawn[0] * vw : spawn[0];
    const y = spawn[1] <= 2 && spawn[1] >= -0.5 ? spawn[1] * vh : spawn[1];
    return [x, y];
  };

  const dropTrail = (x, y, color) => {
    const dot = document.createElement("div");
    dot.className = "sb-trail-dot";
    dot.style.left = `${Math.round(x)}px`;
    dot.style.top = `${Math.round(y)}px`;
    dot.style.setProperty("--c", color);
    cursorsLayer.appendChild(dot);
    setTimeout(() => dot.remove(), 300);
  };

  const moveCursor = (id, x, y, show = true, withTrail = false) => {
    const node = cursorNodes[id];
    const member = CREW.find((c) => c.id === id);
    if (!node || !member) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cx = show ? Math.max(12, Math.min(vw - 74, x)) : x;
    const cy = show ? Math.max(12, Math.min(vh - 36, y)) : y;

    if (withTrail && show) {
      const prev = cursorPos[id];
      const mx = (prev.x + cx) / 2;
      const my = (prev.y + cy) / 2;
      if (prev.x > 0 && prev.y > 0) dropTrail(mx, my, member.color);
    }

    cursorPos[id] = { x: cx, y: cy };
    node.style.transform = `translate(${Math.round(cx)}px, ${Math.round(cy)}px)`;
    node.classList.toggle("visible", show);
  };

  const spawnRipple = (x, y, color) => {
    const r = document.createElement("div");
    r.className = "sb-click-ripple";
    r.style.left = `${Math.round(x)}px`;
    r.style.top = `${Math.round(y)}px`;
    r.style.setProperty("--c", color);
    cursorsLayer.appendChild(r);
    setTimeout(() => r.remove(), 360);
  };

  const clickAt = (id, x, y) => {
    const node = cursorNodes[id];
    const member = CREW.find((c) => c.id === id);
    if (!node || !member) return;
    node.classList.add("clicking");
    spawnRipple(x, y, member.color);
    setTimeout(() => node.classList.remove("clicking"), 150);
  };

  const drawSelectionBox = (targetEl, color) => {
    if (!targetEl) return;
    const r = targetEl.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) return;
    if (r.bottom < 0 || r.top > window.innerHeight) return;

    const box = document.createElement("div");
    box.className = "sb-sel-box";
    box.style.setProperty("--c", color);
    box.style.left = `${Math.round(r.left - 3)}px`;
    box.style.top = `${Math.round(r.top - 3)}px`;
    box.style.width = `${Math.round(r.width + 6)}px`;
    box.style.height = `${Math.round(r.height + 6)}px`;
    box.innerHTML = `
      <span class="handle tl"></span>
      <span class="handle tr"></span>
      <span class="handle bl"></span>
      <span class="handle br"></span>
      <span class="sb-sel-dim">${Math.round(r.width)}×${Math.round(r.height)}</span>
    `;
    cursorsLayer.appendChild(box);
    setTimeout(() => box.remove(), 450);
  };

  const anchorOf = (el, ax = 0.5, ay = 0.5) => {
    if (!el) return [window.innerWidth * ax, window.innerHeight * ay];
    const r = el.getBoundingClientRect();
    const x = r.left + r.width * ax;
    const y = Math.max(26, Math.min(window.innerHeight - 60, r.top + r.height * ay));
    return [x, y];
  };

  const scrollToSection = (sectionEl, offset = 72) => {
    if (!sectionEl || !autoScrollAllowed) return;
    const top = Math.max(0, sectionEl.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top, behavior: "smooth" });
  };

  const revealWithCursor = (cursorId, targetEl, label, ax = 0.5, ay = 0.5, drawBox = true) => {
    if (!targetEl) return;
    const member = CREW.find((c) => c.id === cursorId);
    if (!member) return;
    const [tx, ty] = anchorOf(targetEl, ax, ay);
    moveCursor(cursorId, tx, ty, true, true);
    if (hudAction && label) hudAction.textContent = `${member.label}: ${label}`;

    schedule(260, () => {
      if (!isBuilding) return;
      clickAt(cursorId, tx, ty);
      targetEl.classList.add("sb-in");
      if (targetEl.hasAttribute("data-aos")) targetEl.classList.add("aos-animate");
      if (drawBox) {
        schedule(60, () => drawSelectionBox(targetEl, member.color));
      }
    });
  };

  // Ambient idle drift for extra cursors so ALL 12 feel alive during every step
  const swarmAmbient = (activeIds) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    CREW.forEach((m) => {
      if (activeIds.includes(m.id)) return;
      const rx = 0.1 + Math.random() * 0.8;
      const ry = 0.12 + Math.random() * 0.76;
      moveCursor(m.id, vw * rx, vh * ry, true, false);
    });
  };

  const scatterCursorsOff = () => {
    CREW.forEach((m) => {
      const [sx, sy] = getSpawnCoords(m.spawn);
      moveCursor(m.id, sx, sy, false, false);
    });
  };

  const setStepHud = (stepNum, total, pct, text) => {
    if (hudStep) hudStep.textContent = `Step ${stepNum}/${total}`;
    if (hudFill) hudFill.style.width = `${pct}%`;
    if (hudAction) hudAction.textContent = text;
  };

  const finishBuild = (instant) => {
    clearTimers();
    isBuilding = false;

    // Guarantee every single element & AOS node is visible
    buildNodes.forEach((el) => el.classList.add("sb-in"));
    qa("[data-aos]").forEach((el) => el.classList.add("aos-animate"));
    qa("#skills .progress-bar").forEach((bar) => {
      const val = bar.getAttribute("aria-valuenow");
      if (val) bar.style.width = `${val}%`;
    });

    document.body.classList.remove("sb-building", "sb-stage-skeleton", "sb-stage-themed", "sb-header-in", "sb-nav-in");

    if (instant) {
      cursorsLayer.querySelectorAll(".sb-sel-box, .sb-click-ripple, .sb-trail-dot").forEach((n) => n.remove());
      CREW.forEach((m) => cursorNodes[m.id].classList.remove("visible"));
    } else {
      scatterCursorsOff();
      if (autoScrollAllowed) {
        schedule(450, () => window.scrollTo({ top: 0, behavior: "smooth" }));
      }
    }

    if (hudFill) hudFill.style.width = "100%";
    if (hudDot) hudDot.classList.add("done");
    if (hudStep) hudStep.textContent = instant ? "Skipped" : "10/10 Done";
    if (hudLabel) hudLabel.textContent = instant ? "site ready" : "✓ built in ~7s (2×)!";
    if (hudAction) hudAction.textContent = instant ? "all sections revealed" : "entire site built cleanly";

    schedule(instant ? 80 : 1800, () => {
      hud.classList.add("sb-hud-hidden");
      replayBtn.classList.add("visible");
      if (window.AOS && typeof window.AOS.refresh === "function") {
        window.AOS.refresh();
      }
    });
  };

  const startBuild = (fromReplay) => {
    clearTimers();
    autoScrollAllowed = true;

    if (fromReplay && window.scrollY > 30) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    isBuilding = true;
    replayBtn.classList.remove("visible");
    cursorsLayer.querySelectorAll(".sb-sel-box, .sb-click-ripple, .sb-trail-dot").forEach((n) => n.remove());

    if (hudDot) hudDot.classList.remove("done");
    if (hudFill) hudFill.style.width = "0%";
    if (hudLabel) hudLabel.textContent = "12 cursors building...";
    if (hudStep) hudStep.textContent = "Step 1/10";
    if (hudAction) hudAction.textContent = "crew joining canvas...";

    // Reset all elements into pre-built state
    buildNodes.forEach((el) => el.classList.remove("sb-in"));
    document.body.classList.remove("sb-header-in", "sb-nav-in", "sb-stage-themed");
    document.body.classList.add("sb-building", "sb-stage-skeleton");

    // Position all 12 cursors at edges
    CREW.forEach((m) => {
      const [sx, sy] = getSpawnCoords(m.spawn);
      const node = cursorNodes[m.id];
      node.style.transition = "none";
      node.style.transform = `translate(${Math.round(sx)}px, ${Math.round(sy)}px)`;
      cursorPos[m.id] = { x: sx, y: sy };
      node.classList.add("visible");
      void node.offsetWidth;
      node.style.transition = "";
    });

    hud.classList.remove("sb-hud-hidden");

    const STEPS = 10;

    // ---------------------------------------------------------------
    // STEP 1 (120ms): Header + Hero Assembly + Theme Injection
    // ---------------------------------------------------------------
    schedule(120, () => {
      if (!isBuilding) return;
      setStepHud(1, STEPS, 10, "HTML/UI/CSS: building header & hero");
      swarmAmbient(["html", "ui", "type", "css", "js", "ux"]);

      const [hx, hy] = anchorOf(headerEl, 0.35, 0.5);
      moveCursor("html", hx, Math.max(26, hy), true, true);
      schedule(240, () => {
        if (!isBuilding) return;
        clickAt("html", hx, Math.max(26, hy));
        document.body.classList.add("sb-header-in");
        schedule(140, () => document.body.classList.add("sb-nav-in"));
      });

      schedule(220, () => revealWithCursor("ui", mapHero.avatar, "placing portrait", 0.5, 0.5));
      schedule(340, () => revealWithCursor("ux", mapHero.status, "adding status pill", 0.6, 0.5, false));
      schedule(460, () => revealWithCursor("js", mapHero.ticker, "wiring typewriter", 0.55, 0.5, false));
      schedule(560, () => revealWithCursor("type", mapHero.headline, "setting headline", 0.35, 0.45));
      schedule(700, () => revealWithCursor("html", mapHero.lead, "writing bio lead", 0.68, 0.55, false));
      schedule(860, () => {
        if (!isBuilding) return;
        // CSS cursor injects color palette across entire page!
        const [cx, cy] = anchorOf(mapHero.headline, 0.72, 0.5);
        moveCursor("css", cx, cy, true, true);
        schedule(240, () => {
          if (!isBuilding) return;
          clickAt("css", cx, cy);
          document.body.classList.remove("sb-stage-skeleton");
          document.body.classList.add("sb-stage-themed");
          spawnRipple(window.innerWidth * 0.5, window.innerHeight * 0.38, "#38bdf8");
          spawnRipple(window.innerWidth * 0.5, window.innerHeight * 0.38, "#818cf8");
        });
        revealWithCursor("ui", mapHero.actions, "styling CTA buttons", 0.42, 0.5, false);
        revealWithCursor("git", mapHero.socials, "linking socials", 0.5, 0.5, false);
      });
    });

    // ---------------------------------------------------------------
    // STEP 2 (1680ms): Terminal & Core Stack Strip
    // ---------------------------------------------------------------
    schedule(1680, () => {
      if (!isBuilding) return;
      setStepHud(2, STEPS, 20, "JS/GIT/GRID: booting terminal & stack");
      if (mapHero.terminal) scrollToSection(mapHero.terminal, 130);
      swarmAmbient(["js", "grid", "qa", "git"]);

      schedule(260, () => {
        revealWithCursor("js", mapHero.terminal, "booting bash terminal", 0.45, 0.42);
      });
      schedule(560, () => {
        if (!isBuilding) return;
        revealWithCursor("type", stackEyebrow, "labeling stack", 0.5, 0.5, false);
        stackPills.forEach((pill, i) => {
          const cid = ["grid", "git", "qa", "a11y", "css", "motion", "ui"][i % 7];
          schedule(i * 95, () => revealWithCursor(cid, pill, "dropping tech pill", 0.5, 0.5, false));
        });
      });
    });

    // ---------------------------------------------------------------
    // STEP 3 (3150ms): About Me + Banner + Counters
    // ---------------------------------------------------------------
    schedule(3150, () => {
      if (!isBuilding) return;
      setStepHud(3, STEPS, 31, "TYPE/UI/DATA: assembling About & stats");
      scrollToSection(aboutSec, 70);
      swarmAmbient(["type", "ui", "data", "css", "grid"]);

      schedule(320, () => {
        aboutEls.forEach((el, i) => {
          const cid = ["type", "html", "ui", "data", "css", "grid", "qa"][i % 7];
          schedule(i * 120, () => revealWithCursor(cid, el, "building about", 0.35 + (i % 3) * 0.2, 0.5, i === 2 || i === 3));
        });
      });
    });

    // ---------------------------------------------------------------
    // STEP 4 (4550ms): Focus Areas (01–05)
    // ---------------------------------------------------------------
    schedule(4550, () => {
      if (!isBuilding) return;
      setStepHud(4, STEPS, 42, "UX/GRID/A11Y: laying out Focus Areas");
      scrollToSection(focusSec, 70);
      swarmAmbient(["ux", "grid", "a11y", "html"]);

      schedule(300, () => {
        focusEls.forEach((el, i) => {
          const cid = ["ux", "html", "ui", "js", "data", "git"][i % 6];
          schedule(i * 115, () => revealWithCursor(cid, el, `mounting focus row ${i}`, 0.22 + (i % 4) * 0.18, 0.5, i === 1 || i === 3));
        });
      });
    });

    // ---------------------------------------------------------------
    // STEP 5 (5850ms): Skills & Animated Progress Bars
    // ---------------------------------------------------------------
    schedule(5850, () => {
      if (!isBuilding) return;
      setStepHud(5, STEPS, 53, "DATA/CSS/MOTN: animating skill bars");
      scrollToSection(skillsSec, 70);
      swarmAmbient(["data", "css", "motion", "type"]);

      schedule(300, () => {
        skillsEls.forEach((el, i) => {
          const cid = ["type", "ux", "data", "css", "motion", "js", "qa", "a11y"][i % 8];
          schedule(i * 100, () => revealWithCursor(cid, el, "setting skill meter", 0.5, 0.5, i === 1));
        });
        schedule(380, () => {
          qa("#skills .progress-bar").forEach((bar) => {
            const val = bar.getAttribute("aria-valuenow");
            if (val) bar.style.width = `${val}%`;
          });
        });
      });
    });

    // ---------------------------------------------------------------
    // STEP 6 (7150ms): Journey, 6-Month Output Chart & Timelines
    // ---------------------------------------------------------------
    schedule(7150, () => {
      if (!isBuilding) return;
      setStepHud(6, STEPS, 64, "DATA/GIT/TYPE: charting 6-month log");
      scrollToSection(journeySec, 70);
      swarmAmbient(["data", "git", "type", "ui"]);

      schedule(320, () => {
        journeyEls.forEach((el, i) => {
          const cid = ["type", "data", "git", "ui", "qa"][i % 5];
          schedule(i * 150, () => revealWithCursor(cid, el, "plotting timeline", 0.48, 0.42, i === 1 || i === 2));
        });
      });
    });

    // ---------------------------------------------------------------
    // STEP 7 (8600ms): Selected Projects Showcase (All 4 Repos)
    // ---------------------------------------------------------------
    schedule(8600, () => {
      if (!isBuilding) return;
      setStepHud(7, STEPS, 75, "HTML/UI/JS/MOTN: mounting 4 projects");
      scrollToSection(portfolioSec, 70);
      swarmAmbient(["html", "ui", "js", "motion", "git"]);

      schedule(320, () => {
        portfolioEls.forEach((el, i) => {
          const cid = ["type", "ux", "js", "html", "git", "data"][i % 6];
          schedule(i * 190, () => revealWithCursor(cid, el, "placing project card", 0.4 + (i % 2) * 0.25, 0.45, i >= 2));
        });
      });
    });

    // ---------------------------------------------------------------
    // STEP 8 (10250ms): Principles & Learning Loop
    // ---------------------------------------------------------------
    schedule(10250, () => {
      if (!isBuilding) return;
      setStepHud(8, STEPS, 84, "UX/A11Y/QA: adding principles & loop");
      scrollToSection(highlightsSec, 70);
      swarmAmbient(["ux", "a11y", "qa", "motion"]);

      schedule(280, () => {
        highlightsEls.forEach((el, i) => {
          const cid = ["ux", "a11y", "qa", "motion"][i % 4];
          schedule(i * 115, () => revealWithCursor(cid, el, "checking highlight card", 0.5, 0.5, i === 2));
        });
      });
      schedule(720, () => {
        if (!isBuilding) return;
        scrollToSection(processSec, 80);
        processEls.forEach((el, i) => {
          const cid = ["grid", "html", "js", "css", "git"][i % 5];
          schedule(i * 110, () => revealWithCursor(cid, el, "placing workflow step", 0.5, 0.5, false));
        });
      });
    });

    // ---------------------------------------------------------------
    // STEP 9 (11750ms): CTA Banner & Contact Form
    // ---------------------------------------------------------------
    schedule(11750, () => {
      if (!isBuilding) return;
      setStepHud(9, STEPS, 92, "UI/CSS/JS: wiring CTA & contact form");
      scrollToSection(ctaSec, 80);
      swarmAmbient(["ui", "css", "js", "html"]);

      schedule(260, () => revealWithCursor("css", ctaEl, "painting CTA banner", 0.5, 0.5, true));
      schedule(700, () => {
        if (!isBuilding) return;
        scrollToSection(contactSec, 70);
        contactEls.forEach((el, i) => {
          const cid = ["type", "git", "js"][i % 3];
          schedule(i * 140, () => revealWithCursor(cid, el, "mounting contact form", 0.5, 0.45, i === 2));
        });
      });
    });

    // ---------------------------------------------------------------
    // STEP 10 (13150ms): Footer + 12-Cursor Finale Swarm & Fly-Off!
    // ---------------------------------------------------------------
    schedule(13150, () => {
      if (!isBuilding) return;
      setStepHud(10, STEPS, 98, "ALL 12: finalizing footer & QA pass!");
      scrollToSection(footerSec, 60);

      schedule(260, () => {
        footerCols.forEach((col, i) => {
          const cid = CREW[i % CREW.length].id;
          schedule(i * 100, () => revealWithCursor(cid, col, "finalizing footer", 0.5, 0.45, true));
        });
        // Remaining cursors do celebratory ripples around screen
        schedule(380, () => {
          if (!isBuilding) return;
          CREW.slice(4).forEach((m, idx) => {
            const x = window.innerWidth * (0.14 + (idx * 0.1));
            const y = window.innerHeight * (0.28 + (idx % 3) * 0.2);
            moveCursor(m.id, x, y, true, true);
            schedule(220, () => clickAt(m.id, x, y));
          });
        });
      });

      schedule(1350, () => {
        if (!isBuilding) return;
        finishBuild(false);
      });
    });
  };

  // Stop auto-scrolling if the visitor manually scrolls (respects user control)
  window.addEventListener(
    "wheel",
    () => {
      if (isBuilding) autoScrollAllowed = false;
    },
    { passive: true }
  );
  window.addEventListener(
    "touchmove",
    () => {
      if (isBuilding) autoScrollAllowed = false;
    },
    { passive: true }
  );

  if (skipBtn) {
    skipBtn.addEventListener("click", () => finishBuild(true));
  }

  replayBtn.addEventListener("click", () => startBuild(true));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isBuilding) {
      finishBuild(true);
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => startBuild(false));
  } else {
    startBuild(false);
  }
})();
