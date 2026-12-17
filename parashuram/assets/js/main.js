// =========================================================
// Parashuram Vaddekunta — Master Reference Interactive Engine
// Pure Offline ES6+ | Zero External Dependencies
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  const htmlEl = document.documentElement;

  // 1. Numeric Counter Preloader (00% -> 100%) + Split-Screen Curtain
  const preloader = document.getElementById("preloader");
  const counterEl = document.getElementById("preloaderCounter");
  if (preloader) {
    if (prefersReducedMotion) {
      preloader.classList.add("done");
    } else {
      let pct = 0;
      const step = () => {
        pct = Math.min(100, pct + Math.floor(Math.random() * 14) + 8);
        if (counterEl) counterEl.textContent = `${String(pct).padStart(2, "0")}%`;
        if (pct < 100) {
          window.setTimeout(step, 38);
        } else {
          window.setTimeout(() => preloader.classList.add("done"), 140);
        }
      };
      step();
    }
  }

  // 2. Dynamic Footer Year & Live IST Clock (Hyderabad)
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const istClock = document.getElementById("istClock");
  const updateIST = () => {
    if (!istClock) return;
    try {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date());
      istClock.textContent = `${formatted} IST`;
    } catch {
      istClock.textContent = "IST (UTC+5:30)";
    }
  };
  updateIST();
  window.setInterval(updateIST, 30000);

  // 3. Toast Stack Notification Helper (Animation #88)
  const toastStack = document.getElementById("toastStack");
  const showToast = (message) => {
    if (!toastStack) return;
    const item = document.createElement("div");
    item.className = "toast-item";
    item.textContent = message;
    toastStack.appendChild(item);
    window.setTimeout(() => {
      item.style.opacity = "0";
      item.style.transform = "translateY(-8px)";
      item.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      window.setTimeout(() => item.remove(), 260);
    }, 2400);
  };

  // 4. Dark / Light Theme Toggle (persisted)
  const themeToggle = document.getElementById("themeToggle");
  try {
    const savedTheme = localStorage.getItem("pv-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      htmlEl.setAttribute("data-theme", savedTheme);
    }
  } catch {
    // Ignore storage restrictions
  }

  const toggleTheme = () => {
    const current = htmlEl.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    try {
      localStorage.setItem("pv-theme", next);
    } catch {
      // Ignore storage restrictions
    }
    showToast(`Switched to ${next === "dark" ? "Dark" : "Light"} theme`);
  };
  themeToggle?.addEventListener("click", toggleTheme);

  // 5. Mobile Navigation Toggle + Sliding Pill Nav Backdrop (Animation #70)
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navPillBg = document.getElementById("navPillBg");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.addEventListener("click", (e) => {
      const link = e.target.closest(".nav-link");
      if (link) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    if (navPillBg && hasFinePointer) {
      navLinks.addEventListener("mouseover", (e) => {
        const link = e.target.closest(".nav-link");
        if (!link) return;
        navPillBg.style.left = `${link.offsetLeft}px`;
        navPillBg.style.width = `${link.offsetWidth}px`;
        navPillBg.style.opacity = "1";
      });
      navLinks.addEventListener("mouseleave", () => {
        navPillBg.style.opacity = "0";
      });
    }
  }

  // 6. Clipboard Helper
  const copyText = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      const temp = document.createElement("textarea");
      temp.value = value;
      temp.setAttribute("readonly", "");
      temp.style.position = "absolute";
      temp.style.left = "-9999px";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      return true;
    }
  };

  // 7. Native <dialog> Command Palette (Ctrl+K / Cmd+K)
  const cmdDialog = document.getElementById("cmdDialog");
  const cmdInput = document.getElementById("cmdInput");
  const cmdOpenBtn = document.getElementById("cmdOpenBtn");
  const bentoCmdBtn = document.getElementById("bentoCmdBtn");
  const cmdCloseBtn = document.getElementById("cmdCloseBtn");
  const cmdItems = document.querySelectorAll(".cmd-item");

  const filterCmd = (query) => {
    const q = query.trim().toLowerCase();
    cmdItems.forEach((item) => {
      const text = (item.textContent || "").toLowerCase();
      item.classList.toggle("hidden-cmd", q.length > 0 && !text.includes(q));
    });
  };

  const openCmd = () => {
    if (!cmdDialog) return;
    if (typeof cmdDialog.showModal === "function") {
      if (!cmdDialog.open) cmdDialog.showModal();
    } else {
      cmdDialog.setAttribute("open", "");
    }
    if (cmdInput) {
      cmdInput.value = "";
      filterCmd("");
      window.setTimeout(() => cmdInput.focus(), 50);
    }
  };

  const closeCmd = () => {
    if (!cmdDialog) return;
    if (typeof cmdDialog.close === "function" && cmdDialog.open) {
      cmdDialog.close();
    } else {
      cmdDialog.removeAttribute("open");
    }
  };

  cmdOpenBtn?.addEventListener("click", openCmd);
  bentoCmdBtn?.addEventListener("click", openCmd);
  cmdCloseBtn?.addEventListener("click", closeCmd);
  cmdInput?.addEventListener("input", () => filterCmd(cmdInput.value));

  cmdDialog?.addEventListener("click", (e) => {
    if (e.target === cmdDialog) closeCmd();
  });

  document.addEventListener("keydown", (e) => {
    const tag = e.target?.tagName?.toLowerCase();
    const isTyping = tag === "input" || tag === "textarea";
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdDialog?.open) closeCmd();
      else openCmd();
    } else if (!isTyping && e.key === "/" && !cmdDialog?.open) {
      e.preventDefault();
      openCmd();
    }
  });

  document.getElementById("cmdList")?.addEventListener("click", async (e) => {
    const item = e.target.closest(".cmd-item");
    if (!item) return;
    const action = item.getAttribute("data-cmd") || "";
    const splitIdx = action.indexOf(":");
    if (splitIdx === -1) return;
    const type = action.slice(0, splitIdx);
    const val = action.slice(splitIdx + 1);

    closeCmd();
    if (type === "scroll") {
      document.querySelector(val)?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    } else if (type === "url") {
      window.open(val, "_blank", "noopener,noreferrer");
    } else if (type === "copy") {
      await copyText(val);
      showToast("Copied to clipboard: " + val);
    } else if (type === "theme") {
      toggleTheme();
    }
  });

  // 8. Material Ripple Wave on Click (Animation #77)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".ripple-btn");
    if (!btn || prefersReducedMotion) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const circle = document.createElement("span");
    circle.className = "ripple-circle";
    circle.style.width = `${size}px`;
    circle.style.height = `${size}px`;
    circle.style.left = `${e.clientX - rect.left - size / 2}px`;
    circle.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(circle);
    window.setTimeout(() => circle.remove(), 560);
  });

  // 9. Interactive System Architecture Explorer
  const archData = {
    frontend: {
      kicker: "✦ LAYER 01 · CLIENT INTERFACE",
      title: "Frontend & Responsive Web UI",
      desc: "Building clean, accessible, component-driven web interfaces with semantic markup, modern CSS layout systems, and reactive JavaScript state management.",
      chips: ["React", "JavaScript (ES6+)", "HTML5", "CSS3"]
    },
    backend: {
      kicker: "◈ LAYER 02 · APPLICATION SERVER",
      title: "Backend Services & REST APIs",
      desc: "Designing structured, maintainable RESTful backends with FastAPI, Node.js, and Express.js, prioritizing clean routing, validation, and reliability.",
      chips: ["Python", "FastAPI", "Node.js", "Express.js", "Java", "C", "REST APIs"]
    },
    ai: {
      kicker: "❖ LAYER 03 · INTELLIGENCE LAYER",
      title: "Applied Machine Learning & Generative AI",
      desc: "Developing machine learning pipelines, generative AI integrations, and autonomous agentic workflows informed by IBM, Skill India, NxtWave CCBP 4.0, and MCP labs.",
      chips: ["Machine Learning", "Generative AI", "Agentic AI", "Model Context Protocol (MCP)"]
    },
    data: {
      kicker: "⟡ LAYER 04 · STORAGE & TOOLING",
      title: "Relational Databases & Developer Workflow",
      desc: "Managing relational schemas with HackerRank-certified Advanced SQL, MySQL, and SQLite alongside Git, GitHub, Docker, and VS Code.",
      chips: ["SQL (Advanced)", "MySQL", "SQLite", "Git & GitHub", "Docker", "VS Code"]
    }
  };

  const archTabs = document.querySelectorAll(".arch-tab");
  const archNodes = document.querySelectorAll(".arch-node");
  const archKicker = document.getElementById("archKicker");
  const archTitle = document.getElementById("archTitle");
  const archDesc = document.getElementById("archDesc");
  const archChips = document.getElementById("archChips");

  const selectLayer = (layerKey) => {
    const info = archData[layerKey];
    if (!info) return;

    archTabs.forEach((tab) => {
      const isMatch = tab.getAttribute("data-layer") === layerKey;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });
    archNodes.forEach((node) => {
      node.classList.toggle("active", node.getAttribute("data-node") === layerKey);
    });

    if (archKicker) archKicker.textContent = info.kicker;
    if (archTitle) archTitle.textContent = info.title;
    if (archDesc) archDesc.textContent = info.desc;
    if (archChips) {
      const frag = document.createDocumentFragment();
      info.chips.forEach((label) => {
        const span = document.createElement("span");
        span.className = "chip";
        span.textContent = "✦ " + label;
        frag.appendChild(span);
      });
      archChips.replaceChildren(frag);
    }
  };

  archTabs.forEach((tab) => tab.addEventListener("click", () => selectLayer(tab.getAttribute("data-layer") || "")));
  archNodes.forEach((node) => node.addEventListener("click", () => selectLayer(node.getAttribute("data-node") || "")));

  // 10. Interactive Developer Terminal (XSS-safe textContent)
  const termOutput = document.getElementById("termOutput");
  const termForm = document.getElementById("termForm");
  const termInput = document.getElementById("termInput");

  const termResponses = {
    help: [
      "Available commands:",
      "  whoami          — Profile summary & location",
      "  education       — Complete education timeline (2015 - 2029)",
      "  skills          — Verified technical stack",
      "  certifications  — Verified certifications & workshops",
      "  hackathons      — Competitive hackathons",
      "  links           — Official LinkedIn, GitHub, X & contact",
      "  clear           — Clear terminal screen"
    ],
    whoami: [
      "Name:      Parashuram Vaddekunta",
      "Role:      Software & AI/ML Engineer (B.Tech CSE)",
      "College:   Keshav Memorial Institute of Technology (KMIT)",
      "Academy:   NxtWave CCBP 4.0 Academy (Full Stack, AI & ML)",
      "Location:  Hyderabad, Telangana, India"
    ],
    education: [
      "✦ Keshav Memorial Institute of Technology — Computer Science and Engineering (Aug 2025 - Aug 2029)",
      "◈ NxtWave — CCBP 4.0 Academy, Full Stack Development, AI and ML (Jun 2025 - Jun 2029)",
      "❖ Narayana Junior College - Bhagyalatha — Intermediate, Grade: XI-XII (Jun 2023 - Apr 2025)",
      "⟡ Board of Secondary Education, Telangana (BSET) — SSC, Grade: 9.5 (Jun 2018 - Mar 2023)",
      "⬡ Krishnaveni Talent UPS School, Thripuraram — Primary Education, Class 5 (Jun 2017 - Mar 2018)",
      "⌘ Nirmala HS, Haliya — Primary Education, Class 3 to 4 (Jun 2015 - Mar 2017)"
    ],
    skills: [
      "Languages:  Python, JavaScript (ES6+), Java, C, SQL, HTML5, CSS3",
      "Frameworks: React, FastAPI, Node.js, Express.js",
      "AI / ML:    Machine Learning, Generative AI, Agentic AI, MCP",
      "Databases:  MySQL, SQLite",
      "Tooling:    Git, GitHub, Docker, VS Code"
    ],
    certifications: [
      "✦ SQL (Advanced) — HackerRank",
      "◈ AI - Machine Learning Engineer — Skill India",
      "❖ Generative AI — IBM",
      "⟡ Generative & Agentic AI Workshop — Mindlyft AI, Kalam Center & Homi Labs",
      "⌘ Cyber Security & Ethical Hacking Workshop — Hyderabad"
    ],
    hackathons: [
      "✦ HackNowa Global Hackathon 2026",
      "◈ Agentic AI Hackathon",
      "❖ CodeNoir 2026 & HACKDAY 1.0",
      "⟡ NxtWave Hackathons & Coding Contests"
    ],
    links: [
      "LinkedIn: https://www.linkedin.com/in/parashuram-vaddekunta-88b774371",
      "GitHub:   https://github.com/parshuthebad",
      "X:        https://x.com/parshuthebad",
      "Email:    parashuramvaddekunta@gmail.com",
      "Phone:    +91 93468 75514"
    ]
  };

  const appendTermLine = (text, clsName) => {
    if (!termOutput) return;
    const div = document.createElement("div");
    div.className = "term-line";
    const span = document.createElement("span");
    if (clsName) span.className = clsName;
    span.textContent = text;
    div.appendChild(span);
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  };

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      if (termOutput) termOutput.replaceChildren();
      appendTermLine("Terminal cleared. Type 'help' to list commands.", "term-muted");
      return;
    }
    appendTermLine(`parashuram@kmit:~$ ${cmd}`, "term-cmd");
    const lines = termResponses[cmd];
    if (lines) {
      lines.forEach((line) => appendTermLine(line, "term-success"));
    } else {
      appendTermLine(`Command not found: '${cmd}'. Type 'help' for available commands.`, "term-muted");
    }
  };

  termForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!termInput) return;
    runCommand(termInput.value);
    termInput.value = "";
  });

  document.querySelector(".terminal-quickbar")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-run]");
    if (btn) runCommand(btn.getAttribute("data-run") || "");
  });

  // 11. Scramble / Decode Text Micro-Interaction (Animation #65)
  if (!prefersReducedMotion) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦◈❖";
    document.querySelectorAll("[data-scramble]").forEach((el) => {
      const original = el.textContent || "";
      let running = false;
      el.addEventListener("mouseenter", () => {
        if (running) return;
        running = true;
        let iteration = 0;
        const interval = window.setInterval(() => {
          el.textContent = original
            .split("")
            .map((ch, idx) => {
              if (" ·–-✦◈❖⟡⌘⬡✧".includes(ch)) return ch;
              if (idx < iteration) return original[idx];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("");
          iteration += 0.7;
          if (iteration >= original.length) {
            window.clearInterval(interval);
            el.textContent = original;
            running = false;
          }
        }, 22);
      });
    });
  }

  // 12. Scroll Progress, Timeline Rail Fill, Circular Ring & Active Link
  const progressBar = document.getElementById("scrollProgress");
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  const ringBar = document.getElementById("ringBar");
  const timelineEl = document.getElementById("eduTimeline");
  const timelineFill = document.getElementById("timelineFill");
  const ringCircumference = 119.38;
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-link");

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (ringBar) ringBar.style.strokeDashoffset = String((ringCircumference * (1 - ratio)).toFixed(2));
    navbar?.classList.toggle("scrolled", scrollTop > 24);
    backToTop?.classList.toggle("visible", scrollTop > 420);

    if (timelineEl && timelineFill) {
      const rect = timelineEl.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / rect.height));
      timelineFill.style.height = `${(progress * 100).toFixed(1)}%`;
    }

    const marker = scrollTop + 145;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (id && marker >= top && marker < top + height) {
        navAnchors.forEach((anchor) => {
          anchor.classList.toggle("active", anchor.getAttribute("href") === `#${id}`);
        });
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  // 13. Precision Spring Cursor (Animation #66)
  const cursorRing = document.getElementById("cursorRing");
  const cursorDot = document.getElementById("cursorDot");
  if (cursorRing && cursorDot && hasFinePointer && !prefersReducedMotion) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let cursorVisible = false;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      if (!cursorVisible) {
        cursorVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        cursorRing.style.opacity = "1";
        cursorDot.style.opacity = "1";
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      cursorVisible = false;
      cursorRing.style.opacity = "0";
      cursorDot.style.opacity = "0";
    });

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      window.requestAnimationFrame(animateRing);
    };
    animateRing();

    document.querySelectorAll("a, button, input, textarea, .arch-node").forEach((el) => {
      el.addEventListener("mouseenter", () => cursorRing.classList.add("hovering"));
      el.addEventListener("mouseleave", () => cursorRing.classList.remove("hovering"));
    });
  }

  // 14. Spotlight Glow, 3D Tilt with Glare & Magnetic Buttons (Animations #51, #52, #53)
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  if (!prefersReducedMotion && hasFinePointer) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        card.style.transform = `perspective(900px) rotateX(${(-(py - 0.5) * 5.5).toFixed(2)}deg) rotateY(${((px - 0.5) * 5.5).toFixed(2)}deg) translateY(-4px)`;
        card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.15;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.15;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
  }

  // 15. Local Canvas Constellation
  const canvas = document.getElementById("ambientCanvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);
      const mouse = { x: -9999, y: -9999 };
      const count = Math.min(58, Math.floor((width * height) / 26000));
      const particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: Math.random() * 1.5 + 0.8
      }));

      window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      });
      window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
      document.addEventListener("mouseleave", () => { mouse.x = -9999; mouse.y = -9999; });

      const renderParticles = () => {
        ctx.clearRect(0, 0, width, height);
        const isLight = htmlEl.getAttribute("data-theme") === "light";
        const dotColor = isLight ? "rgba(79, 70, 229, 0.3)" : "rgba(129, 140, 248, 0.42)";
        const lineBase = isLight ? "79, 70, 229" : "34, 211, 238";

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = dotColor;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j += 1) {
            const p2 = particles[j];
            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (dist < 132) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 132) * 0.15})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }

          const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (md < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - md / 150) * 0.28})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
        window.requestAnimationFrame(renderParticles);
      };
      renderParticles();
    }
  }

  // 16. Local Canvas Confetti Success Burst (Animation #92)
  const triggerConfetti = () => {
    const cCanvas = document.getElementById("confettiCanvas");
    if (!cCanvas || prefersReducedMotion) return;
    const ctx = cCanvas.getContext("2d");
    if (!ctx) return;
    cCanvas.width = window.innerWidth;
    cCanvas.height = window.innerHeight;
    const colors = ["#6366f1", "#22d3ee", "#c084fc", "#34d399", "#f59e0b"];
    const pieces = Array.from({ length: 48 }, () => ({
      x: cCanvas.width * 0.5,
      y: cCanvas.height * 0.55,
      vx: (Math.random() - 0.5) * 12,
      vy: Math.random() * -11 - 4,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    }));

    const loop = () => {
      ctx.clearRect(0, 0, cCanvas.width, cCanvas.height);
      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.alpha -= 0.018;
        if (p.alpha > 0) {
          alive = true;
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size * 0.6);
        }
      });
      ctx.globalAlpha = 1;
      if (alive) window.requestAnimationFrame(loop);
      else ctx.clearRect(0, 0, cCanvas.width, cCanvas.height);
    };
    loop();
  };

  // 17. Copy Buttons with Visual Feedback (Animation #79)
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      await copyText(value);
      const labelEl = btn.querySelector("span");
      const originalText = labelEl ? labelEl.textContent : "Copy";
      btn.classList.add("copied");
      if (labelEl) labelEl.textContent = "Copied";
      showToast("Copied to clipboard: " + value);
      window.setTimeout(() => {
        btn.classList.remove("copied");
        if (labelEl) labelEl.textContent = originalText;
      }, 1800);
    });
  });

  // 18. Contact Form with Native Validation, Error Shake (#83) & Confetti (#92)
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.classList.remove("shake");
      void contactForm.offsetWidth;
      contactForm.classList.add("shake");
      showToast("Please complete all required fields properly.");
      return;
    }

    const name = document.getElementById("senderName")?.value.trim() || "";
    const email = document.getElementById("senderEmail")?.value.trim() || "";
    const message = document.getElementById("senderMessage")?.value.trim() || "";

    triggerConfetti();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Parashuram,

${message}

Best regards,
${name}
(${email})`);
    window.location.href = `mailto:parashuramvaddekunta@gmail.com?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
    contactForm.reset();
  });

  // 19. Directional Scroll Reveal Observer (Animations #26, #27, #28)
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }
});
