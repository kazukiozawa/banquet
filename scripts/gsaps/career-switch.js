document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".career");
  const pin = document.querySelector(".career__sticky");
  const items = gsap.utils.toArray(".career__item");

  if (!section || !pin || items.length < 2) return;

  gsap.set(items, { autoAlpha: 0 });
  gsap.set(items[0], { autoAlpha: 1 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => "+=" + pin.offsetHeight * (items.length - 1),
      pin: pin,
      scrub: true,
      anticipatePin: 0,
      invalidateOnRefresh: true,
    },
  });

  items.forEach((item, index) => {
    if (index === items.length - 1) return;

    tl.to(item, { autoAlpha: 0, duration: 1 })
      .to(items[index + 1], { autoAlpha: 1, duration: 1 }, "<");
  });
});
