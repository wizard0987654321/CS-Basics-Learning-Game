gsap.registerPlugin(GSDevTools);

// walk animation, paused so that chameleon does not start walking immediately after page is loaded
let walk = gsap.to("#sprite .walkImage", {
  xPercent: -101 + (100/23), 
  ease: "steps(22)",           
  duration: 1.5,
  repeat: -1,
  paused: true 
});

let staticAnimation = gsap.to("#sprite .staticImage", {
  // THE MATH: -100% * (TotalFrames - 1) / TotalFrames
  // -100 * 14 / 15 = -93.33333...
  xPercent: -100 * 14 / 15,
  
  // Steps must be exactly (TotalFrames - 1)
  ease: "steps(14)", 
  
  // DURATION:
  // 15 frames in 1 second = 15 FPS (can look choppy).
  // 15 frames in 0.6 second = 25 FPS (looks like a cartoon/movie).
  duration: 1, 
  
  repeat: -1,
  paused: true
});

// For a movement later
let moveTween;
let isWalking = false;

//for static animation, after 5 seconds of not doing anthing, will be called
let idleTimer = gsap.delayedCall(5, goIdle);

//starting to walk, left or right as a parameter
window.addEventListener("keydown", (e) => {
  
  //if already walking, immediately return, so that walk animation does not run again
  if (isWalking) return;

  if (e.key === "ArrowRight") {
    startWalking("right");
  } else if (e.key === "ArrowLeft") {
    startWalking("left");
  }
});

// 4. ending to walk, if key released, walking stopped
window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    stopWalking();
  }
});

//walk function for left and right, same walk, different direction with scaleX
function startWalking(direction) {
  isWalking = true;

  idleTimer.pause(); // Stop counting down!
  staticAnimation.pause();
  
  gsap.set(".staticImage", { display: "none" }); // Hide Idle
  gsap.set(".walkImage", { display: "block" }); // Show Walk

  walk.play(); // Start walk animation

  if (direction === "right") {
    gsap.set("#sprite", { scaleX: 1 }); 
    
    moveTween = gsap.to("#sprite", {
      x: "90vw", 
      duration: 5, 
      ease: "none"
    });

  } else if (direction === "left") {
    gsap.set("#sprite", { scaleX: -1 }); 
    
    moveTween = gsap.to("#sprite", {
      x: "0vw", 
      duration: 5, 
      ease: "none"
    });
  }
}

function stopWalking() {
  isWalking = false;
  walk.pause(); 
  if (moveTween) moveTween.kill(); 

  idleTimer.restart(true);
}

function goIdle() {
  gsap.set(".walkImage", { display: "none" }); // Hide Walk
  gsap.set(".staticImage", { display: "block" }); // Show Idle
  
  staticAnimation.play();
}