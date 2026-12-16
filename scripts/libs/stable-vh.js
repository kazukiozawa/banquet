(function () {
  let width = window.innerWidth;
  const lockHeight = function () {
    document.documentElement.style.setProperty(
      "--stable-vh",
      window.innerHeight / 100 + "px"
    );
  };
  lockHeight();
  window.addEventListener("resize", function () {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    lockHeight();
  });
})();
