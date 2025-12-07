// variables, setup
gsap.registerPlugin(GSDevTools, ScrollTrigger);

const totalLevels = 4;
let currentLevel = 0; 
let isWalking = false;
let moveTween; 
const sprite = "#sprite";
const world = ".world-container";
const walkSpeed = 150; 

//walking animation 
let walk = gsap.to("#sprite .walkImage", {
  xPercent: -101 + (100/23), 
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
let idleTimer = gsap.delayedCall(5, goIdle);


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


function startWalking(direction) {
  // If already walking in that direction, do nothing
  if (isWalking) return; 
  isWalking = true;

  // STOP IDLE
  idleTimer.pause();
  staticAnimation.pause();
  
  // SWITCH VISIBILITY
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

function stopWalking() {
  isWalking = false;
  walk.pause(); // Stop legs
  if (moveTween) moveTween.kill(); // Stop moving across screen
  
  // Start countdown to idle animation
  idleTimer.restart(true);
}

function goIdle() {
  // Only play idle if we are NOT walking
  if(!isWalking){
    
    // 1. Force the image to be visible
    gsap.set(".walkImage", { display: "none" });
    gsap.set(".staticImage", { display: "block" });

    // 2. Play the animation
    staticAnimation.play();
  }
}


// background switching logic

function checkRoomSwitch() {
  let spriteX = gsap.getProperty(sprite, "x");
  let viewportWidth = window.innerWidth;
  let edgeBuffer = 50; // Distance from edge to trigger switch

  // right edge
  if (spriteX >= viewportWidth - edgeBuffer) {
    if (currentLevel < totalLevels - 1) {
      nextRoom();
    } else {
      // End of game world reached
      stopWalking();
    }
  } 
  
  // left edge
  else if (spriteX <= edgeBuffer) {
    if (currentLevel > 0) {
      prevRoom();
    } else {
      // Start of game world reached
      stopWalking();
    }
  }
}

function nextRoom() {
  currentLevel++;
  switchBackground();
  
  // Teleport Sprite to LEFT side (entering new room)
  // We place him at 30px so he doesn't immediately trigger "prevRoom"
  gsap.set(sprite, { x: 55 }); 
  
  // Resume walking automatically into the new room
  resetMovement("right");
}

function prevRoom() {
  currentLevel--;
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
  gsap.set(world, { x: -(currentLevel * 100) + "vw" });
}

function resetMovement(direction) {
  // Because we teleported the sprite, the old tween is invalid.
  // We kill it and start a fresh walk command from the new position.
  if(moveTween) moveTween.kill();
  isWalking = false; // Reset flag momentarily to allow startWalking to fire
  startWalking(direction);
}


// cloud subtle animation
gsap.to(".cloud-layer", {
  x: "50px", 
  duration: 8,
  ease: "sine.inOut",
  yoyo: true, 
  repeat: -1 
});

// 1. ROTATE THE RAYS
// This makes the sun feel dynamic
gsap.to(".sun-rays", {
  rotation: 360,
  duration: 60,       // Very slow spin
  repeat: -1,
  ease: "none"
});

// 2. PULSE THE RAYS (In and Out)
// Because we used an SVG file, this will stay sharp when it grows!
gsap.to(".sun-rays", {
  scale: 1.2,         // Grow 20%
  duration: 2,
  yoyo: true,         // Go back down
  repeat: -1,
  ease: "sine.inOut"  // Smooth breathing motion
});



