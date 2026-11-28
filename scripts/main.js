class Main {

    #observers = [];

    constructor() {
        this.header = document.querySelector('.header');
        this.sides = document.querySelectorAll('.side');
        this.fv = document.querySelector('.fv');
        this.about = document.querySelector(".about");
        this.menu = document.querySelector(".menu");
        this.reserve = document.querySelector(".reserve");
        this.reserveInner = document.querySelector(".reserve__inner");
        this.menuIntro = document.querySelector(".menu__intro");
        this.#init();
        this.marquee = new Marquee();

        // this.#initMarquee();
        this.#scrollInit();
    }

    #init() {
        // new MobileMenu;
        // Pace.on('done', this.#scrollInit.bind(this));
    }

    destroy() {
        this.#observers.forEach(so => so.destroy());
        this.marquee.destroy();
    }

    #scrollInit() {
        this.#observers.push(
            // new ScrollObserver('#bg-inside', this.#slowBackground.bind(this), { once: false }),
            // new ScrollObserver('.about', this.#inviewAnimation, {rootMargin: "-15%"}),
            // new ScrollObserver('.main-title', this.#textAnimation, {rootMargin: "-20%"}),
            // new ScrollObserver('.vision__row', this.#visionAnimation , {rootMargin: "-20%", once: true}),
            // new ScrollObserver('.marquee .reserve-trigger', this.#reserveAnimation.bind(this), { rootMargin: "0px 0px 50% 0px",}),
            new ScrollObserver('.footer .reserve-trigger', this.#reserveAnimation.bind(this), { rootMargin: "-20% 0px -20% 0px",}),
            new ScrollObserver('.nav-trigger', this.#navAnimation.bind(this), { once: false }),
            new ScrollObserver('.main-title__line', this.#aboutLineAnimation),
            new ScrollObserver('.marquee', this.#marqueeAnimation.bind(this), { once: false }),
            new ScrollObserver('.menu', this.#reserveON.bind(this), { once: false }),
            new ScrollObserver('.about', this.#reserveOff.bind(this), { once: false }),
            new ScrollObserver('.menu__descript', this.#menuImgAnimation.bind(this), { rootMargin: "0px 0px -20% 0px"}),
        )
        this.#aboutLineAnimation();


    }

    #slowBackground(el, inview) {

        if (inview) {
            this.bs.addSlow();
        } else {
            this.bs.removeSlow();
        }
    }

    #toggleSlideAnimation(el, inview) {
        if (inview) {
            // this.hero.start();
        } else {
            // this.hero.stop();
        }
    }



    #textAnimation(el, inview) {
        if (inview) {
            const ta = new TweenTextAnimation(el);
            ta.animate();
        }
    }
    #visionAnimation(el, inview) {
        if (inview) {
            const va = new TestTextAnimation(el);
            // ta.typeAnimate();
            // ta.typeAnimate();
            va.animate();
        }
    }


    #sideAnimation(el, inview) {
        if (inview) {
            this.sides.forEach(side => side.classList.add('inview'));
        } else {
            this.sides.forEach(side => side.classList.remove('inview'));
        }
    }

    #inviewAnimation(el, inview) {
        if (inview) {
            el.classList.add('inview');
        } else {
            el.classList.remove('inview');
        }
    }

    #aboutLineAnimation(el, inview) {
        if (inview) {
            gsap.to(el, {
                '--mask-position': '100%',
                duration: .6,
                ease: 'power2.out',

                scrollTrigger: {
                    trigger: '.about',
                    start: 'top 20%',
                }
            });
        }

    }

    #navAnimation(el, inview) {
        if (inview) {
            this.header.classList.remove('triggered');
            this.fv.classList.remove('triggered');
        } else {
            this.header.classList.add('triggered');
            this.fv.classList.add('triggered');
        }
    }

    #marqueeAnimation(el, inview) {
        if (inview) {
            this.marquee.play();
        } else {
            this.marquee.pause();
        }
    }

    #reserveON(el, inview) {
        if (inview) {
            this.reserve.classList.add("inview"); 
        }
    }

    #reserveOff(el, inview) {
        if (inview) {
            this.reserve.classList.remove("inview");
        }
    }

    #reserveAnimation(el ,inview){
        if(inview && !this.reserveInner.classList.contains("inview")){
            this.reserveInner.classList.add("inview");
        }
    }

    #menuImgAnimation(el, inview) {
        if (inview) {
            this.menuIntro.classList.add("inview");
        }
    }
}
    const main = new Main;