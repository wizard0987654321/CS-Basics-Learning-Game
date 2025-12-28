export function characterSlider() {
    const cards = document.querySelectorAll(".card");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    let currentIndex = 0;

    function updateSlider() {
        // for every updateSlider call variables recalculated
        cards.forEach((card, index) => {
            // offset makes sure that cards are being positioned dynamically
            // offset always depends on the index that is active right now and index of the card
            let offset = index - currentIndex;
            let xTranslation = offset * 150;
            let zTranslation = Math.abs(offset) * -200;
            let rotationY = offset * -35;
            let opacity = Math.abs(offset) > 2 ? 0 : 1;

            gsap.to(card, {
                x: xTranslation,
                z: zTranslation,
                rotationY: rotationY,
                opacity: opacity,
                duration: 0.8,
                ease: "power2.out",
                zIndex: 10 - Math.abs(offset),
                filter: `blur(${Math.abs(offset) * 2}px)`
            });
        });
    }

    // call updateSlider on button clicks
    nextBtn.addEventListener("click", () => {
        if (currentIndex < cards.length - 1) {
            currentIndex++;
            updateSlider();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });

    updateSlider();
}