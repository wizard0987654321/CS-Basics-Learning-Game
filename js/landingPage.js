// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);


gsap.fromTo("#main-logo", 
  { 
    y: -600,    // Start 600px above its natural position
    opacity: 0, 
    scale: 0.8  // Slightly smaller while falling
  }, 
  { 
    duration: 1.8, 
    y: 0,       // End at its natural center
    opacity: 1, 
    scale: 1, 
    ease: "bounce.out", // The magic "falling bounce" effect
    delay: 0.5 
  }
);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".parallax-container",
    start: "top top",    // Start when the top of the container hits the top of the viewport
    end: "bottom top",   // End when the bottom of the container hits the top of the viewport
    scrub: true,         // Smoothly links scroll position to animation
    pin: true            // Keeps the section stuck while layers move
  }
});

// Layer 1: Moves slightly down (slower)
tl.to(".layer-bg", { yPercent: 10, ease: "none" }, 0);

// Layer 2: Moves a bit more (medium)
tl.to(".layer-mid", { yPercent: -5, ease: "none" }, 0);

// Layer 3: Moves the most (fastest foreground)
tl.to(".layer-fg", { yPercent: -15, ease: "none" }, 0);

