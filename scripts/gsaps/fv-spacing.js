gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
  // スマホのアドレスバーで画面の高さが変わると、ScrollTrigger が位置を
  // 計算し直してスクロールが上下にガクつく。
  ScrollTrigger.config({ ignoreMobileResize: true });

  const isTouch = window.matchMedia("(pointer: coarse), (hover: none)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // LINE の上下バーは画面の高さを 25% 以上変えることがある。
  // その変化では ScrollTrigger に位置を計算し直させない。
  if (isTouch) {
    ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
    });
    let viewportWidth = window.innerWidth;
    window.addEventListener("resize", () => {
      if (window.innerWidth === viewportWidth) return;
      viewportWidth = window.innerWidth;
      ScrollTrigger.refresh();
    });
  }

  // タッチ操作ではブラウザ標準のスクロールを使う。Lenis を重ねると指と位置がずれる。
  if (!isTouch && !reduceMotion && typeof Lenis !== "undefined") {
    const lenis = new Lenis();
    // CDN の lenis.min.js は window.lenis に { version } を置く。
    // クリック側から scrollTo できるよう、実体をここに載せる。
    window.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  gsap.matchMedia().add("(min-width: 960px)", () => {
    gsap.to(".fv", {
      paddingTop: 0,
      scrollTrigger: {
        trigger: ".about",
        start: "top bottom",
        end: "top top",
        scrub: 1,
      },
    });

    gsap.to(".fv__container", {
      marginLeft: 0,
      height: "100vh",
      immediateRender: false,
      scrollTrigger: {
        trigger: ".about",
        start: "top bottom",
        end: "top top",
        scrub: 1,
      },
    });
  });
});


