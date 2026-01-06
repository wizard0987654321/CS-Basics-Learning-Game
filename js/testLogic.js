// js/testLogic.js
import { startForTasks } from "./forTaskUI.js";
import { startIfTasks } from "./ifTaskUI.js";
import { startQuiz } from "./quizTafel.js";
import { ifQuizPool } from "./ifQuizPool.js"; // Dateiname anpassen!

const testBtn = document.getElementById("testButton");
const overlay = document.getElementById("tutorialOverlay");
const card = overlay?.querySelector(".tutorial-card");

function showQuizShell(title) {
    card.innerHTML = `
    <h2>${title}</h2>

    <div class="hearts">
      <span class="heart active">❤</span>
      <span class="heart active">❤</span>
      <span class="heart active">❤</span>
    </div>

    <div class="quizFragen"></div>
    <div id="antworten"></div>
    <div id="quizResult" style="display:none;"></div>

    <div class="tutorial-controls">
      <button id="tutorialNext" class="tutorial-next-btn">Weiter ➜</button>
      <button id="tutorialClose" class="tutorial-close-btn">X</button>
    </div>
  `;

    overlay.style.display = "flex";
    card.querySelector("#tutorialClose").onclick = () => (overlay.style.display = "none");
}

if (testBtn && overlay && card) {
    testBtn.onclick = () => {
        card.innerHTML = `
      <h2>🧪 Dev Board</h2>
      <p>Wähle, was du testen willst:</p>

      <div style="display:grid; gap:10px; margin-top:14px;">
        <button id="btnForQuiz" class="tutorial-next-btn">For-Quiz</button>
        <button id="btnForTasks" class="tutorial-next-btn">For-Aufgaben</button>
        <button id="btnIfQuiz" class="tutorial-next-btn">If/Else-Quiz</button>
        <button id="btnIfTasks" class="tutorial-next-btn">If/Else-Aufgaben</button>
      </div>

      <div class="tutorial-controls" style="margin-top:14px;">
        <button id="tutorialClose" class="tutorial-close-btn">X</button>
      </div>
    `;

        overlay.style.display = "flex";
        card.querySelector("#tutorialClose").onclick = () => (overlay.style.display = "none");

        card.querySelector("#btnForQuiz").onclick = () => {
            showQuizShell("For-Quiz");
            startQuiz(card); // default pool
        };

        card.querySelector("#btnForTasks").onclick = () => startForTasks();

        card.querySelector("#btnIfQuiz").onclick = () => {
            showQuizShell("If/Else-Quiz");
            startQuiz(card, ifQuizPool); // ✅ IF Pool
        };

        card.querySelector("#btnIfTasks").onclick = () => startIfTasks();
    };
}
