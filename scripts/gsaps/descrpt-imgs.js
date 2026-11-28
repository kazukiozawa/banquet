const mm = gsap.matchMedia();

mm.add(
  {
    isMobile: "(max-width: 959px)",
    isDesktop: "(min-width: 960px)",
  },
  (context) => {
    const { isMobile } = context.conditions;

    const aboutSceneImgs = [
  {
    selector: ".about__scene-img1",
    y: isMobile ? "-100%" : -500,
    start: "bottom bottom",
    end: "top 30%",
  },
  {
    selector: ".about__scene-img2",
    y: isMobile ? "-120%" : -250,
    start: "bottom bottom",
    end: "top 30%",
  },
  {
    selector: ".about__scene-img3",
    y: isMobile ? "-100%" : -250,
    start: "bottom bottom",
    end: "top 30%",
  },
  {
    selector: ".about__scene-img4",
    y: isMobile ? "-100%" : -500,
    start: "bottom bottom",
    end: "top 30%",
  },
];

    aboutSceneImgs.forEach(({ selector, y, start, end }) => {
      gsap.to(selector, {
        y: y,
        scrollTrigger: {
          trigger: ".about__scene",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        selector,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: selector,
            start: start,
            end: end,
            scrub: true,
          },
        }
      );
    });
  }
);