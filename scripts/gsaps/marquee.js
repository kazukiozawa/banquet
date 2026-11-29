class Marquee {
    constructor() {
        this.marquee = document.querySelector('.marquee');
        this.track = this.marquee?.querySelector('.marquee__track');
        this.group = this.track?.querySelector('.marquee__group');

        if (!this.marquee || !this.track || !this.group) return;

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
        this.track.querySelectorAll('.marquee__group:not(:first-child)')
            .forEach(clone => clone.remove());

        this.track.style.animation = 'none';
        this.track.style.transform = 'none';

        const groupWidth = this.group.getBoundingClientRect().width;
        if (groupWidth <= 0) return;

        while (this.track.scrollWidth < this.marquee.clientWidth + groupWidth) {
            const clone = this.group.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            this.track.appendChild(clone);
        }

        this.track.style.setProperty('--marquee-shift', `${groupWidth}px`);
        this.track.style.animation = '';
        this.track.style.transform = '';
    }

    play() {
        this.track?.style.setProperty('animation-play-state', 'running');
    }

    pause() {
        this.track?.style.setProperty('animation-play-state', 'paused');
    }

    destroy() {
        window.removeEventListener('resize', this.onResize);
        this.track?.style.removeProperty('animation-play-state');
    }
}