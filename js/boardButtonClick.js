// js/boardButtonClick.js

import { tutorialLibrary } from './tutorialLibrary.js';
import { initTutorialLogic } from './forLoopTutorialLogic.js'; // Old loop logic
import { initIfTutorialLogic } from './ifTutorialLogic.js'; 
import { startQuiz } from './quizTafel.js';
import { startForTasks } from "./forTaskUI.js";

window.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("tutorialOverlay");
  const card = document.querySelector(".tutorial-card");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".tutorial-trigger");
    if (!btn) return;

    const section = btn.closest('.level-section');
    const levelId = section ? section.id : null; 
    const key = btn.getAttribute("data-tutorial");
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

    // --- UPDATED LOGIC SELECTION ---
    if (data.type === "quiz") {
      startQuiz(card, levelId);
    } 
    else if (data.type === "tasks") {
      startForTasks(card, levelId);
    } 
    else if (data.type === "tutorial") {
      // Check WHICH tutorial it is based on the key
      if (key.includes("loops")) {
         initTutorialLogic(card, levelId);
      } 
      else if (key.includes("if")) {
         initIfTutorialLogic(card, levelId); // <--- Call new function
      }
    }
  });
});