// js/codeTafel.js
import { tutorialLibrary } from './tutorialLibrary.js';
import { initTutorialLogic } from './forLoopTutorialLogic.js';
import { startQuiz } from './quizTafel.js';

window.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("tutorialOverlay");
  const card = document.querySelector(".tutorial-card");

  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("tutorial-trigger")) {
      const key = e.target.getAttribute("data-tutorial");
      const data = tutorialLibrary[key];

      if (data) {
        // 1. Inject exactly the same HTML structure you had before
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
      }
    }
  });

});