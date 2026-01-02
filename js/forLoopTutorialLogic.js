// js/tutorialLogic.js

export function initTutorialLogic(card) {
  const nextBtn = card.querySelector("#tutorialNext");
  const closeBtn = card.querySelector("#tutorialClose");
  const overlay = document.getElementById("tutorialOverlay");
  let currentStep = 0;

  const parts = {
    init: card.querySelector(".code-part.init"),
    cond: card.querySelector(".code-part.cond"),
    step: card.querySelector(".code-part.step"),
    body: card.querySelector(".code-part.body")
  };

  const exps = {
    init: card.querySelector(".exp-init"),
    cond: card.querySelector(".exp-cond"),
    step: card.querySelector(".exp-step"),
    body: card.querySelector(".exp-body")
  };

  function showStep(step) {
    card.querySelectorAll(".highlight").forEach(el => el.classList.remove("highlight"));

    if (step === 0) gsap.fromTo(card, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4 });
    if (step === 1) { parts.init?.classList.add("highlight"); exps.init?.classList.add("highlight"); }
    if (step === 2) { parts.cond?.classList.add("highlight"); exps.cond?.classList.add("highlight"); }
    if (step === 3) { parts.step?.classList.add("highlight"); exps.step?.classList.add("highlight"); }
    if (step === 4) { parts.body?.classList.add("highlight"); exps.body?.classList.add("highlight"); }
    if (step === 5) runLoopDemo(card);
    if (step > 5) overlay.style.display = "none";
  }

  nextBtn.onclick = () => showStep(++currentStep);
  closeBtn.onclick = () => overlay.style.display = "none";
  
  showStep(0);
}

function runLoopDemo(card) {
  const hearts = card.querySelectorAll(".heart");
  if (!hearts.length) return;

  gsap.set(hearts, { scale: 0.5, opacity: 0 });
  hearts.forEach(h => h.classList.remove("active"));

  const tl = gsap.timeline();
  hearts.forEach((heart) => {
    tl.to(heart, {
      scale: 1,
      opacity: 1,
      duration: 0.4,
      onStart: () => heart.classList.add("active")
    }, "+=0.2");
  });
}