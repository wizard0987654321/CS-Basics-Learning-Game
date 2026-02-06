// backgroundEffects.js
export function initEnvironmentEffects() {
  // cloud drifting animation — continuous left to right
  gsap.fromTo(".cloud-layer",
    { xPercent: -92 },
    {
      xPercent: 84,
      duration: 80,
      ease: "none",
      repeat: -1
    }
  );

  // sun subtle animation
  // This makes the sun feel dynamic
  gsap.to(".sun-rays", {
    rotation: 360,
    duration: 60,
    repeat: -1,
    ease: "none"
  });

  // increase rays size
  gsap.to(".sun-rays", {
    scale: 1.2,
    duration: 2,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });
}