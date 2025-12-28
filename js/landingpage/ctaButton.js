export function ctaButton() {
    const ctaBtn = document.querySelector(".cta");

    ctaBtn.addEventListener("mousemove", (e) => {
        // getBoundingClientRect to get the position and size of the button
        const rect = ctaBtn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        // with gsap animating button movement
        gsap.to(ctaBtn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    // return to its origina position when mouse leaves
    ctaBtn.addEventListener("mouseleave", () => {
        gsap.to(ctaBtn, { x: 0, y: 0, duration: 0.5, ease: "power2.out" });
    });

    // open game.html in a new tab when clicked
    ctaBtn.addEventListener("click", () => {
        window.open("game.html", "_blank");
    });
}