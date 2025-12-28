// gsap logo jump from above, also minor change in opacity and scale

export function logoJump() {
    gsap.fromTo("#main-logo",
        {
            y: -600,
            opacity: 0,
            scale: 0.8
        },
        {
            duration: 1.8,
            y: 0,
            opacity: 1,
            scale: 1,
            ease: "bounce.out",
            delay: 0.5
        }
    );
}
