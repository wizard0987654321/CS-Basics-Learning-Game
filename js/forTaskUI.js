// js/forTaskUI.js
import { forTaskPool } from "./forTaskPool.js";

const overlay = document.getElementById("tutorialOverlay");
const card = overlay?.querySelector(".tutorial-card");

let tasks = [];
let currentTaskIndex = 0;

export function startForTasks() {
    if (!overlay || !card) {
        console.error("Overlay oder .tutorial-card nicht gefunden!");
        return;
    }

    tasks = shuffle([...forTaskPool]);
    currentTaskIndex = 0;

    overlay.style.display = "flex";
    renderTask(tasks[currentTaskIndex]);
}

function renderTask(task) {
    //  beim Rendern IMMER zurücksetzen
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

    // Cursor direkt in die Ziel-Lücke setzen
    const targetInput = card.querySelector('input[data-target="true"]');
    if (targetInput) targetInput.focus();

    //  Enter-Taste auf der Lücke = Prüfen
    if (targetInput) {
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

                // Typ bestimmen: default "number"
                const blankType = part.inputType || task.inputType || "number"; // "number" | "text"

                // Für number nutzen wir type=number → Browser blockt Buchstaben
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
          class="code-blank"
          style="
            width: 70px;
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
        feedback.textContent = "Kein Eingabefeld gefunden.";
        setNotCorrect();
        return;
    }

    //  Erwarteter Typ: default number
    const expectedType = input.type === "number" ? "number" : "text";

    //  Input auslesen + validieren
    let userValue;

    if (expectedType === "number") {
        // type=number liefert "" oder Zahl
        userValue = Number(input.value);

        if (!Number.isFinite(userValue)) {
            feedback.textContent = " Bitte nur eine Zahl in die markierte Lücke eingeben.";
            setNotCorrect();
            return;
        }
    } else {
        userValue = String(input.value).trim();

        if (userValue.length === 0) {
            feedback.textContent = " Bitte Text in die markierte Lücke eingeben.";
            setNotCorrect();
            return;
        }
    }

    //  Richtige Lösung holen
    const expectedRaw = task.expectedBlank();
    const expectedValue = expectedType === "number" ? Number(expectedRaw) : String(expectedRaw).trim();

    const isCorrect =
        expectedType === "number"
            ? userValue === expectedValue
            : userValue === expectedValue;

    if (isCorrect) {
        feedback.textContent = "Richtig Antwort!";
        card.dataset.lastCorrect = "true";

        //  Weiter aktivieren
        nextBtn.disabled = false;
        nextBtn.style.opacity = "1";
        nextBtn.style.cursor = "pointer";
    } else {
        feedback.textContent = ` Falsche Antwort`;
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
    //  doppelte Sicherheit: Weiter geht nur wenn lastCorrect true
    if (card.dataset.lastCorrect !== "true") return;

    currentTaskIndex++;
    if (currentTaskIndex >= tasks.length) {
        finishForTasks();
        return;
    }
    renderTask(tasks[currentTaskIndex]);
}

function finishForTasks() {
    card.innerHTML = `
    <h2>Du hast die Aufgaben erfolgreich beendet </h2>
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
