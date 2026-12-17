(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // ========================================================================
  // STATE
  // ========================================================================
  const state = {
    lang: localStorage.getItem("portfolio_lang") || "id",
    theme:
      localStorage.getItem("portfolio_theme") ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark"),
    expTab: "work",
    skillFilter: "all",
    projectFilter: "all",
    projectQuery: "",
    cmdSelectedIndex: 0,
    typingTimer: null,
  };

  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  function t() {
    return DATA.locales[state.lang] || DATA.locales.id;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ========================================================================
  // SVG ICONS
  // ========================================================================
  function getSocialIcon(name) {
    const icons = {
      github:
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
      linkedin:
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
      instagram:
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
      globe:
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    };
    return icons[name] || icons.globe;
  }

  // ========================================================================
  // TOAST & CLIPBOARD
  // ========================================================================
  function showToast(message) {
    const container = $("#toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(`${t().ui.actions.copied} (${text})`);
  }

  // ========================================================================
  // THEME & LANGUAGE
  // ========================================================================
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
  }

  function toggleTheme() {
    applyTheme(state.theme === "dark" ? "light" : "dark");
    showToast(
      state.lang === "id"
        ? `Tema diubah ke ${state.theme === "dark" ? "Gelap" : "Terang"}`
        : `Switched to ${state.theme} mode`
    );
  }

  function toggleLanguage() {
    state.lang = state.lang === "id" ? "en" : "id";
    localStorage.setItem("portfolio_lang", state.lang);
    renderAll();
    showToast(state.lang === "id" ? "Bahasa: Indonesia" : "Language: English");
  }

  // ========================================================================
  // TYPING EFFECT
  // ========================================================================
  function startTypingEffect(roles) {
    if (state.typingTimer) clearTimeout(state.typingTimer);
    const el = $("#typedRole");
    if (!el || !roles.length) return;

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          state.typingTimer = setTimeout(tick, 1800);
          return;
        }
        state.typingTimer = setTimeout(tick, 65);
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          state.typingTimer = setTimeout(tick, 320);
          return;
        }
        state.typingTimer = setTimeout(tick, 38);
      }
    }

    el.textContent = "";
    tick();
  }

  // ========================================================================
  // RENDERERS
  // ========================================================================
  function renderStaticUI() {
    const loc = t();
    const { ui, profile } = loc;

    document.documentElement.lang = state.lang;
    document.title = `Portofolio | ${profile.shortName}`;
    $("#brandText").textContent = DATA.meta.brandName;
    $("#langLabel").textContent = state.lang.toUpperCase();

    // Navbar links (desktop + mobile)
    $$("[data-nav]").forEach((link) => {
      const key = link.getAttribute("data-nav");
      if (ui.nav[key]) link.textContent = ui.nav[key];
    });

    // Hero
    $("#heroAvailability").textContent = profile.availability;
    $("#heroGreeting").textContent = ui.hero.greeting;
    $("#heroName").textContent = profile.shortName;
    $("#heroSummary").textContent = profile.heroSummary;
    $("#ctaProjectsBtn span").textContent = ui.hero.ctaProjects;
    $("#ctaCvText").textContent = ui.hero.ctaCV;
    $("#ctaContactBtn").textContent = ui.hero.ctaContact;
    $("#terminalTitle").textContent = ui.hero.terminalTitle;
    $("#terminalInput").placeholder = ui.hero.terminalHint;

    // Social pills
    const socialsHtml = DATA.contact.socials
      .map(
        (s) => `
        <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-pill">
          ${getSocialIcon(s.icon)}
          <span>${escapeHtml(s.name)}</span>
        </a>`
      )
      .join("");
    $("#heroSocials").innerHTML = socialsHtml;

    // Section headers
    $("#aboutTag").textContent = ui.sections.aboutTag;
    $("#aboutTitle").textContent = ui.sections.aboutTitle;
    $("#aboutDesc").textContent = ui.sections.aboutDesc;

    $("#eduTag").textContent = ui.sections.eduTag;
    $("#eduTitle").textContent = ui.sections.eduTitle;
    $("#eduDesc").textContent = ui.sections.eduDesc;

    $("#expTag").textContent = ui.sections.expTag;
    $("#expTitle").textContent = ui.sections.expTitle;
    $("#expDesc").textContent = ui.sections.expDesc;
    $("#tabWorkBtn").textContent = ui.sections.tabWork;
    $("#tabOrgBtn").textContent = ui.sections.tabOrg;

    $("#skillsTag").textContent = ui.sections.skillsTag;
    $("#skillsTitle").textContent = ui.sections.skillsTitle;
    $("#skillsDesc").textContent = ui.sections.skillsDesc;
    $("#softSkillsTitle").textContent = ui.sections.softSkillsTitle;

    $("#projectsTag").textContent = ui.sections.projectsTag;
    $("#projectsTitle").textContent = ui.sections.projectsTitle;
    $("#projectsDesc").textContent = ui.sections.projectsDesc;
    $("#projectSearchInput").placeholder = ui.sections.searchPlaceholder;

    $("#certTag").textContent = ui.sections.certTag;
    $("#certTitle").textContent = ui.sections.certTitle;
    $("#certDesc").textContent = ui.sections.certDesc;

    $("#contactTag").textContent = ui.sections.contactTag;
    $("#contactTitle").textContent = ui.sections.contactTitle;
    $("#contactDesc").textContent = ui.sections.contactDesc;

    // Buttons & Form labels
    $("#copyEmailText").textContent = ui.actions.copyEmail;
    $("#copyPhoneText").textContent = ui.actions.copyPhone;
    $("#printCvText").textContent = ui.actions.printCV;
    $("#cvModalHeading").textContent = ui.hero.ctaCV;

    $("#labelName").textContent = ui.form.nameLabel;
    $("#inputName").placeholder = ui.form.namePlaceholder;
    $("#labelEmail").textContent = ui.form.emailLabel;
    $("#inputEmail").placeholder = ui.form.emailPlaceholder;
    $("#labelSubject").textContent = ui.form.subjectLabel;
    $("#inputSubject").placeholder = ui.form.subjectPlaceholder;
    $("#labelMessage").textContent = ui.form.messageLabel;
    $("#inputMessage").placeholder = ui.form.messagePlaceholder;
    $("#submitContactText").textContent = ui.actions.send;

    // Footer
    $("#footerYear").textContent = new Date().getFullYear();
    $("#footerName").textContent = profile.shortName;
    $("#footerText").textContent = ui.footer;
    $("#footerSocials").innerHTML = DATA.contact.socials
      .map(
        (s) =>
          `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.name)}</a>`
      )
      .join("");
  }

  function renderStats() {
    const stats = t().stats;
    $("#statsGrid").innerHTML = stats
      .map(
        (st, idx) => `
      <div class="card stat-card">
        <div class="stat-value" data-target="${st.value}" data-suffix="${escapeHtml(st.suffix)}" data-stat-idx="${idx}">0${escapeHtml(st.suffix)}</div>
        <div class="stat-label">${escapeHtml(st.label)}</div>
      </div>`
      )
      .join("");
    animateStatCounters();
  }

  function animateStatCounters() {
    const els = $$(".stat-value");
    els.forEach((el) => {
      const target = Number(el.getAttribute("data-target")) || 0;
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 900;
      const start = performance.now();

      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
    });
  }

  function renderAboutAndBiodata() {
    const { profile, ui } = t();
    const avatarFrame = $("#avatarFrame");
    if (DATA.meta.avatarUrl) {
      avatarFrame.innerHTML = `<img src="${escapeHtml(DATA.meta.avatarUrl)}" alt="${escapeHtml(profile.shortName)}" />`;
    } else {
      avatarFrame.textContent = DATA.meta.initials || "ID";
    }

    $("#aboutFullName").textContent = profile.fullName;
    $("#aboutLocation").textContent = DATA.contact.location;
    $("#aboutParagraphs").innerHTML = profile.aboutParagraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    const labels = ui.biodataLabels;
    const bio = profile.biodata;
    const rows = [
      { label: labels.fullName, value: bio.fullName },
      { label: labels.birthPlaceDate, value: bio.birthPlaceDate },
      { label: labels.domicile, value: bio.domicile },
      { label: labels.status, value: bio.status },
      { label: labels.email, value: DATA.contact.email },
      { label: labels.phone, value: DATA.contact.phone },
      { label: labels.languages, value: bio.languages, wide: true },
      { label: labels.interests, value: bio.interests, wide: true },
    ];

    $("#biodataGrid").innerHTML = rows
      .map(
        (r) => `
      <div class="biodata-item ${r.wide ? "wide" : ""}">
        <span class="biodata-label">${escapeHtml(r.label)}</span>
        <span class="biodata-value">${escapeHtml(r.value)}</span>
      </div>`
      )
      .join("");
  }

  function renderEducation() {
    const list = t().education;
    $("#educationTimeline").innerHTML = list
      .map(
        (edu) => `
      <article class="card timeline-item">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-top">
          <span class="period-pill">${escapeHtml(edu.period)}</span>
          ${edu.gpa ? `<span class="gpa-pill">${escapeHtml(edu.gpa)}</span>` : ""}
        </div>
        <h3 class="timeline-title">${escapeHtml(edu.degree)}</h3>
        <p class="timeline-subtitle">${escapeHtml(edu.institution)} • ${escapeHtml(edu.location)}</p>
        <p class="timeline-desc">${escapeHtml(edu.description)}</p>
        ${
          edu.highlights && edu.highlights.length
            ? `<ul class="highlight-list">${edu.highlights
                .map((h) => `<li>${escapeHtml(h)}</li>`)
                .join("")}</ul>`
            : ""
        }
      </article>`
      )
      .join("");
  }

  function renderExperience() {
    const items = t().experience[state.expTab] || [];
    const isId = state.lang === "id";
    if (!items.length) {
      const label =
        state.expTab === "work"
          ? isId
            ? "Belum ada pengalaman kerja yang ditambahkan saat ini — akan diperbarui seiring perjalanan kuliah & karier."
            : "No work experience added yet — this section will be updated as my academic and career journey progresses."
          : isId
          ? "Belum ada pengalaman organisasi atau kepanitiaan yang ditambahkan saat ini."
          : "No organization or volunteering experience added yet.";
      $("#experienceList").innerHTML = `
        <div class="card empty-state">
          <p>${escapeHtml(label)}</p>
        </div>`;
      return;
    }

    $("#experienceList").innerHTML = items
      .map(
        (exp) => `
      <article class="card exp-card">
        <div class="exp-header">
          <div>
            <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
            <div class="exp-company">${escapeHtml(exp.company)}</div>
          </div>
          <div class="exp-meta">
            <span class="period-pill">${escapeHtml(exp.period)}</span>
            <span class="exp-type">${escapeHtml(exp.type)}</span>
          </div>
        </div>
        <p class="exp-desc">${escapeHtml(exp.description)}</p>
        <ul class="highlight-list">
          ${exp.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
        </ul>
        <div class="tag-row">
          ${exp.tech.map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderSkills() {
    const { skills } = t();
    $("#skillsFilterBar").innerHTML = skills.categories
      .map(
        (cat) => `
      <button type="button" class="filter-btn ${state.skillFilter === cat.id ? "active" : ""}" data-skill-cat="${escapeHtml(cat.id)}">
        ${escapeHtml(cat.label)}
      </button>`
      )
      .join("");

    const filtered =
      state.skillFilter === "all"
        ? skills.items
        : skills.items.filter((s) => s.category === state.skillFilter);

    $("#skillsGrid").innerHTML = filtered
      .map(
        (skill) => `
      <div class="card skill-card">
        <div class="skill-top">
          <span class="skill-name">${escapeHtml(skill.name)}</span>
          <span class="skill-pct">${skill.level}%</span>
        </div>
        <p class="skill-note">${escapeHtml(skill.note)}</p>
        <div class="skill-bar" role="progressbar" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
          <div class="skill-fill" style="width: ${skill.level}%"></div>
        </div>
      </div>`
      )
      .join("");

    $("#softSkillsList").innerHTML = skills.softSkills
      .map((s) => `<span class="soft-pill">${escapeHtml(s)}</span>`)
      .join("");
  }

  function renderProjects() {
    const { projects, ui } = t();
    $("#projectsFilterBar").innerHTML = projects.categories
      .map(
        (cat) => `
      <button type="button" class="filter-btn ${state.projectFilter === cat.id ? "active" : ""}" data-proj-cat="${escapeHtml(cat.id)}">
        ${escapeHtml(cat.label)}
      </button>`
      )
      .join("");

    const q = state.projectQuery.trim().toLowerCase();
    const filtered = projects.items.filter((p) => {
      const catMatch = state.projectFilter === "all" || p.category === state.projectFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tech.some((item) => item.toLowerCase().includes(q))
      );
    });

    if (!projects.items.length) {
      $("#projectsGrid").innerHTML = `
        <div class="card empty-state">
          <p>${
            state.lang === "id"
              ? "Belum ada proyek yang ditampilkan saat ini — akan segera ditambahkan seiring pembelajaran C++, Java, dan tugas kuliah."
              : "No projects showcased yet — will be added soon as I build with C++, Java, and coursework."
          }</p>
        </div>`;
      return;
    }

    if (!filtered.length) {
      $("#projectsGrid").innerHTML = `
        <div class="card empty-state">
          <p>${state.lang === "id" ? "Tidak ada proyek yang cocok dengan pencarian Anda." : "No projects matched your search."}</p>
        </div>`;
      return;
    }

    $("#projectsGrid").innerHTML = filtered
      .map(
        (proj) => `
      <article class="card project-card">
        <div class="project-cover" style="background: linear-gradient(135deg, ${escapeHtml(proj.accent)}, #0f172a);">
          <div class="project-cover-top">
            <span class="project-cat-badge">${escapeHtml(proj.categoryLabel)}</span>
            <span class="project-year">${escapeHtml(proj.year)}</span>
          </div>
          <div class="project-cover-mockup">&lt;${escapeHtml(proj.id)} /&gt;</div>
        </div>
        <div class="project-body">
          <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          <p class="project-summary">${escapeHtml(proj.summary)}</p>
          <div class="tag-row">
            ${proj.tech.map((item) => `<span class="tech-tag">${escapeHtml(item)}</span>`).join("")}
          </div>
          <div class="project-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-project="${escapeHtml(proj.id)}">
              ${escapeHtml(ui.actions.detail)}
            </button>
            ${
              proj.demoUrl
                ? `<a href="${escapeHtml(proj.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${escapeHtml(ui.actions.demo)}</a>`
                : ""
            }
            ${
              proj.repoUrl
                ? `<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${escapeHtml(ui.actions.repo)}</a>`
                : ""
            }
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderCertifications() {
    const certs = t().certifications;
    if (!certs.length) {
      $("#certGrid").innerHTML = `
        <div class="card empty-state">
          <p>${
            state.lang === "id"
              ? "Belum ada sertifikat atau penghargaan yang ditambahkan saat ini — siap diisi di masa mendatang."
              : "No certificates or awards added yet — ready to be updated in the future."
          }</p>
        </div>`;
      return;
    }

    $("#certGrid").innerHTML = certs
      .map(
        (c) => `
      <article class="card cert-card">
        <div class="cert-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
        </div>
        <div>
          <h3 class="cert-title">${escapeHtml(c.title)}</h3>
          <p class="cert-issuer">${escapeHtml(c.issuer)}</p>
          <div class="cert-meta">
            <span>${escapeHtml(c.year)}</span>
            <span>ID: ${escapeHtml(c.credentialId)}</span>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderContactCards() {
    const { ui } = t();
    const cards = [
      {
        label: ui.biodataLabels.email,
        value: DATA.contact.email,
        copyVal: DATA.contact.email,
      },
      {
        label: ui.biodataLabels.phone,
        value: DATA.contact.phone,
        copyVal: DATA.contact.phone,
      },
      {
        label: ui.biodataLabels.domicile,
        value: DATA.contact.location,
        copyVal: "",
      },
    ];

    $("#contactCards").innerHTML = cards
      .map(
        (c) => `
      <div class="card contact-card-item">
        <div>
          <div class="contact-card-label">${escapeHtml(c.label)}</div>
          <div class="contact-card-val">${escapeHtml(c.value)}</div>
        </div>
        ${
          c.copyVal
            ? `<button type="button" class="mini-action-btn" data-copy="${escapeHtml(c.copyVal)}">${state.lang === "id" ? "Salin" : "Copy"}</button>`
            : ""
        }
      </div>`
      )
      .join("");
  }

  // ========================================================================
  // MODALS (PROJECT DETAIL & PRINTABLE CV)
  // ========================================================================
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = true;
    if ($$(".modal-backdrop:not([hidden])").length === 0) {
      document.body.style.overflow = "";
    }
  }

  function openProjectModal(projectId) {
    const { projects, ui } = t();
    const proj = projects.items.find((p) => p.id === projectId);
    if (!proj) return;

    $("#modalProjectCategory").textContent = `${proj.categoryLabel} • ${proj.year}`;
    $("#modalProjectTitle").textContent = proj.title;

    const challengeLabel = state.lang === "id" ? "Tantangan" : "Challenge";
    const solutionLabel = state.lang === "id" ? "Solusi" : "Solution";
    const featuresLabel = state.lang === "id" ? "Fitur Utama" : "Key Features";
    const stackLabel = state.lang === "id" ? "Teknologi" : "Tech Stack";
    const codeLabel = state.lang === "id" ? "Cuplikan Teknis" : "Technical Highlight";

    $("#modalProjectBody").innerHTML = `
      <div class="modal-section">
        <p>${escapeHtml(proj.summary)}</p>
      </div>
      <div class="modal-section">
        <h4>${challengeLabel}</h4>
        <p>${escapeHtml(proj.challenge)}</p>
      </div>
      <div class="modal-section">
        <h4>${solutionLabel}</h4>
        <p>${escapeHtml(proj.solution)}</p>
      </div>
      <div class="modal-section">
        <h4>${featuresLabel}</h4>
        <ul class="highlight-list">
          ${proj.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
        </ul>
      </div>
      ${
        proj.codeSnippet
          ? `<div class="modal-section">
        <h4>${codeLabel}</h4>
        <pre class="code-snippet"><code>${escapeHtml(proj.codeSnippet)}</code></pre>
      </div>`
          : ""
      }
      <div class="modal-section">
        <h4>${stackLabel}</h4>
        <div class="tag-row">
          ${proj.tech.map((item) => `<span class="tech-tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>
      ${
        proj.demoUrl || proj.repoUrl
          ? `<div class="project-actions">
        ${
          proj.demoUrl
            ? `<a href="${escapeHtml(proj.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escapeHtml(ui.actions.demo)}</a>`
            : ""
        }
        ${
          proj.repoUrl
            ? `<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${escapeHtml(ui.actions.repo)}</a>`
            : ""
        }
      </div>`
          : ""
      }
    `;
    openModal("projectModal");
  }

  function renderCVSheet() {
    const loc = t();
    const isId = state.lang === "id";
    const { profile, education, experience, skills, projects, certifications } = loc;

    $("#cvSheet").innerHTML = `
      <header class="cv-header">
        <h1>${escapeHtml(profile.fullName)}</h1>
        <div class="cv-meta-line">
          ${escapeHtml(profile.roles[0])} • ${escapeHtml(DATA.contact.location)} •
          ${escapeHtml(DATA.contact.email)} • ${escapeHtml(DATA.contact.phone)}
        </div>
      </header>

      <section class="cv-block">
        <h2 class="cv-block-title">${isId ? "Ringkasan Profil" : "Professional Summary"}</h2>
        <p>${escapeHtml(profile.heroSummary)}</p>
      </section>

      <section class="cv-block">
        <h2 class="cv-block-title">${isId ? "Pendidikan" : "Education"}</h2>
        ${education
          .map(
            (e) => `
          <div class="cv-entry">
            <div class="cv-entry-head">
              <span>${escapeHtml(e.degree)} — ${escapeHtml(e.institution)}</span>
              <span>${escapeHtml(e.period)}</span>
            </div>
            <div class="cv-entry-sub">${escapeHtml(e.location)}${e.gpa ? ` • ${escapeHtml(e.gpa)}` : ""}</div>
          </div>`
          )
          .join("")}
      </section>

      <section class="cv-block">
        <h2 class="cv-block-title">${isId ? "Proyek Pilihan" : "Selected Projects"}</h2>
        ${
          projects.items.length
            ? projects.items
                .map(
                  (p) => `
          <div class="cv-entry">
            <div class="cv-entry-head">
              <span>${escapeHtml(p.title)}</span>
              <span>${escapeHtml(p.year)}</span>
            </div>
            <div class="cv-entry-sub">${p.tech.map((item) => escapeHtml(item)).join(" • ")}</div>
            <p>${escapeHtml(p.summary)}</p>
          </div>`
                )
                .join("")
            : `<p class="cv-entry-sub">${isId ? "Belum ada proyek yang ditambahkan." : "No projects added yet."}</p>`
        }
      </section>

      <section class="cv-block">
        <h2 class="cv-block-title">${isId ? "Pengalaman Kerja" : "Work Experience"}</h2>
        ${
          experience.work.length
            ? experience.work
                .map(
                  (w) => `
          <div class="cv-entry">
            <div class="cv-entry-head">
              <span>${escapeHtml(w.role)} — ${escapeHtml(w.company)}</span>
              <span>${escapeHtml(w.period)}</span>
            </div>
            <div class="cv-entry-sub">${escapeHtml(w.type)}</div>
            <ul>${w.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
          </div>`
                )
                .join("")
            : `<p class="cv-entry-sub">${isId ? "Belum ada pengalaman kerja (Mahasiswa Baru 2026)." : "No work experience yet (Class of 2026 Freshman)."}</p>`
        }
      </section>

      <section class="cv-block">
        <h2 class="cv-block-title">${isId ? "Keahlian Teknis & Soft Skills" : "Technical & Soft Skills"}</h2>
        <p><strong>Tech:</strong> ${skills.items.map((s) => escapeHtml(s.name)).join(" • ")}</p>
        <p><strong>Soft Skills:</strong> ${skills.softSkills.map((s) => escapeHtml(s)).join(" • ")}</p>
      </section>

      <section class="cv-block">
        <h2 class="cv-block-title">${isId ? "Sertifikasi & Penghargaan" : "Certifications & Awards"}</h2>
        ${
          certifications.length
            ? `<ul>
          ${certifications
            .map((c) => `<li><strong>${escapeHtml(c.title)}</strong> — ${escapeHtml(c.issuer)} (${escapeHtml(c.year)})</li>`)
            .join("")}
        </ul>`
            : `<p class="cv-entry-sub">${isId ? "Belum ada sertifikat yang ditambahkan." : "No certificates added yet."}</p>`
        }
      </section>
    `;
  }

  // ========================================================================
  // INTERACTIVE TERMINAL
  // ========================================================================
  function appendTermLine(text, cls = "") {
    const out = $("#terminalOutput");
    const div = document.createElement("div");
    div.className = `term-line ${cls}`.trim();
    div.textContent = text;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  }

  function initTerminalWelcome() {
    $("#terminalOutput").innerHTML = "";
    const isId = state.lang === "id";
    appendTermLine(
      isId
        ? `Selamat datang di portofolio ${t().profile.shortName}!`
        : `Welcome to ${t().profile.shortName}'s portfolio terminal!`,
      "term-ok"
    );
    appendTermLine(
      isId
        ? "Ketik 'help' atau klik tombol perintah di bawah."
        : "Type 'help' or click a quick command below.",
      "term-muted"
    );
  }

  function runTerminalCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendTermLine(`$ ${cmd}`, "term-cmd");

    const loc = t();
    const isId = state.lang === "id";

    switch (cmd) {
      case "help":
        appendTermLine(
          isId
            ? "Perintah tersedia: whoami, biodata, education, experience, skills, projects, contact, cv, theme, lang, clear"
            : "Available commands: whoami, biodata, education, experience, skills, projects, contact, cv, theme, lang, clear",
          "term-muted"
        );
        break;
      case "whoami":
        appendTermLine(`${loc.profile.fullName} — ${loc.profile.roles[0]}`, "term-ok");
        appendTermLine(loc.profile.heroSummary, "term-muted");
        break;
      case "biodata": {
        const b = loc.profile.biodata;
        appendTermLine(`Name: ${b.fullName}`);
        appendTermLine(`Birth: ${b.birthPlaceDate}`);
        appendTermLine(`Location: ${b.domicile}`);
        appendTermLine(`Status: ${b.status}`, "term-ok");
        break;
      }
      case "education":
        loc.education.forEach((e) => {
          appendTermLine(`[${e.period}] ${e.degree} @ ${e.institution}`);
        });
        break;
      case "experience":
        if (!loc.experience.work.length && !loc.experience.org.length) {
          appendTermLine(
            isId ? "Belum ada pengalaman yang ditambahkan." : "No experience added yet.",
            "term-muted"
          );
        } else {
          loc.experience.work.forEach((w) => {
            appendTermLine(`[${w.period}] ${w.role} @ ${w.company}`);
          });
        }
        break;
      case "skills":
        appendTermLine(loc.skills.items.map((s) => `${s.name} (${s.level}%)`).join(" | "));
        break;
      case "projects":
        if (!loc.projects.items.length) {
          appendTermLine(
            isId ? "Belum ada proyek yang ditambahkan." : "No projects added yet.",
            "term-muted"
          );
        } else {
          loc.projects.items.forEach((p) => {
            appendTermLine(`• ${p.title} [${p.year}]`);
          });
        }
        break;
      case "contact":
        appendTermLine(`Email: ${DATA.contact.email}`, "term-ok");
        appendTermLine(`Phone: ${DATA.contact.phone}`);
        appendTermLine(`Location: ${DATA.contact.location}`);
        break;
      case "cv":
        renderCVSheet();
        openModal("cvModal");
        appendTermLine(isId ? "Membuka pratinjau CV..." : "Opening CV preview...", "term-ok");
        break;
      case "theme":
        toggleTheme();
        appendTermLine(`Theme -> ${state.theme}`, "term-ok");
        break;
      case "lang":
        toggleLanguage();
        appendTermLine(`Language -> ${state.lang.toUpperCase()}`, "term-ok");
        break;
      case "clear":
        $("#terminalOutput").innerHTML = "";
        break;
      default:
        appendTermLine(
          isId
            ? `Perintah '${cmd}' tidak dikenal. Ketik 'help'.`
            : `Command '${cmd}' not found. Type 'help'.`,
          "term-warn"
        );
    }
  }

  // ========================================================================
  // COMMAND PALETTE (CTRL+K)
  // ========================================================================
  function getCommands() {
    const nav = t().ui.nav;
    const isId = state.lang === "id";
    return [
      { label: nav.about, hint: "#about", run: () => navigateTo("#about") },
      { label: nav.education, hint: "#education", run: () => navigateTo("#education") },
      { label: nav.experience, hint: "#experience", run: () => navigateTo("#experience") },
      { label: nav.skills, hint: "#skills", run: () => navigateTo("#skills") },
      { label: nav.projects, hint: "#projects", run: () => navigateTo("#projects") },
      { label: nav.certifications, hint: "#certifications", run: () => navigateTo("#certifications") },
      { label: nav.contact, hint: "#contact", run: () => navigateTo("#contact") },
      {
        label: isId ? "Pratinjau & Cetak CV" : "Preview & Print CV",
        hint: "Action",
        run: () => {
          renderCVSheet();
          openModal("cvModal");
        },
      },
      {
        label: isId ? "Ganti Tema (Gelap / Terang)" : "Toggle Dark / Light Theme",
        hint: "Theme",
        run: () => toggleTheme(),
      },
      {
        label: isId ? "Ganti Bahasa (ID / EN)" : "Switch Language (ID / EN)",
        hint: "Language",
        run: () => toggleLanguage(),
      },
      {
        label: isId ? "Salin Email" : "Copy Email Address",
        hint: DATA.contact.email,
        run: () => copyToClipboard(DATA.contact.email),
      },
    ];
  }

  function navigateTo(hash) {
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  function renderCommandList(filter = "") {
    const q = filter.trim().toLowerCase();
    const list = getCommands().filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
    if (state.cmdSelectedIndex >= list.length) state.cmdSelectedIndex = 0;

    const ul = $("#cmdList");
    ul.innerHTML = "";

    if (!list.length) {
      const li = document.createElement("li");
      li.className = "cmd-item";
      li.textContent = state.lang === "id" ? "Tidak ada hasil" : "No matches found";
      ul.appendChild(li);
      return;
    }

    list.forEach((cmd, idx) => {
      const li = document.createElement("li");
      li.className = `cmd-item ${idx === state.cmdSelectedIndex ? "selected" : ""}`;
      li.setAttribute("role", "option");

      const spanLabel = document.createElement("span");
      spanLabel.textContent = cmd.label;
      const spanHint = document.createElement("span");
      spanHint.className = "cmd-item-hint";
      spanHint.textContent = cmd.hint;

      li.appendChild(spanLabel);
      li.appendChild(spanHint);
      li.addEventListener("click", () => {
        closeModal("cmdModal");
        cmd.run();
      });
      ul.appendChild(li);
    });
  }

  function openCommandPalette() {
    state.cmdSelectedIndex = 0;
    const input = $("#cmdInput");
    input.value = "";
    input.placeholder =
      state.lang === "id"
        ? "Ketik perintah atau bagian yang dituju..."
        : "Type a command or jump to section...";
    renderCommandList("");
    openModal("cmdModal");
    setTimeout(() => input.focus(), 20);
  }

  // ========================================================================
  // SCROLL EFFECTS (PROGRESS, BACK TO TOP, REVEAL, ACTIVE NAV)
  // ========================================================================
  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    $("#scrollProgress").style.width = `${pct}%`;

    const backBtn = $("#backToTopBtn");
    if (scrollTop > 420) {
      backBtn.classList.add("visible");
    } else {
      backBtn.classList.remove("visible");
    }

    // Active nav highlight
    const sections = $$("main section[id]");
    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) currentId = sec.id;
    });
    $$(".nav-link, .mobile-nav-link").forEach((link) => {
      const target = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", target === currentId);
    });
  }

  function setupScrollReveal() {
    const reveals = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  // ========================================================================
  // RENDER ALL & EVENT BINDING
  // ========================================================================
  function renderAll() {
    renderStaticUI();
    renderStats();
    renderAboutAndBiodata();
    renderEducation();
    renderExperience();
    renderSkills();
    renderProjects();
    renderCertifications();
    renderContactCards();
    initTerminalWelcome();
    startTypingEffect(t().profile.roles);
  }

  function bindEvents() {
    $("#themeToggleBtn").addEventListener("click", toggleTheme);
    $("#langToggleBtn").addEventListener("click", toggleLanguage);

    // Mobile drawer
    const mobileBtn = $("#mobileMenuBtn");
    const mobileDrawer = $("#mobileDrawer");
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
    $$(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Copy buttons
    $("#copyEmailBtn").addEventListener("click", () => copyToClipboard(DATA.contact.email));
    $("#copyPhoneBtn").addEventListener("click", () => copyToClipboard(DATA.contact.phone));
    $("#contactCards").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (btn) copyToClipboard(btn.getAttribute("data-copy"));
    });

    // Experience tabs
    $$("[data-exp-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.expTab = btn.getAttribute("data-exp-tab");
        $$("[data-exp-tab]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderExperience();
      });
    });

    // Skills filter
    $("#skillsFilterBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skill-cat]");
      if (!btn) return;
      state.skillFilter = btn.getAttribute("data-skill-cat");
      renderSkills();
    });

    // Projects filter, search & modal open
    $("#projectsFilterBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-proj-cat]");
      if (!btn) return;
      state.projectFilter = btn.getAttribute("data-proj-cat");
      renderProjects();
    });

    $("#projectSearchInput").addEventListener("input", (e) => {
      state.projectQuery = e.target.value;
      renderProjects();
    });

    $("#projectsGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-project]");
      if (btn) openProjectModal(btn.getAttribute("data-open-project"));
    });

    // CV Modal & Print
    $("#openCvBtn").addEventListener("click", () => {
      renderCVSheet();
      openModal("cvModal");
    });
    $("#printCvBtn").addEventListener("click", () => window.print());

    // Close modals
    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
    });

    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    // Interactive terminal
    $("#terminalForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#terminalInput");
      runTerminalCommand(input.value);
      input.value = "";
    });

    $$(".cmd-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        runTerminalCommand(chip.getAttribute("data-cmd"));
      });
    });

    // Command Palette
    $("#openCmdBtn").addEventListener("click", openCommandPalette);
    $("#cmdInput").addEventListener("input", (e) => {
      state.cmdSelectedIndex = 0;
      renderCommandList(e.target.value);
    });

    $("#cmdInput").addEventListener("keydown", (e) => {
      const items = $$("#cmdList .cmd-item");
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.cmdSelectedIndex = (state.cmdSelectedIndex + 1) % items.length;
        renderCommandList(e.target.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.cmdSelectedIndex = (state.cmdSelectedIndex - 1 + items.length) % items.length;
        renderCommandList(e.target.value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        items[state.cmdSelectedIndex]?.click();
      }
    });

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const cmdModal = $("#cmdModal");
        if (cmdModal.hidden) openCommandPalette();
        else closeModal("cmdModal");
      } else if (e.key === "Escape") {
        $$(".modal-backdrop:not([hidden])").forEach((m) => closeModal(m.id));
      }
    });

    // Contact Form
    const msgInput = $("#inputMessage");
    msgInput.addEventListener("input", () => {
      $("#charCount").textContent = `${msgInput.value.length} / 500`;
    });

    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#inputName").value.trim();
      const email = $("#inputEmail").value.trim();
      const subject = $("#inputSubject").value.trim();
      const message = msgInput.value.trim();
      const feedback = $("#formFeedback");
      const { form } = t().ui;

      if (!name || !email || !email.includes("@") || !subject || !message) {
        feedback.textContent = form.errorRequired;
        feedback.className = "form-feedback err";
        return;
      }

      feedback.textContent = form.successMsg;
      feedback.className = "form-feedback ok";
      showToast(state.lang === "id" ? "Membuka aplikasi email..." : "Opening email client...");

      const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
      const mailtoBody = encodeURIComponent(
        `Halo ${t().profile.shortName},\n\nNama: ${name}\nEmail: ${email}\n\n${message}`
      );
      window.location.href = `mailto:${DATA.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    });

    // Scroll & Back to Top
    window.addEventListener("scroll", handleScroll, { passive: true });
    $("#backToTopBtn").addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }

  // ========================================================================
  // INIT
  // ========================================================================
  applyTheme(state.theme);
  renderAll();
  bindEvents();
  setupScrollReveal();
  handleScroll();
})();
