// js/boardButtonClick.js
import { tutorialLibrary } from './tutorialLibrary.js';
import { initTutorialLogic } from './forLoopTutorialLogic.js';
import { startQuiz } from './quizTafel.js';
import { startForTasks } from "./forTaskUI.js"; // ✅ NEU
console.log("[boardButtonClick] loaded");


window.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("tutorialOverlay");
  const card = document.querySelector(".tutorial-card");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".tutorial-trigger");
    if (!btn) return;

    const key = btn.getAttribute("data-tutorial");

    // ✅ NEU: Aufgaben-Overlay (For Tasks) starten
    if (key === "for_tasks") {
      startForTasks();
      return;
    }

    // ✅ Bisheriges Tutorial/Quiz System bleibt
    const data = tutorialLibrary[key];
    if (!data) return;

    card.innerHTML = `
      <h2>${data.title}</h2>
      ${data.html}
      <div class="tutorial-controls">
        <button id="tutorialNext" class="tutorial-next-btn">Weiter ➜</button>
        <button id="tutorialClose" class="tutorial-close-btn">X</button>
      </div>
    `;

    overlay.style.display = "flex";

    if (data.type === "quiz") {
      startQuiz(card);
    } else if (data.type === "tutorial") {
      initTutorialLogic(card);
    }
  });
});
