// 2 animations, for world positioned left and another for the right
// same logic, different directions

export function presentWorlds() {
  const tlRight = gsap.timeline({
    scrollTrigger: {
      trigger: ".world-right",
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });

  tlRight.from(".world-right .image-container", { x: 100, opacity: 0, duration: 1, ease: "power2.out" })
    .from(".world-right .world-title", { x: 50, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
    .from(".world-right .world-description", { x: 30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6");

  const tlLeft = gsap.timeline({
    scrollTrigger: {
      trigger: ".world-left",
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });

  tlLeft.from(".world-left .image-container", { x: -100, opacity: 0, duration: 1, ease: "power2.out" })
    .from(".world-left .world-title", { x: -50, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
    .from(".world-left .world-description", { x: -30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6");
}