/* ==========================================================================
   MeenDev — The Works · cinematic journey
   ========================================================================== */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const body = document.body;

  const hero = document.getElementById("hero");
  const heroInner = document.getElementById("heroInner");
  const topbar = document.getElementById("topbar");
  const rail = document.getElementById("rail");
  const progressBar = document.getElementById("progressBar");
  const scenes = Array.from(document.querySelectorAll("[data-scene]"));
  const railItems = Array.from(document.querySelectorAll("[data-rail]"));

  /* ------------------------------------------------------- scroll motion */
  let ticking = false;

  const render = () => {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    const scrollable = Math.max(1, docHeight - vh);
    progressBar.style.width = `${Math.min(100, (y / scrollable) * 100)}%`;

    if (hero) {
      const heroHeight = hero.offsetHeight || 1;
      const heroProgress = Math.min(1, Math.max(0, y / heroHeight));

      topbar.classList.toggle("is-light", heroProgress < 0.92);

      if (!reduceMotion.matches) {
        hero.style.setProperty("--py", `${(heroProgress * 90).toFixed(1)}px`);
        heroInner.style.setProperty("--hero-fade", `${Math.min(0.8, heroProgress * 1.15).toFixed(2)}`);
        heroInner.style.setProperty("--hero-shift", `${(-heroProgress * 36).toFixed(1)}px`);
      }
    }

    if (rail && scenes.length) {
      const first = scenes[0];
      const last = scenes[scenes.length - 1];
      const mid = y + vh / 2;

      rail.classList.toggle(
        "is-visible",
        mid > first.offsetTop && mid < last.offsetTop + last.offsetHeight
      );

      let activeId = null;
      scenes.forEach((scene) => {
        if (mid >= scene.offsetTop && mid < scene.offsetTop + scene.offsetHeight) {
          activeId = scene.id;
        }
      });

      railItems.forEach((item) => {
        if (item.dataset.rail === activeId) item.setAttribute("aria-current", "true");
        else item.removeAttribute("aria-current");
      });
    }

    if (reduceMotion.matches) return;

    scenes.forEach((scene) => {
      const rect = scene.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const p = (vh - rect.top) / (vh + rect.height);
      scene.style.setProperty("--py", `${((p - 0.5) * 90).toFixed(1)}px`);

      const title = scene.querySelector(".scene-title");
      if (title) {
        title.style.setProperty("--tx", `${((0.5 - p) * 90).toFixed(1)}px`);
      }
    });
  };

  const requestRender = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(render);
    }
  };

  window.addEventListener("scroll", requestRender, { passive: true });
  window.addEventListener("resize", requestRender, { passive: true });
  render();

  /* ------------------------------------------------------ scene reveals */
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );
    scenes.forEach((scene) => revealObserver.observe(scene));
  } else {
    scenes.forEach((scene) => scene.classList.add("in-view"));
  }

  /* ---------------------------------------------------------- case sheets */
  const layer = document.getElementById("sheetLayer");
  const sheets = layer ? Array.from(layer.querySelectorAll(".sheet")) : [];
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

  reduceMotion.addEventListener?.("change", () => {
    if (reduceMotion.matches) {
      hero?.style.setProperty("--py", "0px");
      scenes.forEach((scene) => {
        scene.style.setProperty("--py", "0px");
        scene.querySelector(".scene-title")?.style.setProperty("--tx", "0px");
      });
    }
    render();
  });
})();
