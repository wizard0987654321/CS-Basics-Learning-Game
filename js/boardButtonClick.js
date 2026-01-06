import { tutorialLibrary } from './tutorialLibrary.js';
import { initTutorialLogic } from './forLoopTutorialLogic.js'; // Ensure path is correct
import { startQuiz } from './quizTafel.js';
import { startForTasks } from "./forTaskUI.js";

window.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("tutorialOverlay");
  const card = document.querySelector(".tutorial-card");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".tutorial-trigger");
    if (!btn) return;

    // --- NEW: Find the level ID ---
    const section = btn.closest('.level-section');
    const levelId = section ? section.id : null; 

    const key = btn.getAttribute("data-tutorial");
    if (key === "for_tasks") {
      startForTasks();
      return;
    }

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
      startQuiz(card, levelId);
    } else if (data.type === "tutorial") {
      // --- NEW: Pass the levelId here ---
      initTutorialLogic(card, levelId); 
    }
  });
});