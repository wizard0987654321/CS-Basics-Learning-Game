// js/boardButtonClick.js

import { tutorialLibrary } from './tutorialLibrary.js';
import { initTutorialLogic } from './tutorialLogicFor.js'; 
import { initIfTutorialLogic } from './tutorialLogicIf.js'; 
import { initCombinedLogic } from './tutorialLogicIfFor.js';
import { startQuiz } from './uiQuiz.js';
import { startTasks } from "./uiTask.js";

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

    // Special chaining: if_operators -> if_intro
    if (data.type === "tutorial" && key === "if_operators") {
      const nextBtnEl = document.getElementById("tutorialNext");
      const closeBtnEl = document.getElementById("tutorialClose");
      // When user clicks Weiter on the operator overview, load the if_intro tutorial
      nextBtnEl.onclick = () => {
        const nextData = tutorialLibrary['if_intro'];
        if (!nextData) return;
        card.innerHTML = `
          <h2>${nextData.title}</h2>
          ${nextData.html}
          <div class="tutorial-controls">
            <button id="tutorialNext" class="tutorial-next-btn">Weiter ➜</button>
            <button id="tutorialClose" class="tutorial-close-btn">X</button>
          </div>
        `;
        // Initialize the if tutorial logic
        initIfTutorialLogic(card, levelId);
      };
      closeBtnEl.onclick = () => { overlay.style.display = 'none'; };
      return; // don't run the usual init for this key
    }

    // --- UPDATED LOGIC SELECTION ---
    if (data.type === "quiz") {
      startQuiz(card, levelId);
    } 
    else if (data.type === "tasks") {
      startTasks(card, levelId);
    } 
    else if (data.type === "tutorial") {
      // Check WHICH tutorial it is based on the key
      if (key.includes("loops")) {
         initTutorialLogic(card, levelId);
      } 
      else if (key === "if_intro") {
         initIfTutorialLogic(card, levelId); // <--- Call new function
      }
      else if (key === "combined_if_for") { // Add this specific check
        initCombinedLogic(card, levelId);
    }
    }
  });
});