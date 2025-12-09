// backgroundEffects.js
export function initEnvironmentEffects() {
  // cloud subtle animation
  gsap.to(".cloud-layer", {
    x: "50px",
    duration: 8,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });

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