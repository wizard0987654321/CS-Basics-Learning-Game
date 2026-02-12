// easy gsap floating animation for social media icons

export function showSocials() {
    gsap.to(".float", {
        y: -10,
        x: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        duration: 2.5,
        stagger: {
            each: 0.6,
            from: "start"
        }
    });
}