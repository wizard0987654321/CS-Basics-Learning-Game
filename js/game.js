gsap.registerPlugin(GSDevTools);

// ================== ANIMATIONEN ==================

// Lauf-Animation (Sprite-Sheet)
let walk = gsap.to("#sprite .walkImage", {
  xPercent: -101 + 100 / 23,
  ease: "steps(22)",
  duration: 1.5,
  repeat: -1,
  paused: true
});

let staticAnimation = gsap.to(".staticImage", {
  xPercent: -101.75 * (14 / 15),
  ease: "steps(14)",
  duration: 1.5,
  repeat: -1,
  paused: true
});

// Bewegung über den Bildschirm
let moveTween;
let isWalking = false;

// Idle nach 5 Sekunden
let idleTimer = gsap.delayedCall(5, goIdle);

// =============== FUNKTIONEN FÜR BEWEGUNG ===============

function startWalking(direction) {
  isWalking = true;

  idleTimer.pause();
  staticAnimation.pause();

  gsap.set(".staticImage", { display: "none" });
  gsap.set(".walkImage", { display: "block" });

  walk.play();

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
  gsap.set(".walkImage", { display: "none" });
  gsap.set(".staticImage", { display: "block" });

  staticAnimation.play();
}
