// class Marquee {
//     constructor() {
//         this.marquee = document.querySelector('.marquee');
//         this.track = this.marquee?.querySelector('.marquee__track');
//         this.group = this.track?.querySelector('.marquee__group');

//         if (!this.marquee || !this.track || !this.group) return;

//         this.offset = 0;
//         this.shift = 0;
//         this.last = null;
//         this.frame = 0;

//         // Android Chrome は overflow:clip の中の transform を描画しないことがある。
//         this.marquee.style.overflow = 'hidden';
//         this.track.style.transform = 'none';

//         this.#setupMarquee();
//         this.frame = requestAnimationFrame((time) => this.#tick(time));

//         this.viewportWidth = window.innerWidth;
//         this.onResize = () => {
//             if (window.innerWidth === this.viewportWidth) return;
//             this.viewportWidth = window.innerWidth;
//             this.#setupMarquee();
//         };
//         window.addEventListener('resize', this.onResize);
//         window.addEventListener('load', () => this.#setupMarquee());
//     }

//     #setupMarquee() {
//         this.track.querySelectorAll('.marquee__group:not(:first-child)')
//             .forEach(clone => clone.remove());

//         const groupWidth = this.group.scrollWidth;
//         if (groupWidth <= 0) return;

//         while (this.track.scrollWidth < this.marquee.clientWidth + groupWidth) {
//             const clone = this.group.cloneNode(true);
//             clone.setAttribute('aria-hidden', 'true');
//             this.track.appendChild(clone);
//         }

//         this.shift = groupWidth;
//         this.offset = this.offset % groupWidth;
//     }

//     #tick(now) {
//         this.frame = requestAnimationFrame((time) => this.#tick(time));
//         if (!this.track) return;

//         if (!this.shift) {
//             this.#setupMarquee();
//             if (!this.shift) return;
//         }

//         if (this.last == null) this.last = now;
//         const delta = Math.min(now - this.last, 50);
//         this.last = now;
//         this.offset = (this.offset + (delta / 30000) * this.shift) % this.shift;
//         this.marquee.scrollLeft = this.offset;
//     }

//     play() {}

//     pause() {}

//     destroy() {
//         window.removeEventListener('resize', this.onResize);
//         cancelAnimationFrame(this.frame);
//     }
// }


class Marquee {
    constructor() {
        this.marquee = document.querySelector('.marquee');
        this.track = this.marquee?.querySelector('.marquee__track');
        this.group = this.track?.querySelector('.marquee__group');

        if (!this.marquee || !this.track || !this.group) return;

        this.offset = 0;
        this.shift = 0;
        this.last = null;
        this.frame = null;
        this.isPlaying = false;

        this.marquee.style.overflow = 'hidden';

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

        const groupWidth = this.group.getBoundingClientRect().width;
        if (groupWidth <= 0) return;

        while (this.track.scrollWidth < this.marquee.clientWidth + groupWidth) {
            const clone = this.group.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            this.track.appendChild(clone);
        }

        this.shift = groupWidth;
        this.offset = this.offset % groupWidth;
        this.track.style.transform = `translateX(${-this.offset}px)`;
    }

    #tick(now) {
        if (!this.isPlaying) return;

        if (this.last === null) this.last = now;

        const delta = Math.min(now - this.last, 50);
        this.last = now;

        this.offset = (this.offset + (delta / 30000) * this.shift) % this.shift;

        this.track.style.transform = `translate3d(${-this.offset}px, 0, 0)`;

        this.frame = requestAnimationFrame((time) => this.#tick(time));
    }

    play() {
        if (this.isPlaying || !this.shift) return;

        this.isPlaying = true;
        this.last = null;
        this.frame = requestAnimationFrame((time) => this.#tick(time));
    }

    pause() {
        this.isPlaying = false;
        cancelAnimationFrame(this.frame);
        this.frame = null;
    }

    destroy() {
        this.pause();
        window.removeEventListener('resize', this.onResize);
    }
}

