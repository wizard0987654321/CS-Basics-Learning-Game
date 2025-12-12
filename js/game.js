// main.js
import { initEnvironmentEffects } from './backgroundEffects.js';
import { startWalking, stopWalking, isWalking } from './gameEngine.js';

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

// Keyboard controls 
window.addEventListener("keydown", (e) => {
    if (isWalking) return;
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

const btnUp = document.querySelector(".dpad-btn.up");
const btnDown = document.querySelector(".dpad-btn.down");
const btnLeft = document.querySelector(".dpad-btn.left");
const btnRight = document.querySelector(".dpad-btn.right");

// Button Walking logic
btnLeft.addEventListener("mousedown", () => startWalking("left"));
btnLeft.addEventListener("touchstart", (e) => { e.preventDefault(); startWalking("left"); });

btnRight.addEventListener("mousedown", () => startWalking("right"));
btnRight.addEventListener("touchstart", (e) => { e.preventDefault(); startWalking("right"); });

window.addEventListener("mouseup", stopWalking);
window.addEventListener("touchend", stopWalking);

// up and down buttons for the future
btnUp.addEventListener("mousedown", () => console.log("up clicked"));
btnUp.addEventListener("touchstart", (e) => { e.preventDefault(); console.log("up clicked"); });

btnDown.addEventListener("mousedown", () => console.log("down clicked"));
btnDown.addEventListener("touchstart", (e) => { e.preventDefault(); console.log("down clicked"); });