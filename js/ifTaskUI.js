// js/ifTaskUI.js
import { ifTaskPool } from "./ifTaskPool.js";

const overlay = document.getElementById("tutorialOverlay");
const card = overlay?.querySelector(".tutorial-card");

let tasks = [];
let currentTaskIndex = 0;

export function startIfTasks() {
    if (!overlay || !card) {
        console.error("Overlay oder .tutorial-card nicht gefunden!");
        return;
    }

    tasks = shuffle([...ifTaskPool]);
    currentTaskIndex = 0;

    overlay.style.display = "flex";
    renderTask(tasks[currentTaskIndex]);
}

function renderTask(task) {
    card.dataset.lastCorrect = "false";

    card.innerHTML = `
    <h2>${task.title}</h2>
    <p><strong>Ziel:</strong> ${task.goal}</p>

    <pre style="margin-top:14px; padding:14px; background:#111827; border-radius:12px; overflow:auto;">
<code>${renderCode(task)}</code>
    </pre>

    <p id="feedback" style="margin: 12px 0; font-weight: 600;"></p>

    <div class="tutorial-controls">
      <button id="checkBtn" class="tutorial-next-btn">Prüfen</button>
      <button id="nextBtn" class="tutorial-next-btn" disabled style="opacity:0.5; cursor:not-allowed;">
        Weiter ➜
      </button>
      <button id="closeBtn" class="tutorial-close-btn">X</button>
    </div>
  `;

    const checkBtn = card.querySelector("#checkBtn");
    const nextBtn = card.querySelector("#nextBtn");
    const closeBtn = card.querySelector("#closeBtn");

    checkBtn.addEventListener("click", () => checkTask(task));
    nextBtn.addEventListener("click", nextTask);
    closeBtn.addEventListener("click", closeOverlay);

    const targetInput = card.querySelector('input[data-target="true"]');
    if (targetInput) {
        targetInput.focus();
        targetInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") checkTask(task);
        });
    }
}

function renderCode(task) {
    return task.codeParts
        .map((part) => {
            if (typeof part === "string") return escapeHtml(part);

            if (part && part.blank) {
                const isTarget = part.target === true;
                const blankType = part.inputType || "number"; // "number" | "text"

                const typeAttr = blankType === "number" ? "number" : "text";
                const inputModeAttr = blankType === "number" ? "numeric" : "text";

                return `<input
          data-blank="${part.blank}"
          data-target="${isTarget}"
          type="${typeAttr}"
          inputmode="${inputModeAttr}"
          ${blankType === "number" ? "step='1'" : ""}
          ${isTarget ? "" : "disabled"}
          placeholder="${isTarget ? "?" : ""}"
          style="
            width: ${blankType === "number" ? "70px" : "110px"};
            padding: 2px 6px;
            border-radius: 6px;
            border: 2px solid ${isTarget ? "rgba(59,130,246,0.9)" : "rgba(255,255,255,0.25)"};
            background: ${isTarget ? "rgba(59,130,246,0.15)" : "rgba(255,255,255,0.08)"};
            color: #fff;
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
            font-size: 0.95em;
          "
        />`;
            }

            return "";
        })
        .join("");
}

function checkTask(task) {
    const feedback = card.querySelector("#feedback");
    const nextBtn = card.querySelector("#nextBtn");

    const input = card.querySelector('input[data-target="true"]');
    if (!input) {
        feedback.textContent = "❌ Kein Eingabefeld gefunden.";
        setNotCorrect();
        return;
    }

    const expectedType = input.type === "number" ? "number" : "text";

    let userValue;
    if (expectedType === "number") {
        userValue = Number(input.value);
        if (!Number.isFinite(userValue)) {
            feedback.textContent = "❗ Bitte nur eine Zahl eingeben.";
            setNotCorrect();
            return;
        }
    } else {
        userValue = String(input.value).trim();
        if (!userValue) {
            feedback.textContent = "❗ Bitte Text eingeben.";
            setNotCorrect();
            return;
        }
    }

    const expectedRaw = task.expectedBlank();
    const expectedValue = expectedType === "number" ? Number(expectedRaw) : String(expectedRaw).trim();

    const isCorrect = expectedType === "number"
        ? userValue === expectedValue
        : userValue === expectedValue;

    if (isCorrect) {
        feedback.textContent = "✅ Richtig!";
        card.dataset.lastCorrect = "true";
        nextBtn.disabled = false;
        nextBtn.style.opacity = "1";
        nextBtn.style.cursor = "pointer";
    } else {
        feedback.textContent = `❌ Falsch. Richtige Lösung: ${expectedValue}`;
        setNotCorrect();
    }

    function setNotCorrect() {
        card.dataset.lastCorrect = "false";
        nextBtn.disabled = true;
        nextBtn.style.opacity = "0.5";
        nextBtn.style.cursor = "not-allowed";
    }
}

function nextTask() {
    if (card.dataset.lastCorrect !== "true") return;

    currentTaskIndex++;
    if (currentTaskIndex >= tasks.length) {
        finishIfTasks();
        return;
    }
    renderTask(tasks[currentTaskIndex]);
}

function finishIfTasks() {
    card.innerHTML = `
    <h2>If/Else Aufgaben beendet 🎉</h2>
    <p>Zurück zum Spiel oder neue Runde starten.</p>
    <div class="tutorial-controls">
      <button id="closeBtn" class="tutorial-next-btn">Schließen</button>
    </div>
  `;
    card.querySelector("#closeBtn").addEventListener("click", closeOverlay);
}

function closeOverlay() {
    overlay.style.display = "none";
}

// helpers
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function escapeHtml(str) {
    return String(str)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}
