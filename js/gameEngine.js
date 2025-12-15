// gameEngine.js
import { walkSpeed } from './constants.js';
import { initLevels } from './levelLoader.js';

// State Variables
export let isWalking = false;
let moveTween;
const totalBackgrounds = initLevels(); 
let currentBackground = 0;
const world = document.querySelector(".world-container");
const sprite = document.querySelector("#sprite");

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
  xPercent: -101.75 * (14 / 15),
  ease: "steps(14)",
  duration: 1.5,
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
  let currentX = gsap.getProperty(sprite, "x");
  let distance = Math.abs(targetX - currentX);
  let duration = distance / walkSpeed;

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

function nextRoom() {
  currentBackground++;
  switchBackground();

  // Teleport Sprite to LEFT side (entering new room)
  // We place him at 55px so he does not immediately trigger "prevRoom"
  gsap.set(sprite, { x: 25 });

  // Resume walking automatically into the new room
  resetMovement("right");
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

function switchBackground() {
  // Instantly shift the huge world container
  // Room 0 = 0vw, Room 1 = -100vw, Room 2 = -200vw, etc.
  gsap.set(world, { x: -(currentBackground * 100) + "vw" });
}

function resetMovement(direction) {
  // Because we teleported the sprite, the old tween is invalid.
  // We kill it and start a fresh walk command from the new position.
  if (moveTween) moveTween.kill();
  isWalking = false; // Reset flag momentarily to allow startWalking to fire
  startWalking(direction);
}