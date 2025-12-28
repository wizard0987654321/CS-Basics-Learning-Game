// 3 layers placed on each other

export function parallaxScroll() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".parallax-container",
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true
        }
    });

    // sky (bg) moves normally, mountains (mid) move a bit slower, trees (fg) move the slowest
    tl.to(".layer-bg", { yPercent: 0, ease: "none" }, 0);
    tl.to(".layer-mid", { yPercent: -5, ease: "none" }, 0);
    tl.to(".layer-fg", { yPercent: -20, ease: "none" }, 0);
}