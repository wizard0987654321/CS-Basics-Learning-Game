// main.js
import { initEnvironmentEffects } from './backgroundEffects.js';
import { startWalking, stopWalking, isWalking, teleportToLevel } from './gameEngine.js';
import './gameManager.js';

gsap.registerPlugin(GSDevTools, ScrollTrigger);

initEnvironmentEffects();

// --- KEYBOARD CONTROLS ---
window.addEventListener("keydown", (e) => {
  if (isWalking) return; // Prevent spamming key presses
  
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

// --- TOUCH/BUTTON CONTROLS ---
const btnUp = document.querySelector(".dpad-btn.up");
const btnDown = document.querySelector(".dpad-btn.down");
const btnLeft = document.querySelector(".dpad-btn.left");
const btnRight = document.querySelector(".dpad-btn.right");

// Improved D-pad event handling with proper stop prevention
btnLeft.addEventListener("mousedown", (e) => {
  e.preventDefault();
  startWalking("left");
});
btnLeft.addEventListener("touchstart", (e) => {
  e.preventDefault();
  startWalking("left");
});

btnRight.addEventListener("mousedown", (e) => {
  e.preventDefault();
  startWalking("right");
});
btnRight.addEventListener("touchstart", (e) => {
  e.preventDefault();
  startWalking("right");
});

// Only stop walking when leaving the button, not global mouseup
btnLeft.addEventListener("mouseup", (e) => {
  e.preventDefault();
  stopWalking();
});
btnLeft.addEventListener("mouseleave", (e) => {
  e.preventDefault();
  stopWalking();
});
btnLeft.addEventListener("touchend", (e) => {
  e.preventDefault();
  stopWalking();
});

btnRight.addEventListener("mouseup", (e) => {
  e.preventDefault();
  stopWalking();
});
btnRight.addEventListener("mouseleave", (e) => {
  e.preventDefault();
  stopWalking();
});
btnRight.addEventListener("touchend", (e) => {
  e.preventDefault();
  stopWalking();
});

// Up/Down placeholders
if(btnUp) {
    btnUp.addEventListener("mousedown", () => console.log("up clicked"));
    btnUp.addEventListener("touchstart", (e) => { e.preventDefault(); console.log("up clicked"); });
}
if(btnDown) {
    btnDown.addEventListener("mousedown", () => console.log("down clicked"));
    btnDown.addEventListener("touchstart", (e) => { e.preventDefault(); console.log("down clicked"); });
}


// --- 2. NEW LOGIC: LINKING TO LANDING PAGE ---
function checkUrlForLevelJump() {
  const params = new URLSearchParams(window.location.search);
  const startLevel = params.get('startLevel');

  if (startLevel) {
    const levelIndex = parseInt(startLevel, 10);
    
    // 100ms delay ensures gameEngine has finished initializing levels
    setTimeout(() => {
        teleportToLevel(levelIndex*4);
    }, 100);
  }
}

window.addEventListener("load", checkUrlForLevelJump);