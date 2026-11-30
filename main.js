/**
 * Nexus Global Advisory — Main Interactive Controller
 * Handles navigation, metric counters, regional hub tabs, case filtering,
 * executive report modals, and client-side form validation.
 */

document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initMobileMenu();
  initScrollReveal();
  initMetricCounters();
  initRegionalTabs();
  initCaseFilters();
  initReportModal();
  initConsultationForm();
});

/* 1. Sticky Header & Active Section Highlight */
function initStickyHeader() {
  const header = document.getElementById("siteHeader");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    let currentId = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });
}

/* 2. Mobile Navigation Drawer */
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = primaryNav.querySelectorAll("a");

  if (!menuToggle || !primaryNav) return;

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("open");
    });
  });
}

/* 3. Scroll Reveal Observer */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* 4. Animated Hero KPI Counters */
function initMetricCounters() {
  const counters = document.querySelectorAll("[data-target]");

  counters.forEach((counter) => {
    const target = parseFloat(counter.dataset.target);
    const prefix = counter.dataset.prefix || "";
    const suffix = counter.dataset.suffix || "";
    const isDecimal = !Number.isInteger(target);
    const duration = 1200;
    const startTime = performance.now();

    function updateCounter(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      counter.textContent = `${prefix}${
        isDecimal ? current.toFixed(1) : Math.round(current)
      }${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

/* 5. Interactive Global Regional Hubs */
function initRegionalTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const badgeEl = document.getElementById("regionBadge");
  const titleEl = document.getElementById("regionTitle");
  const descEl = document.getElementById("regionDesc");
  const listEl = document.getElementById("regionList");
  const partnerEl = document.getElementById("regionPartner");
  const sectorsEl = document.getElementById("regionSectors");
  const emailEl = document.getElementById("regionEmail");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const regionKey = btn.dataset.region;
      const hub = REGIONAL_HUBS[regionKey];
      if (!hub) return;

      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      badgeEl.textContent = hub.badge;
      titleEl.textContent = hub.title;
      descEl.textContent = hub.description;
      partnerEl.textContent = hub.partner;
      sectorsEl.textContent = hub.sectors;
      emailEl.textContent = hub.email;

      listEl.innerHTML = "";
      hub.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        listEl.appendChild(li);
      });
    });
  });
}

/* 6. Case Studies Sector Filtering */
function initCaseFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const caseCards = document.querySelectorAll(".case-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      caseCards.forEach((card) => {
        const category = card.dataset.category;
        if (selected === "all" || category === selected) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

/* 7. Executive Report Modal */
function initReportModal() {
  const modal = document.getElementById("reportModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeBtn = document.getElementById("closeModalBtn");
  const ctaBtn = document.getElementById("modalCtaBtn");
  const openBtns = document.querySelectorAll(".open-modal-btn");

  if (!modal) return;

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  openBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const reportName = btn.dataset.report;
      modalTitle.textContent = reportName;
      modalBody.textContent =
        EXECUTIVE_REPORTS[reportName] || "Executive summary available upon inquiry.";
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  closeBtn.addEventListener("click", closeModal);
  ctaBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

/* 8. Consultation Form Validation & Handling */
function initConsultationForm() {
  const form = document.getElementById("consultationForm");
  const feedback = document.getElementById("formFeedback");

  if (!form) return;

  const fields = {
    fullName: {
      el: document.getElementById("fullName"),
      err: document.getElementById("fullNameError"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your full name.")
    },
    workEmail: {
      el: document.getElementById("workEmail"),
      err: document.getElementById("workEmailError"),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
          ? ""
          : "Please enter a valid corporate email address."
    },
    companyName: {
      el: document.getElementById("companyName"),
      err: document.getElementById("companyNameError"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your organization name.")
    },
    mandateRegion: {
      el: document.getElementById("mandateRegion"),
      err: document.getElementById("mandateRegionError"),
      validate: (val) => (val !== "" ? "" : "Please select a target region.")
    },
    mandateDetails: {
      el: document.getElementById("mandateDetails"),
      err: document.getElementById("mandateDetailsError"),
      validate: (val) =>
        val.trim().length >= 15
          ? ""
          : "Please provide at least 15 characters describing your inquiry."
    }
  };

  Object.values(fields).forEach(({ el, err, validate }) => {
    el.addEventListener("input", () => {
      const msg = validate(el.value);
      err.textContent = msg;
      el.classList.toggle("invalid", Boolean(msg));
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    Object.values(fields).forEach(({ el, err, validate }) => {
      const msg = validate(el.value);
      err.textContent = msg;
      el.classList.toggle("invalid", Boolean(msg));
      if (msg) isValid = false;
    });

    if (!isValid) return;

    const clientName = fields.fullName.el.value.trim();
    const region = fields.mandateRegion.el.value;

    feedback.className = "form-feedback success";
    feedback.textContent = `Thank you, ${clientName}. Your confidential briefing request for our ${region} desk has been logged. A Senior Partner will respond within 1 business day.`;
    form.reset();
  });
}
