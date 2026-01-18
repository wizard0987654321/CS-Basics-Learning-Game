// main.js
import { initEnvironmentEffects } from './backgroundEffects.js';
// 1. Added teleportToLevel here
import { startWalking, stopWalking, isWalking, teleportToLevel } from './gameEngine.js';

gsap.registerPlugin(GSDevTools, ScrollTrigger);

// Initialize background effects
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

btnLeft.addEventListener("mousedown", () => startWalking("left"));
btnLeft.addEventListener("touchstart", (e) => { e.preventDefault(); startWalking("left"); });

btnRight.addEventListener("mousedown", () => startWalking("right"));
btnRight.addEventListener("touchstart", (e) => { e.preventDefault(); startWalking("right"); });

window.addEventListener("mouseup", stopWalking);
window.addEventListener("touchend", stopWalking);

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