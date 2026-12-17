/* ==========================================================================
   MeenDev — The Works
   Nav state, scroll reveals and case-study sheets
   ========================================================================== */
(() => {
  const body = document.body;
  const nav = document.getElementById("nav");
  const layer = document.getElementById("sheetLayer");
  const sheets = layer ? Array.from(layer.querySelectorAll(".sheet")) : [];

  /* ---------------------------------------------------------- nav state */
  const updateNav = () => {
    nav?.classList.toggle("is-stuck", window.scrollY > 8);
  };

  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  /* ------------------------------------------------------ scroll reveals */
  const revealables = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealables.forEach((el) => observer.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------------------------------------------------------- case sheets */
  let lastFocus = null;

  const openSheet = (id, trigger) => {
    const sheet = document.getElementById(`sheet-${id}`);
    if (!sheet) return;
    lastFocus = trigger || document.activeElement;
    sheets.forEach((item) => {
      item.hidden = item !== sheet;
    });
    layer.hidden = false;
    body.classList.add("is-locked");
    requestAnimationFrame(() => sheet.querySelector(".sheet-close")?.focus());
  };

  const closeSheet = () => {
    if (!layer || layer.hidden) return;
    layer.hidden = true;
    sheets.forEach((item) => {
      item.hidden = true;
    });
    body.classList.remove("is-locked");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    lastFocus = null;
  };

  document.querySelectorAll("[data-sheet]").forEach((trigger) => {
    trigger.addEventListener("click", () => openSheet(trigger.dataset.sheet, trigger));
  });

  layer?.querySelectorAll("[data-close-sheet]").forEach((el) => {
    el.addEventListener("click", closeSheet);
  });

  document.addEventListener("keydown", (event) => {
    if (!layer || layer.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeSheet();
      return;
    }

    if (event.key !== "Tab") return;

    const sheet = sheets.find((item) => !item.hidden);
    if (!sheet) return;

    const focusable = Array.from(
      sheet.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
})();
