// js/tutorialLogic.js

window.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("tutorialOverlay");
  const nextBtn = document.getElementById("tutorialNext");
  const closeBtn = document.getElementById("tutorialClose");

  const hearts = document.querySelectorAll(".heart");
  // Select code parts safely
  const parts = {
    init: document.querySelector(".code-part.init"),
    cond: document.querySelector(".code-part.cond"),
    step: document.querySelector(".code-part.step"),
    body: document.querySelector(".code-part.body")
  };
  const exps = {
    init: document.querySelector(".exp-init"),
    cond: document.querySelector(".exp-cond"),
    step: document.querySelector(".exp-step"),
    body: document.querySelector(".exp-body")
  };

  let currentStep = 0;
  let loopIndex = 0;

  function resetHighlights() {
    document.querySelectorAll(".code-part, .explanation-list li")
      .forEach(el => el.classList.remove("highlight"));
  }

  function showStep(step) {
    resetHighlights();
    switch (step) {
      case 0:
        gsap.fromTo(".tutorial-card", { scale: 0.8, opacity: 0 }, {
          scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)"
        });
        break;
      case 1:
        parts.init?.classList.add("highlight");
        exps.init?.classList.add("highlight");
        break;
      case 2:
        parts.cond?.classList.add("highlight");
        exps.cond?.classList.add("highlight");
        break;
      case 3:
        parts.step?.classList.add("highlight");
        exps.step?.classList.add("highlight");
        break;
      case 4:
        parts.body?.classList.add("highlight");
        exps.body?.classList.add("highlight");
        break;
      case 5:
        runLoopDemo();
        break;
      default:
        closeTutorial();
    }
  }

  function runLoopDemo() {
    loopIndex = 0;
    hearts.forEach(h => h.classList.remove("active"));

    function stepLoop() {
      if (loopIndex >= 3) return;
      const h = hearts[loopIndex];
      if (h) {
        gsap.fromTo(h, 
          { scale: 0.5, opacity: 0.3 }, 
          { scale: 1, opacity: 1, duration: 0.4, onStart: () => h.classList.add("active") }
        );
      }
      loopIndex++;
      if (loopIndex < 3) setTimeout(stepLoop, 500);
    }
    stepLoop();
  }

  function openTutorial() {
    overlay.style.display = "flex";
    currentStep = 0;
    showStep(0);
  }

  function closeTutorial() {
    overlay.style.display = "none";
  }

  // --- STANDARD EVENT LISTENERS ---
  if (nextBtn) nextBtn.addEventListener("click", () => {
    currentStep++;
    showStep(currentStep);
  });

  if (closeBtn) closeBtn.addEventListener("click", closeTutorial);

  // --- DYNAMIC EVENT LISTENER (The Fix) ---
  // We listen to the whole document. If the target clicked is #btnA, we trigger the code.
  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "btnA") {
      e.preventDefault();
      // Optional: Force z-index if needed, though CSS should handle this
      e.target.style.zIndex = "100"; 
      openTutorial();
    }
  });
});