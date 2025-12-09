// main.js
import { initEnvironmentEffects } from './backgroundEffects.js';
import { startWalking, stopWalking } from './gameEngine.js';

// variables, setup
gsap.registerPlugin(GSDevTools, ScrollTrigger);

// Initialize background effects
initEnvironmentEffects();

// handlers for keyboard input
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    startWalking("right");
  } else if (e.key === "ArrowLeft") {
    startWalking("left");
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    stopWalking();
  }
});