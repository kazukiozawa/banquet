document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.querySelector(href);

    if (!target) return;

    e.preventDefault();

    const smoother = window.lenis;
    if (smoother && typeof smoother.scrollTo === "function") {
      smoother.scrollTo(target, {
        duration: 2,
      });
      return;
    }

    const top = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top,
      behavior: "smooth",
    });
  });
});
