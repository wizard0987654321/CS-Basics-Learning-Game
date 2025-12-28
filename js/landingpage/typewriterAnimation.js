// typewriter effect for the video title when user reaches 70% of the video section
export function videoTitle() {
    const typeTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: ".video-section",
            start: "top 70%",
            toggleActions: "play none none none"
        }
    });

    typeTimeline.to(".video-title", {
        duration: 4,
        text: "codeChameleon – Dein Coding Abenteuer",
        ease: "none"
    });
}