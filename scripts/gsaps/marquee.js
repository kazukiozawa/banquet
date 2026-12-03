class Marquee {
    constructor() {
        this.marquee = document.querySelector('.marquee');
        this.track = this.marquee?.querySelector('.marquee__track');
        this.group = this.track?.querySelector('.marquee__group');

        if (!this.marquee || !this.track || !this.group) return;

        this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.offset = 0;
        this.shift = 0;
        this.last = null;
        this.frame = 0;

        this.#setupMarquee();
        if (!this.reduceMotion) {
            this.frame = requestAnimationFrame((time) => this.#tick(time));
        }

        this.viewportWidth = window.innerWidth;
        this.onResize = () => {
            if (window.innerWidth === this.viewportWidth) return;
            this.viewportWidth = window.innerWidth;
            this.#setupMarquee();
        };
        window.addEventListener('resize', this.onResize);
        window.addEventListener('load', () => this.#setupMarquee());
    }

    #setupMarquee() {
        this.track.querySelectorAll('.marquee__group:not(:first-child)')
            .forEach(clone => clone.remove());

        const groupWidth = this.group.offsetWidth;
        if (groupWidth <= 0) return;

        while (this.track.scrollWidth < this.marquee.clientWidth + groupWidth) {
            const clone = this.group.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            this.track.appendChild(clone);
        }

        this.shift = groupWidth;
        this.offset = this.offset % groupWidth;
    }

    #tick(now) {
        this.frame = requestAnimationFrame((time) => this.#tick(time));
        if (this.reduceMotion || !this.track) return;

        if (!this.shift) {
            this.#setupMarquee();
            if (!this.shift) return;
        }

        const rect = this.marquee.getBoundingClientRect();
        const nearScreen = rect.bottom > -100 && rect.top < window.innerHeight + 100;
        if (!nearScreen) {
            this.last = null;
            return;
        }

        if (this.last == null) this.last = now;
        const delta = now - this.last;
        this.last = now;
        this.offset = (this.offset + (delta / 30000) * this.shift) % this.shift;
        this.track.style.transform = `translate3d(${-this.offset}px, 0, 0)`;
    }

    play() {}

    pause() {}

    destroy() {
        window.removeEventListener('resize', this.onResize);
        cancelAnimationFrame(this.frame);
    }
}
