const GOOGLE_FORM_URL = "PASTE_YOUR_GOOGLE_FORM_LINK_HERE";

const PROJECTS = {
  ibms: {
    badge: ".NET & Full-Stack",
    title: "Inventory and Billing Management System (IBMS)",
    desc: "Billing, stock tracking, and role-based access control built with ASP.NET Core MVC, Entity Framework Core, Identity Framework Core, SQL Server, and Bootstrap 5.3.8.",
    flow: [
      "Identity Framework Core (RBAC)",
      "ASP.NET Core MVC Controllers",
      "Entity Framework Core + SQL Server",
      "Bootstrap 5.3.8 Billing UI"
    ],
    stack: ["ASP.NET Core MVC", "Entity Framework Core", "Identity Framework Core", "SQL Server", "Bootstrap 5.3.8"],
    github: "https://github.com/ahamkrishnasya"
  },
  pms: {
    badge: ".NET & Full-Stack",
    title: "Property Management System (PMS-Monorepo)",
    desc: "Cloud-native modular property and tenant platform built with .NET Aspire, ASP.NET Core Minimal APIs, Entity Framework Core, and PostgreSQL.",
    flow: [
      ".NET Aspire AppHost",
      "ASP.NET Core Minimal APIs",
      "Entity Framework Core",
      "PostgreSQL Store"
    ],
    stack: [".NET Aspire", "ASP.NET Core Minimal APIs", "Entity Framework Core", "PostgreSQL"],
    github: "https://github.com/ahamkrishnasya"
  },
  "job-pipeline": {
    badge: "Automation & Tools",
    title: "Automated Remote Job Intelligence Pipeline",
    desc: "Multi-board remote job scouting bot with SQLite deduplication, multi-stack & language filtering, GitHub Actions cron scheduling, and Telegram alerts.",
    flow: [
      "GitHub Actions Cron",
      "Python REST/RSS Scraper",
      "SQLite Deduplication & Scoring",
      "Telegram Bot API Alerts"
    ],
    stack: ["Python", "SQLite", "REST/RSS APIs", "GitHub Actions"],
    github: "https://github.com/ahamkrishnasya"
  },
  courier: {
    badge: ".NET & Full-Stack",
    title: "Courier Delivery Management Web Application",
    desc: "Parcel dispatch, tracking workflow, and delivery status portal built with ASP.NET MVC, C#, Entity Framework, and SQL Server.",
    flow: [
      "ASP.NET MVC Portal",
      "Dispatch & Tracking Workflow",
      "Entity Framework",
      "SQL Server"
    ],
    stack: ["ASP.NET MVC", "C#", "Entity Framework", "SQL Server"],
    github: "https://github.com/ahamkrishnasya"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Live IST Clock
  const istClock = document.getElementById("ist-clock");
  const tickClock = () => {
    if (!istClock) return;
    istClock.textContent = `${new Date().toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    })} IST`;
  };
  tickClock();
  setInterval(tickClock, 1000);

  // 3-Theme Switcher
  const themes = [
    { id: "nocturne-gold", label: "Nocturne Gold" },
    { id: "midnight-cyber", label: "Midnight Cyber" },
    { id: "cartographic-light", label: "Cartographic Light" }
  ];
  let themeIdx = 0;
  const themeBtn = document.getElementById("theme-btn");
  const themeLabel = document.getElementById("theme-label");
  if (themeBtn && themeLabel) {
    themeBtn.addEventListener("click", () => {
      themeIdx = (themeIdx + 1) % themes.length;
      document.documentElement.setAttribute("data-theme", themes[themeIdx].id);
      themeLabel.textContent = themes[themeIdx].label;
    });
  }

  // Mobile Nav
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    primaryNav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Particle Burst + Copy Email
  const spawnBurst = (el) => {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ["#e2c07d", "#2dd4bf", "#f59e0b", "#38bdf8"];

    for (let i = 0; i < 14; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      const angle = (Math.PI * 2 * i) / 14;
      const dist = 34 + Math.random() * 38;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      p.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 700);
    }
  };

  const wireCopy = (btn) => {
    if (!btn) return;
    const orig = btn.textContent;
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "krishnagupta.kph.2001@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = "Copied! Ready to paste 🚀";
        spawnBurst(btn);
        setTimeout(() => (btn.textContent = orig), 2200);
      } catch {
        btn.textContent = email;
      }
    });
  };
  wireCopy(document.getElementById("copy-email-btn"));
  wireCopy(document.getElementById("copy-email-btn-contact"));

  // Interactive Hero Command Console
  const consoleOutput = document.getElementById("console-output");
  const consoleForm = document.getElementById("console-form");
  const consoleInput = document.getElementById("console-input");

  const COMMANDS = {
    whoami: {
      text: "Krishna Gupta — Full-Stack Software Engineer (.NET Core, Angular, SQL Server). 2+ yrs building & supporting enterprise systems.",
      target: "#experience"
    },
    show_impact: {
      text: "Maintaining 45+ live Careington DPO healthcare apps, plus ERP/CRM & QR tracking systems at Webcity Technologies.",
      target: "#experience"
    },
    stack_flexibility: {
      text: "Primary: C#, .NET Core, Angular, SQL Server. Also shipping with Python, PostgreSQL, .NET Aspire, Java/Spring.",
      target: "#skills"
    },
    timezone_check: {
      text: "Based in IST (UTC+5:30) with flexible async & live overlap for EU and US remote teams.",
      target: "#top"
    },
    sudo_hire_krishna: {
      text: "🚀 Access Granted! Scrolling to mission control — let's build something resilient together.",
      target: "#contact"
    },
    help: {
      text: "Commands: whoami, show_impact, stack_flexibility, timezone_check, sudo_hire_krishna",
      target: null
    }
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase().replace(/^>\s*/, "");
    if (!cmd || !consoleOutput) return;
    const entry = COMMANDS[cmd];
    const reply = entry ? entry.text : `Command '${cmd}' not found. Try 'help'.`;
    consoleOutput.innerHTML += `<p class="cmd-line"><span class="cmd-prefix">&gt;</span> ${cmd}</p><p class="cmd-line">${reply}</p>`;
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
    if (entry && entry.target) {
      const el = document.querySelector(entry.target);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  document.querySelectorAll(".prompt-pill").forEach((pill) => {
    pill.addEventListener("click", () => runCommand(pill.dataset.cmd || ""));
  });

  if (consoleForm && consoleInput) {
    consoleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(consoleInput.value);
      consoleInput.value = "";
    });
  }

  // Brand Logo 5-Click Easter Egg
  let logoClicks = 0;
  const brandBtn = document.getElementById("brand-logo-btn");
  const easterBadge = document.getElementById("easter-badge");
  if (brandBtn && easterBadge) {
    brandBtn.addEventListener("click", () => {
      logoClicks += 1;
      if (logoClicks === 5) {
        logoClicks = 0;
        easterBadge.hidden = false;
        spawnBurst(brandBtn);
      }
    });
  }

  // Live Cursor Coordinates in Footer
  const cursorCoords = document.getElementById("cursor-coords");
  if (cursorCoords) {
    document.addEventListener("mousemove", (e) => {
      const lat = (90 - (e.clientY / window.innerHeight) * 180).toFixed(2);
      const lon = ((e.clientX / window.innerWidth) * 360 - 180).toFixed(2);
      cursorCoords.textContent = `LAT ${lat}° | LON ${lon}°`;
    });
  }

  // Experience Card Expand
  document.querySelectorAll(".inspect-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const details = btn.nextElementSibling;
      if (!details) return;
      const open = details.hidden;
      details.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "[ - Hide System Details ]" : "[ + Click to Inspect System ]";
    });
  });

  // Project Category Filters
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      projectCards.forEach((card) => {
        card.hidden = !(filter === "all" || card.dataset.category === filter);
      });
    });
  });

  // Interactive Skill Matrix
  const skillPills = document.querySelectorAll(".skill-pill");
  const statusBar = document.getElementById("skill-status-bar");
  const taggedCards = document.querySelectorAll("[data-skills]");

  skillPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const skill = pill.dataset.skill || "";
      const wasActive = pill.classList.contains("active");

      skillPills.forEach((p) => p.classList.remove("active"));
      taggedCards.forEach((c) => c.classList.remove("is-highlighted"));

      if (wasActive) {
        if (statusBar) statusBar.textContent = "Select a skill below to see live project & role context.";
        return;
      }

      pill.classList.add("active");
      let count = 0;
      taggedCards.forEach((card) => {
        const list = (card.dataset.skills || "").split(",");
        if (list.includes(skill)) {
          card.classList.add("is-highlighted");
          count += 1;
        }
      });

      if (statusBar) {
        statusBar.textContent = `${skill} → Deployed across ${count} role(s) / project(s) above.`;
      }
    });
  });

  // System Inspector Drawer
  const drawer = document.getElementById("system-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const drawerBadge = document.getElementById("drawer-badge");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerDesc = document.getElementById("drawer-desc");
  const drawerFlow = document.getElementById("drawer-flow");
  const drawerStack = document.getElementById("drawer-stack");
  const drawerGithub = document.getElementById("drawer-github");
  let lastFocus = null;

  const openDrawer = (key) => {
    const p = PROJECTS[key];
    if (!p || !drawer || !backdrop) return;
    lastFocus = document.activeElement;

    drawerBadge.textContent = p.badge;
    drawerTitle.textContent = p.title;
    drawerDesc.textContent = p.desc;
    drawerGithub.href = p.github;

    drawerFlow.innerHTML = p.flow
      .map((node, i) =>
        i < p.flow.length - 1
          ? `<div class="flow-node">${node}</div><div class="flow-arrow">&darr;</div>`
          : `<div class="flow-node">${node}</div>`
      )
      .join("");

    drawerStack.innerHTML = p.stack.map((s) => `<span class="skill-pill">${s}</span>`).join("");

    drawer.hidden = false;
    backdrop.hidden = false;
    drawerClose.focus();
  };

  const closeDrawer = () => {
    if (!drawer || !backdrop || drawer.hidden) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  };

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openDrawer(card.dataset.project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDrawer(card.dataset.project);
      }
    });
  });

  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  // Free Google Form Integration
  const launchFormBtn = document.getElementById("launch-form-btn");
  const toggleFormBtn = document.getElementById("toggle-form-btn");
  const inlineModal = document.getElementById("inline-form-modal");
  const formIframe = document.getElementById("google-form-iframe");
  const formNotice = document.getElementById("form-notice");

  const isConfigured =
    typeof GOOGLE_FORM_URL === "string" &&
    GOOGLE_FORM_URL.trim() !== "" &&
    GOOGLE_FORM_URL !== "PASTE_YOUR_GOOGLE_FORM_LINK_HERE";

  if (launchFormBtn) {
    if (isConfigured) {
      launchFormBtn.href = GOOGLE_FORM_URL;
    } else {
      launchFormBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (formNotice) {
          formNotice.textContent = "Set GOOGLE_FORM_URL in script.js to launch your Google Form.";
        }
      });
    }
  }

  if (toggleFormBtn && inlineModal && formIframe) {
    toggleFormBtn.addEventListener("click", () => {
      if (!isConfigured) {
        if (formNotice) {
          formNotice.textContent = "Set GOOGLE_FORM_URL in script.js to preview your Google Form.";
        }
        return;
      }
      const willShow = inlineModal.hidden;
      if (willShow && !formIframe.src) {
        const sep = GOOGLE_FORM_URL.includes("?") ? "&" : "?";
        formIframe.src = GOOGLE_FORM_URL.includes("embedded=true")
          ? GOOGLE_FORM_URL
          : `${GOOGLE_FORM_URL}${sep}embedded=true`;
      }
      inlineModal.hidden = !willShow;
      toggleFormBtn.setAttribute("aria-expanded", String(willShow));
      if (formNotice) formNotice.textContent = "";
    });
  }
});
