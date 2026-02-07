/* js/ifTaskUI.js
import { ifTaskPool } from "./ifTaskPool.js";

const overlay = document.getElementById("tutorialOverlay");
const card = overlay?.querySelector(".tutorial-card");

let tasks = [];
let currentTaskIndex = 0;

// Unterstützte Operatoren (ohne eval)
const OP = {
    "==": (a, b) => a == b,
    "===": (a, b) => a === b,
    "!==": (a, b) => a !== b,
    ">": (a, b) => a > b,
    ">=": (a, b) => a >= b,
    "<": (a, b) => a < b,
    "<=": (a, b) => a <= b,
};

// Eingabe normalisieren (damit " >= " auch gilt)
function normalizeOp(str) {
    return String(str ?? "").replace(/\s+/g, "");
}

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
    <p style="white-space:pre-line;"><strong>Ziel:</strong> ${task.goal}</p>

    <pre style="margin-top:14px; padding:14px; background:#111827; border-radius:12px; overflow:auto;">
<code>${renderCode(task)}</code>
    </pre>

    ${renderCases(task)}

    <p id="feedback" style="margin: 12px 0; font-weight: 600;"></p>

    <div class="tutorial-controls">
      <button id="checkBtn" class="tutorial-next-btn">Prüfen</button>
      <button id="nextBtn" class="tutorial-next-btn" disabled>Weiter ➜</button>
      <button id="closeBtn" class="tutorial-close-btn">X</button>
    </div>
  `;

    card.querySelector("#checkBtn").addEventListener("click", () => checkTask(task));
    card.querySelector("#nextBtn").addEventListener("click", nextTask);
    card.querySelector("#closeBtn").addEventListener("click", closeOverlay);

    // Fokus auf Ziel-Lücke
    const targetInput = card.querySelector('input[data-target="true"]');
    if (targetInput) targetInput.focus();
}

function renderCases(task) {
    if (!task.testCases?.length) return "";

    // Für Operator-Aufgaben zeigen wir die Testfälle an (macht's eindeutig)
    const rows = task.testCases
        .map((t, idx) => {
            const expectedText = t.ok ? "OK" : "BLOCK";
            return `<li>Fall ${idx + 1}: Left ${t.left} ?  Right ${t.right} → <strong>${expectedText}</strong></li>`;
        })
        .join("");

    return `
    <div style="margin-top:10px; padding:10px 12px; border-radius:12px; background: rgba(255,255,255,0.06);">
      <div style="font-weight:700; margin-bottom:6px;">Testfälle (müssen alle stimmen)</div>
      <ul style="margin:0; padding-left:18px; line-height:1.35;">
        ${rows}
      </ul>
    </div>
  `;
}

function renderCode(task) {
    return task.codeParts
        .map((part) => {
            if (typeof part === "string") return escapeHtml(part);

            if (part && part.blank) {
                const isTarget = part.target === true;
                const type = part.inputType || "text"; // "text" für Operatoren, "number" für Zahlen

                const inputMode = type === "number" ? "numeric" : "text";

                return `<input
          data-blank="${part.blank}"
          data-target="${isTarget}"
          type="${type === "number" ? "text" : "text"}"
          inputmode="${inputMode}"
          ${isTarget ? "" : "disabled"}
          placeholder="${isTarget ? "?" : ""}"
          class="code-blank"
          style="
            width: ${type === "text" ? "80px" : "60px"};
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
        nextBtn.disabled = true;
        return;
    }

    // --- Operator-Aufgaben: testCases prüfen ---
    if (task.testCases?.length) {
        const userOp = normalizeOp(input.value);

        if (task.expectedBlank && normalizeOp(task.expectedBlank()) !== userOp) {
            feedback.textContent = `❌ Falsche Antwort`;
            nextBtn.disabled = true;
            return;
        }


        if (!userOp) {
            feedback.textContent = "❗ Bitte einen Operator in die markierte Lücke eingeben (z.B. >=, <, ===).";
            nextBtn.disabled = true;
            return;
        }

        const fn = OP[userOp];
        if (!fn) {
            feedback.textContent = `❌ Operator "${userOp}" wird nicht akzeptiert. Erlaubt: ${Object.keys(OP).join(", ")}`;
            nextBtn.disabled = true;
            return;
        }

        // Alle Fälle auswerten
        const failures = [];
        task.testCases.forEach((t, idx) => {
            const resultOk = !!fn(t.left, t.right);
            if (resultOk !== !!t.ok) {
                failures.push(idx + 1);
            }
        });

        if (failures.length === 0) {
            feedback.textContent = "✅ Richtig! Alle Testfälle stimmen.";
            card.dataset.lastCorrect = "true";
            nextBtn.disabled = false;
            return;
        }

        feedback.textContent = `❌ Falsch. Passt nicht für Fall: ${failures.join(", ")}.`;
        card.dataset.lastCorrect = "false";
        nextBtn.disabled = true;
        return;
    }

    // --- Fallback: alter Modus (expectedBlank) ---
    const user = String(input.value).trim();
    if (!user) {
        feedback.textContent = "❗ Bitte etwas in die markierte Lücke eingeben.";
        nextBtn.disabled = true;
        return;
    }

    const expected = String(task.expectedBlank()).trim();
    if (user === expected) {
        feedback.textContent = "✅ Richtig!";
        card.dataset.lastCorrect = "true";
        nextBtn.disabled = false;
    } else {
        feedback.textContent = `❌ Falsch. Richtiger Wert wäre: ${expected}`;
        card.dataset.lastCorrect = "false";
        nextBtn.disabled = true;
    }
}

function nextTask() {
    if (card.dataset.lastCorrect !== "true") return;

    currentTaskIndex++;
    if (currentTaskIndex >= tasks.length) {
        finishTasks();
        return;
    }
    renderTask(tasks[currentTaskIndex]);
}

function finishTasks() {
    card.innerHTML = `
    <h2>Aufgaben beendet 🎉</h2>
    <p>Du kannst später nochmal üben oder zurück ins Spiel.</p>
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
*/