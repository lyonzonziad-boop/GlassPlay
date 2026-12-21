(function () {
  const intro = document.getElementById("intro");
  const site = document.getElementById("site");
  const nav = document.querySelector(".nav");

  // Intro splash → main site
  const INTRO_DURATION = 2600; // ms

  window.addEventListener("load", () => {
    setTimeout(() => {
      intro.classList.add("fade-out");
      site.classList.remove("hidden");
      // Force reflow then fade in
      requestAnimationFrame(() => {
        site.classList.add("visible");
      });
      // Remove intro from DOM after transition
      setTimeout(() => {
        intro.remove();
      }, 800);
    }, INTRO_DURATION);
  });

  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Placeholder links — replace with your real GitHub / release URLs
  const githubUrl = "https://github.com/lyonzonziad-boop/GlassPlay";
  const releaseUrl = "https://github.com/lyonzonziad-boop/GlassPlay/releases/latest";

  const githubLink = document.getElementById("github-link");
  const sourceBtn = document.getElementById("source-btn");
  const downloadBtn = document.getElementById("download-btn");

  if (githubLink) githubLink.href = githubUrl;
  if (sourceBtn) sourceBtn.href = githubUrl;
  if (downloadBtn) downloadBtn.href = releaseUrl;
})();
