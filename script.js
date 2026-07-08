// ===================================
// LIL FARM NURSERY AND CHRISTMAS TREES — SHARED SCRIPT
// ===================================

// Formspree AJAX queue shim — queues initForm() calls until the real
// @formspree/ajax script (loaded via CDN with `defer`) finishes loading
// and replaces this stub with the real implementation.
window.formspree = window.formspree || function () {
  (formspree.q = formspree.q || []).push(arguments);
};

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Mobile / full menu toggle ---------- */
  const menuBtn = document.querySelector("[data-menu-open]");
  const menuClose = document.querySelector("[data-menu-close]");
  const menuOverlay = document.querySelector(".menu-overlay");

  if (menuBtn && menuOverlay) {
    menuBtn.addEventListener("click", () => menuOverlay.classList.add("open"));
  }
  if (menuClose && menuOverlay) {
    menuClose.addEventListener("click", () => menuOverlay.classList.remove("open"));
  }
  menuOverlay?.querySelectorAll(".menu-links a").forEach((link) => {
    link.addEventListener("click", () => menuOverlay.classList.remove("open"));
  });

  /* ---------- Autoplay-on-view videos (none on this site yet, but wired
     for whenever a hero or gallery video gets added) ---------- */
  const autoplayWraps = document.querySelectorAll(".video-autoplay-wrap");

  if (autoplayWraps.length && "IntersectionObserver" in window) {
    const autoplayObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target.querySelector("video");
          if (!video) return;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.4 }
    );

    autoplayWraps.forEach((wrap) => {
      const video = wrap.querySelector("video");
      if (!video) return;
      autoplayObserver.observe(wrap);
    });
  }

  /* ---------- Contact form (Formspree AJAX) ---------- */
  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    formspree("initForm", {
      formElement: "[data-contact-form]",
      formId: "REPLACE_WITH_FORMSPREE_ID",
    });
  }
});
