/* ==========================================================================
   MeenDev — The Works · interaction layer
   ========================================================================== */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const body = document.body;

  /* ---------------------------------------------------------------- strips */
  const strips = Array.from(document.querySelectorAll(".strip"));

  const setOpen = (strip, open) => {
    const trigger = strip.querySelector(".strip-trigger");
    const panel = strip.querySelector(".strip-panel");
    if (!trigger || !panel) return;
    trigger.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
    strip.classList.toggle("is-open", open);
    if (open) {
      body.dataset.tint = strip.dataset.tint || "none";
    } else if (!document.querySelector(".strip.is-open")) {
      body.dataset.tint = "none";
    }
  };

  const openProject = (id, options = {}) => {
    const strip = strips.find((item) => item.dataset.project === id);
    if (!strip) return;
    strips.forEach((item) => {
      if (item !== strip) setOpen(item, false);
    });
    setOpen(strip, true);
    if (options.scroll !== false) {
      const top = strip.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({
        top,
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
    }
  };

  strips.forEach((strip) => {
    const trigger = strip.querySelector(".strip-trigger");
    const caseLink = strip.querySelector("[data-case]");

    trigger?.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      if (!isOpen) {
        strips.forEach((item) => {
          if (item !== strip) setOpen(item, false);
        });
      }
      setOpen(strip, !isOpen);
    });

    caseLink?.addEventListener("click", (event) => {
      event.preventDefault();
      openProject(strip.dataset.project);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const open = strips.find((strip) => strip.classList.contains("is-open"));
    if (!open) return;
    const trigger = open.querySelector(".strip-trigger");
    setOpen(open, false);
    trigger?.focus();
  });

  /* -------------------------------------------------------- cluster orbit */
  const cluster = document.getElementById("cluster");
  const stage = cluster?.parentElement;

  if (cluster && stage && !reduceMotion.matches) {
    const strength = 9;
    let frame = 0;
    let target = { x: 0, y: 0 };

    const apply = () => {
      frame = 0;
      cluster.style.setProperty("--rx", `${(-target.y * strength).toFixed(2)}deg`);
      cluster.style.setProperty("--ry", `${(target.x * strength).toFixed(2)}deg`);
    };

    stage.addEventListener("pointermove", (event) => {
      const rect = stage.getBoundingClientRect();
      target = {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5,
      };
      if (!frame) frame = requestAnimationFrame(apply);
    });

    stage.addEventListener("pointerleave", () => {
      target = { x: 0, y: 0 };
      if (!frame) frame = requestAnimationFrame(apply);
    });
  }

  document.querySelectorAll(".cluster-node").forEach((node) => {
    node.addEventListener("click", () => openProject(node.dataset.project));
  });

  document.querySelectorAll("[data-jump]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openProject(link.dataset.jump);
    });
  });

  /* --------------------------------------------------- site-wide tint shift */
  const clearTint = () => {
    body.dataset.tint = "none";
  };

  strips.forEach((strip) => {
    const tint = strip.dataset.tint;
    if (!tint) return;
    strip.addEventListener("pointerenter", () => {
      body.dataset.tint = tint;
    });
    strip.addEventListener("pointerleave", clearTint);
    strip.addEventListener("focusin", () => {
      body.dataset.tint = tint;
    });
    strip.addEventListener("focusout", (event) => {
      if (!strip.contains(event.relatedTarget)) clearTint();
    });
  });

  /* ------------------------------------------------- floating language pill */
  if (window.matchMedia("(hover: hover)").matches) {
    strips.forEach((strip) => {
      const pill = strip.querySelector(".lang-pill");
      if (!pill) return;
      strip.addEventListener("pointermove", (event) => {
        const rect = strip.getBoundingClientRect();
        pill.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        pill.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------- scroll: slip + hero trace */
  const trace = document.querySelector(".hero-trace");
  const hero = document.querySelector(".hero");
  let ticking = false;

  const onScroll = () => {
    ticking = false;

    if (hero && trace) {
      const height = hero.offsetHeight || 1;
      const progress = Math.min(1, Math.max(0, window.scrollY / height));
      trace.style.setProperty("--trace", progress.toFixed(3));
    }

    if (reduceMotion.matches || window.innerWidth < 721) return;

    const viewport = window.innerHeight;
    strips.forEach((strip) => {
      const rect = strip.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const ratio = Math.min(1, Math.max(-1, (viewport / 2 - center) / viewport));
      strip.style.setProperty("--slip", `${(ratio * 28).toFixed(1)}px`);
    });
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------------- reveals */
  const revealTargets = document.querySelectorAll(
    ".hero-left > *, .section-head > *, .strip-row, .about-body > *, .contact > *"
  );

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("reveal", "is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }
})();
