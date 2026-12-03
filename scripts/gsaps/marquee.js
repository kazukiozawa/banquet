class Marquee {
    constructor() {
        this.marquee = document.querySelector('.marquee');
        this.track = this.marquee?.querySelector('.marquee__track');
        this.group = this.track?.querySelector('.marquee__group');

        if (!this.marquee || !this.track || !this.group) return;

        this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.playing = false;
        this.shift = 0;
        this.animation = null;

        this.#setupMarquee();
        this.viewportWidth = window.innerWidth;
        this.onResize = () => {
            if (window.innerWidth === this.viewportWidth) return;
            this.viewportWidth = window.innerWidth;
            this.#setupMarquee();
        };
        window.addEventListener('resize', this.onResize);
    }

    #setupMarquee() {
        this.animation?.cancel();
        this.animation = null;

        this.track.querySelectorAll('.marquee__group:not(:first-child)')
            .forEach(clone => clone.remove());

        // iOS は最初から paused の CSS アニメーションを、あとから running にしても動かさない。
        // CSS 変数を使った keyframes も距離 0 のまま固まることがある。
        this.track.style.animation = 'none';
        this.track.style.transform = 'none';

        const groupWidth = this.group.getBoundingClientRect().width;
        if (groupWidth <= 0) return;

        while (this.track.scrollWidth < this.marquee.clientWidth + groupWidth) {
            const clone = this.group.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            this.track.appendChild(clone);
        }

        this.shift = groupWidth;
        this.track.style.setProperty('--marquee-shift', `${groupWidth}px`);

        if (this.playing) this.#start();
    }

    #start() {
        if (!this.track || !this.shift || this.reduceMotion) return;

        this.animation?.cancel();
        this.animation = this.track.animate(
            [
                { transform: 'translate3d(0, 0, 0)' },
                { transform: `translate3d(${-this.shift}px, 0, 0)` },
            ],
            {
                duration: 30000,
                iterations: Infinity,
                easing: 'linear',
            }
        );
    }

    play() {
        if (this.reduceMotion) return;
        this.playing = true;
        if (!this.shift) this.#setupMarquee();
        if (!this.animation) this.#start();
        else this.animation.play();
    }

    pause() {
        this.playing = false;
        this.animation?.pause();
    }

    destroy() {
        window.removeEventListener('resize', this.onResize);
        this.animation?.cancel();
    }
}
