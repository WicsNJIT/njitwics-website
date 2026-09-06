(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Soft fade-in for sections as they enter view
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Oval photo gallery — 3 front, 3 back, arrow navigation
  const gallery = document.querySelector("[data-oval-gallery]");
  if (gallery) {
    const cards = Array.from(gallery.querySelectorAll("[data-oval-card]"));
    const prevBtn = gallery.querySelector(".oval-nav-prev");
    const nextBtn = gallery.querySelector(".oval-nav-next");
    const count = cards.length;
    let active = 0;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const shortestOffset = (index, current) => {
      let offset = index - current;
      offset = ((offset % count) + count) % count;
      if (offset > count / 2) offset -= count;
      return offset;
    };

    const layout = () => {
      const stage = gallery.querySelector(".oval-stage");
      const width = stage.clientWidth || 320;
      const radiusX = Math.min(width * 0.38, 190);
      const radiusZ = 210;
      const radiusY = 36;

      cards.forEach((card, index) => {
        const offset = shortestOffset(index, active);
        const angle = (offset / count) * Math.PI * 2;
        const x = Math.sin(angle) * radiusX;
        const z = Math.cos(angle) * radiusZ;
        const y = -Math.cos(angle) * radiusY * 0.35;
        const depth = (z + radiusZ) / (2 * radiusZ); // 0 back → 1 front
        const scale = 0.58 + depth * 0.42;
        const opacity = 0.38 + depth * 0.62;
        const rotateY = -Math.sin(angle) * 28;

        card.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotateY}deg) scale(${scale})`;
        card.style.opacity = String(opacity);
        card.style.zIndex = String(Math.round(100 + z));
        card.classList.toggle("is-front", depth > 0.55);
        card.classList.toggle("is-back", depth <= 0.55);
        card.setAttribute("aria-hidden", depth <= 0.55 ? "true" : "false");
      });
    };

    const go = (dir) => {
      active = (active + dir + count) % count;
      layout();
    };

    prevBtn.addEventListener("click", () => go(-1));
    nextBtn.addEventListener("click", () => go(1));

    gallery.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      }
    });

    // Swipe support on the stage
    const stage = gallery.querySelector(".oval-stage");
    let startX = null;
    stage.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
      stage.setPointerCapture?.(e.pointerId);
    });
    stage.addEventListener("pointerup", (e) => {
      if (startX == null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) < 36) return;
      go(dx < 0 ? 1 : -1);
    });

    layout();
    window.addEventListener("resize", layout);

    if (!prefersReduced) {
      let timer = window.setInterval(() => go(1), 4200);
      gallery.addEventListener("pointerenter", () => {
        window.clearInterval(timer);
        timer = null;
      });
      gallery.addEventListener("pointerleave", () => {
        if (!timer) timer = window.setInterval(() => go(1), 4200);
      });
    }
  }

  // Hero mascot flip card
  const mascotCard = document.querySelector(".hero-flip-card");
  if (mascotCard) {
    const toggleFlip = () => {
      const isFlipped = mascotCard.classList.toggle("is-flipped");
      mascotCard.setAttribute("aria-pressed", isFlipped ? "true" : "false");
    };

    mascotCard.addEventListener("click", toggleFlip);
    mascotCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });
  }
})();
