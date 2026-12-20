gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".career");
  const pin = document.querySelector(".career__sticky");
  const items = gsap.utils.toArray(".career__item");

  if (!section || !pin || items.length < 2) return;

  const IMG_SCALE = 1.1;
  const IMG_Y_END = -(IMG_SCALE - 1) * 100;
  const BG_DURATION = 1;
  const INNER_DURATION = 0.8;
  const INNER_DELAY = 0.4;
  const bgs = items.map((item) => item.querySelector(".career__bg img"));
  const inners = items.map((item) => item.querySelector(".career__inner"));

  gsap.set(items, { autoAlpha: 0 });
  gsap.set(inners, { autoAlpha: 0, y: 16 });
  gsap.set(bgs, {
    scale: IMG_SCALE,
    transformOrigin: "50% 0%",
    yPercent: 0,
  });
  gsap.set(items[0], { autoAlpha: 1 });
  if (inners[0]) gsap.set(inners[0], { autoAlpha: 1, y: 0 });

  let current = 0;

  function showItem(index) {
    items.forEach((item, i) => {
      const on = i === index;
      item.classList.toggle("is-active", on);
      gsap.set(item, { zIndex: on ? 2 : 1 });
      gsap.to(item, {
        autoAlpha: on ? 1 : 0,
        duration: on ? BG_DURATION : 0.85,
        ease: "power2.out",
        overwrite: true,
      });
    });

    inners.forEach((inner, i) => {
      if (!inner) return;
      gsap.killTweensOf(inner);
      if (i === index) {
        gsap.fromTo(
          inner,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: INNER_DURATION,
            delay: INNER_DELAY,
            ease: "power2.out",
          }
        );
      } else {
        gsap.set(inner, { autoAlpha: 0, y: 16 });
      }
    });
  }

  ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: () => {
      const isNarrow = window.matchMedia("(max-width: 959px)").matches;
      const ratio = isNarrow ? 0.45 : 0.7;
      const step = gsap.utils.clamp(320, 620, pin.offsetHeight * ratio);
      return "+=" + step * items.length;
    },
    pin: pin,
    scrub: true,
    anticipatePin: 0,
    invalidateOnRefresh: true,
    onUpdate(self) {
      const n = items.length;
      const t = self.progress * n;
      const index = Math.min(n - 1, Math.floor(t));
      const local = t - index;
      const bg = bgs[index];

      if (bg) {
        gsap.set(bg, {
          yPercent: gsap.utils.interpolate(0, IMG_Y_END, local),
        });
      }

      if (index !== current) {
        current = index;
        showItem(index);
      }
    },
  });
});
