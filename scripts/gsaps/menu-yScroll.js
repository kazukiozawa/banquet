const menuMM = gsap.matchMedia();

menuMM.add("(min-width: 960px)", () => {
  const menuEl = document.querySelector(".menu__carte");
  const listEl = document.querySelector(".menu__carte-list");
  const firstItem = listEl.firstElementChild;

  const setPaddingLeft = () => {
    const viewportWidth = document.documentElement.clientWidth;
    const itemWidth = firstItem.getBoundingClientRect().width;

    listEl.style.paddingLeft = `${(viewportWidth - itemWidth) / 2}px`;
  };

  setPaddingLeft();

  const getScrollAmount = () => {
    const paddingLeft = parseFloat(getComputedStyle(listEl).paddingLeft) || 0;
    return Math.max(0, listEl.scrollWidth - window.innerWidth + paddingLeft);
  };

  gsap.to(listEl, {
    x: () => -getScrollAmount(),
    ease: "none",

    scrollTrigger: {
      trigger: menuEl,
      start: "top top",
      end: () => `+=${getScrollAmount()}`,
      scrub: true,
      pin: true,
      anticipatePin: 0,
      invalidateOnRefresh: true,
    },
  });

  // ここに追加
  window.addEventListener("resize", () => {
    setPaddingLeft();
    ScrollTrigger.refresh();
  });
});
