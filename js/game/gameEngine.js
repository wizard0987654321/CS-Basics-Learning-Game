// gameEngine.js
import { walkSpeed } from './constants.js';
import { initLevels } from './levelLoader.js';
import { levelsConfig } from './levels.js';
import { resetGrayscale } from './colorManager.js';

// State Variables
export let isWalking = false;
let moveTween;
const totalBackgrounds = initLevels(); 
let currentBackground = 0;
const world = document.querySelector(".world-container");
const sprite = document.querySelector("#sprite");

// Initialize sprite position on game start
gsap.set(sprite, { x: 100 });

//walking animation 
let walk = gsap.to("#sprite .walkImage", {
  xPercent: -101 + (100 / 23),
  ease: "steps(22)",
  duration: 1.5,
  repeat: -1,
  paused: true
});

//static animation 
let staticAnimation = gsap.to(".staticImage", {
  xPercent: -101.014 + (100 / 23),
  ease: "steps(22)",
  duration: 1.8,
  repeat: -1,
  paused: true
});



// timer for static animation
// Note: We define goIdle below, but JS functions are hoisted, so this is safe.
let idleTimer = gsap.delayedCall(5, goIdle);

// --- EXPORTED FUNCTIONS (Used by main.js) ---

export function startWalking(direction) {
  // If already walking in that direction, do nothing
  if (isWalking) return;
  isWalking = true;

  // Ensure sprite has initial position if not set
  let currentX = gsap.getProperty(sprite, "x");
  if (currentX === 0 || isNaN(currentX)) {
    gsap.set(sprite, { x: 100 });
    currentX = 100;
  }

  // STOP static animation and timer
  idleTimer.pause();
  staticAnimation.pause();

  // switch visibility
  gsap.set(".staticImage", { display: "none" });
  gsap.set(".walkImage", { display: "block" });

  // start walk animation
  walk.play();

  // Determine Destination
  const viewportWidth = window.innerWidth;
  let targetX;

  if (direction === "right") {
    gsap.set(sprite, { scaleX: 1 }); // Face Right
    targetX = viewportWidth; // Target is right edge of screen
  } else {
    gsap.set(sprite, { scaleX: -1 }); // Face Left
    targetX = 0; // Target is left edge of screen
  }

  // Calculate Duration based on Speed (Time = Distance / Speed)
  // This ensures he walks at a constant speed regardless of where he starts
  // When we have constant duration, sometimes character walks very fast or slow
  let distance = Math.abs(targetX - currentX);
  let duration = distance / walkSpeed ;

  // Move the Character across the screen
  moveTween = gsap.to(sprite, {
    x: targetX,
    duration: duration,
    ease: "none",
    // Checks every single frame if we hit the edge
    onUpdate: checkRoomSwitch
  });
}

export function stopWalking() {
  isWalking = false;
  walk.pause(); // Stop legs
  if (moveTween) moveTween.kill(); // Stop moving across screen

  // Start countdown to static animation
  idleTimer.restart(true);
}

// --- INTERNAL FUNCTIONS (Helper logic) ---

function goIdle() {
  // Only play idle if we are notwalking
  if (!isWalking) {

    // switch visibility
    gsap.set(".walkImage", { display: "none" });
    gsap.set(".staticImage", { display: "block" });

    // play static animation
    staticAnimation.play();
  }
}

// background switching logic

export function teleportToLevel(index) {
    // 1. Update the state
    currentBackground = index;

    // 2. Stop any current movement
    stopWalking();

    // 3. Move the world container
    switchBackground();

    // 4. Place the sprite at the start of the new room
    gsap.set(sprite, { x: 100 });
    
    // 5. Reset grayscale for safety (if jumping between worlds)
    // You might want to logic-check if it's a world start
    if (index % 4 === 0) {
        // Optional: call your resetGrayscale() here if you want 
        // jumping to reset color progress
    }
}

function checkRoomSwitch() {
  let spriteX = gsap.getProperty(sprite, "x");
  let viewportWidth = window.innerWidth;
  let edgeBuffer = 20;
  

  // Right edge
  if (spriteX >= viewportWidth - edgeBuffer) {
    // We use the dynamic variable totalBackgrounds here
    if (currentBackground < totalBackgrounds - 1) {
      nextRoom();
    } else {
      stopWalking();
    }
  }

  // Left edge
  else if (spriteX <= edgeBuffer) {
    if (currentBackground > 0) {
      prevRoom();
    } else {
      stopWalking();
    }
  }
}

const gateOverlay = document.getElementById('gateOverlay');
const closeGateBtn = document.getElementById('closeGateBtn');

// Overlay schließen
closeGateBtn.addEventListener('click', () => {
  gateOverlay.style.display = 'none';
});

function nextRoom() {
  // 1. Check if we are at the end of a block of 4 (Room index 3, 7, etc.)
  // We use (currentBackground + 1) because room 1.4 is index 3.
  const isFourthRoom = (currentBackground + 1) % 4 === 0;

  if (isFourthRoom) {
    // 2. Determine which 4 levels to check
    // For room 1.4 (index 3), check indexes 0, 1, 2, 3
    const startIdx = currentBackground - 3;
    const currentBlock = levelsConfig.slice(startIdx, currentBackground + 1);
    
    // 3. Verify all levels in this block are completed
    const allRestored = currentBlock.every(level => level.completed === true);

    if (!allRestored) {
     // console.log("Gate Locked: Restore all colors in this world first!");
      
      // Stop the player and bounce them back slightly so they don't get stuck on the edge
      stopWalking();
      gsap.to(sprite, { x: "-=50", duration: 0.5 }); 
      
      gateOverlay.style.display = 'flex';
      return; // EXIT FUNCTION: Character cannot move to next room
    }

    resetGrayscale();
  }

  // 4. Normal movement logic if check passes
  if (currentBackground < levelsConfig.length - 1) {
    currentBackground++;
    switchBackground();
    gsap.set(sprite, { x: 45 });
    resetMovement("right");
  } else {
    stopWalking(); // End of the whole game
  }
}

function prevRoom() {
  currentBackground--;
  switchBackground();

  // Teleport Sprite to RIGHT side (entering previous room)
  // We place him at Width - 80px so he fits
  gsap.set(sprite, { x: window.innerWidth - 100 });

  // Resume walking automatically into the new room
  resetMovement("left");
}

function updateLevelIndicator() {
  const indicator = document.getElementById('level-indicator');
  if (indicator) {
    const levelNumber = Math.floor(currentBackground / 4) + 1;
    indicator.innerText = `Level ${levelNumber}`;
  }
}

function switchBackground() {
  // Instantly shift the huge world container
  // Room 0 = 0vw, Room 1 = -100vw, Room 2 = -200vw, etc.
  gsap.set(world, { x: -(currentBackground * 100) + "vw" });
  
  updateLevelIndicator();
}

function resetMovement(direction) {
  // Because we teleported the sprite, the old tween is invalid.
  // We kill it and start a fresh walk command from the new position.
  if (moveTween) moveTween.kill();
  isWalking = false; // Reset flag momentarily to allow startWalking to fire
  startWalking(direction);
}