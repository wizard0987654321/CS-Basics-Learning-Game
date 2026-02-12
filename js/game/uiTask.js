import { taskPool1 } from "../taskPools/taskPool1.js";
import { taskPool2 } from "../taskPools/taskPool2.js";
import { taskPool3 } from "../taskPools/taskPool3.js";
import { taskPool4 } from "../taskPools/taskPool4.js";

let tasks = [];
let currentTaskIndex = 0;
let currentLevelId = null;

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

// Map Levels to Task Pools
const taskPoolRegistry = {
    "level-1": taskPool1, // Fallback or Basics
    "level-2": taskPool2, // Change to ifTaskPool when ready
    "level-3": taskPool3,
    "level-4": taskPool4
};

export function startTasks(card, levelId) {
    if (!card) return;

    // Set up the task HTML structure inside #task-content so finishTasks can find it
    card.innerHTML = `
      <div id="task-content">
        <h2></h2>
        <p id="task-goal" style="white-space:pre-line;"></p>
        <div style="margin-top:14px; padding:14px; background:#111827; border-radius:12px; overflow:auto;">
            <pre id="task-code" style="margin:0; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; white-space: pre-wrap; word-break: break-word;"></pre>
        </div>
        <div id="test-cases" style="display:none;"></div>
        <p id="task-feedback" style="margin: 12px 0; font-weight: 600;"></p>
        <div class="tutorial-controls">
            <button id="checkBtn" class="tutorial-next-btn">Prüfen</button>
            <button id="nextBtn" class="tutorial-next-btn" disabled>Weiter ➜</button>
            <button id="tutorialClose" class="tutorial-close-btn">X</button>
        </div>
      </div>
    `;

    currentLevelId = levelId;

    // --- DYNAMIC POOL SELECTION ---
    const parts = levelId.split(/[.-]/);
    const mainLevel = `${parts[0]}-${parts[1]}`;
    const selectedPool = taskPoolRegistry[mainLevel] || taskPool1;

    // Shuffle and reset
    tasks = shuffle([...selectedPool]).slice(0,5);
    currentTaskIndex = 0;

    // Set up persistent buttons
    setupGlobalButtons(card);

    renderTask(card, tasks[currentTaskIndex]);
}

function setupGlobalButtons(card) {
    const nextBtn = card.querySelector("#nextBtn");
    const closeBtn = card.querySelector("#tutorialClose");

    if (nextBtn) {
        const newNextBtn = nextBtn.cloneNode(true);
        nextBtn.replaceWith(newNextBtn);
        newNextBtn.addEventListener("click", () => nextTask(card));
    }

    if (closeBtn) {
        const newCloseBtn = closeBtn.cloneNode(true);
        closeBtn.replaceWith(newCloseBtn);
        newCloseBtn.addEventListener("click", closeOverlay);
    }
}

function renderTask(card, task) {
    // Fill Title, Goal and Code
    card.querySelector("h2").textContent = task.title || "Aufgabe";
    card.querySelector("#task-goal").textContent = task.goal;
    card.querySelector("#task-code").innerHTML = renderCode(task);

    // Add test cases display if available
    const testCasesContainer = card.querySelector("#test-cases");
    if (testCasesContainer) {
        testCasesContainer.innerHTML = renderCases(task);
        testCasesContainer.style.display = task.testCases?.length ? "block" : "none";
    }

    const feedback = card.querySelector("#task-feedback");
    feedback.textContent = "";
    feedback.style.color = "";
    card.dataset.lastCorrect = "false";

    // Reset Check Button
    const checkBtn = card.querySelector("#checkBtn");
    if (checkBtn) {
        const newCheckBtn = checkBtn.cloneNode(true);
        checkBtn.replaceWith(newCheckBtn);
        newCheckBtn.addEventListener("click", () => checkTask(card, task));
    }

    // Next Button (internal to the card layout usually)
    const nextBtnInternal = card.querySelector("#nextBtn");
    if (nextBtnInternal) {
        nextBtnInternal.disabled = true;
        nextBtnInternal.style.opacity = "0.5";
        nextBtnInternal.style.cursor = "not-allowed";
    }

    // Focus Input
    const targetInput = card.querySelector('input[data-target="true"]');
    if (targetInput) {
        targetInput.focus();
        targetInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") checkTask(card, task);
        });
    }
}

 function checkTask(card, task) {
    const feedback = card.querySelector("#task-feedback");
    const nextBtn = card.querySelector("#nextBtn");

    try {
        const inputs = card.querySelectorAll('input[data-target="true"]');

        if (!inputs || inputs.length === 0) return;

        // --- 1) Multi-Input Tasks with expectedAnswers ---
        if (task.expectedAnswers && typeof task.expectedAnswers === 'object') {
            let allCorrect = true;

            inputs.forEach(input => {
                const blankName = input.getAttribute('data-blank');
                const expectedValue = task.expectedAnswers[blankName];
                const userValue = input.type === "number" ? Number(input.value) : input.value.trim();

                // If expectedValue is undefined, consider it wrong
                if (expectedValue === undefined) {
                    allCorrect = false;
                } else {
                    // Compare loosely but reliably
                    if (String(userValue) !== String(expectedValue)) {
                        allCorrect = false;
                    }
                }
            });

            if (allCorrect) {
                feedback.textContent = " Richtig! Alle Werte passen.";
                feedback.style.color = "#10b981";
                card.dataset.lastCorrect = "true";
                nextBtn.disabled = false;
                nextBtn.style.opacity = "1";
                nextBtn.style.cursor = "pointer";
            } else {
                feedback.textContent = " Nicht ganz richtig. Überprüfe deine Eingaben.";
                feedback.style.color = "#ef4444";
                card.dataset.lastCorrect = "false";
                nextBtn.disabled = true;
                nextBtn.style.opacity = "0.5";
                nextBtn.style.cursor = "not-allowed";
            }

            return;
        }

        // --- 2) Operator-Aufgaben: testCases prüfen ---
        // Use the first target input as the operator input
        const primaryInput = inputs[0];
        if (task.testCases?.length) {
            const userOp = normalizeOp(primaryInput.value);

            if (!userOp) {
                feedback.textContent = " Bitte einen Operator in die markierte Lücke eingeben (z.B. >=, <, ===).";
                feedback.style.color = "#ef4444";
                nextBtn.disabled = true;
                nextBtn.style.opacity = "0.5";
                nextBtn.style.cursor = "not-allowed";
                return;
            }

            // If the task provides an expectedBlank function or value, check it
            if (task.expectedBlank) {
                let expected = (typeof task.expectedBlank === 'function') ? task.expectedBlank() : task.expectedBlank;
                expected = normalizeOp(expected);
                if (expected && userOp !== expected) {
                    feedback.textContent = ` Falscher Operator.`;
                    feedback.style.color = "#ef4444";
                    nextBtn.disabled = true;
                    nextBtn.style.opacity = "0.5";
                    nextBtn.style.cursor = "not-allowed";
                    return;
                }
            }

            const fn = OP[userOp];
            if (!fn) {
                feedback.textContent = `❌ Operator "${userOp}" wird nicht akzeptiert. Erlaubt: ${Object.keys(OP).join(", ")}`;
                feedback.style.color = "#ef4444";
                nextBtn.disabled = true;
                nextBtn.style.opacity = "0.5";
                nextBtn.style.cursor = "not-allowed";
                return;
            }

            // Evaluate all test cases
            const failures = [];
            task.testCases.forEach((t, idx) => {
                const resultOk = !!fn(t.left, t.right);
                if (resultOk !== !!t.ok) {
                    failures.push(idx + 1);
                }
            });

            if (failures.length === 0) {
                feedback.textContent = " Richtig! Alle Testfälle stimmen.";
                feedback.style.color = "#10b981";
                card.dataset.lastCorrect = "true";
                nextBtn.disabled = false;
                nextBtn.style.opacity = "1";
                nextBtn.style.cursor = "pointer";
                return;
            }

            feedback.textContent = `Falsch. Passt nicht für Fall: ${failures.join(", ")}.`;
            feedback.style.color = "#ef4444";
            card.dataset.lastCorrect = "false";
            nextBtn.disabled = true;
            nextBtn.style.opacity = "0.5";
            nextBtn.style.cursor = "not-allowed";
            return;
        }

        // --- 3) Fallback: single expectedBlank (function or value) ---
        const userValue = primaryInput.type === "number" ? Number(primaryInput.value) : primaryInput.value.trim();
        let expectedRaw = task.expectedBlank;
        if (typeof expectedRaw === 'function') expectedRaw = expectedRaw();

        if (expectedRaw === undefined) {
            feedback.textContent = " Keine erwartete Antwort konfiguriert.";
            feedback.style.color = "#ef4444";
            return;
        }

        const expectedValue = primaryInput.type === "number" ? Number(expectedRaw) : String(expectedRaw).trim();

        if (String(userValue) === String(expectedValue)) {
            feedback.textContent = " Richtig Antwort!";
            feedback.style.color = "#10b981";
            card.dataset.lastCorrect = "true";
            if (nextBtn) {
                nextBtn.disabled = false;
                nextBtn.style.opacity = "1";
                nextBtn.style.cursor = "pointer";
            }
        } else {
            feedback.textContent = " Falsche Antwort";
            feedback.style.color = "#ef4444";
            card.dataset.lastCorrect = "false";
            if (nextBtn) {
                nextBtn.disabled = true;
                nextBtn.style.opacity = "0.5";
                nextBtn.style.cursor = "not-allowed";
            }
        }

    } catch (err) {
        console.error('checkTask error:', err);
        if (feedback) {
            feedback.textContent = ' Interner Fehler beim Prüfen. Schau in der Konsole nach Details.';
            feedback.style.color = '#ef4444';
        }
        if (nextBtn) {
            nextBtn.disabled = true;
            nextBtn.style.opacity = '0.5';
            nextBtn.style.cursor = 'not-allowed';
        }
    }
} 

// ... Keep your existing checkTask, nextTask, finishForTasks, 
// renderCode, shuffle, and escapeHtml functions here ...
// They are already written generically enough!

function nextTask(card) {
    if (card.dataset.lastCorrect !== "true") return;

    currentTaskIndex++;
    if (currentTaskIndex >= tasks.length) {
        finishTasks(card);
    } else {
        renderTask(card, tasks[currentTaskIndex]);
    }
}

function finishTasks(card) {
    // Hide the global "Weiter" button so only the centered one shows
    const globalNext = card.querySelector("#tutorialNext");
    if (globalNext) globalNext.style.display = "none";

    const container = card.querySelector("#task-content");
    if (!container) {
        console.warn('finishTasks: #task-content not found, using card as fallback');
        card.innerHTML = `
            <div style="text-align:center; padding: 20px;">
                <h2 style="color: #10b981">Sektion abgeschlossen!</h2>
                <p>Hervorragend! Du hast alle Aufgaben in diesem Bereich gemeistert.</p>
                <button id="finalCloseBtn" class="tutorial-next-btn">Weiter</button>
            </div>
        `;
        const btn = card.querySelector('#finalCloseBtn');
        if (btn) btn.addEventListener('click', closeOverlay);
        const event = new CustomEvent("tutorialCompleted", { detail: { id: currentLevelId } });
        document.dispatchEvent(event);
        return;
    }

    container.innerHTML = `
        <div style="text-align:center; padding: 20px;">
            <h2 style="color: #10b981"> Sektion abgeschlossen!</h2>
            <p>Hervorragend! Du hast alle Aufgaben in diesem Bereich gemeistert.</p>
            <button id="finalCloseBtn" class="tutorial-next-btn">Weiter</button>
        </div>
    `;

    const event = new CustomEvent("tutorialCompleted", { detail: { id: currentLevelId } });
    document.dispatchEvent(event);

    const finalBtn = container.querySelector("#finalCloseBtn");
    if (finalBtn) finalBtn.addEventListener("click", closeOverlay);
}

function closeOverlay() {
    document.getElementById("tutorialOverlay").style.display = "none";
}

// --- HELPERS ---
function renderCases(task) {
    if (!task.testCases?.length) return "";

    // Für Operator-Aufgaben zeigen wir die Testfälle an (macht's eindeutig)
    const rows = task.testCases
        .map((t, idx) => {
            const expectedText = t.ok ? "OK" : "BLOCK";
            return `
                <div class="test-case-item">
                    <span class="test-case-number">Fall ${idx + 1}:</span>
                    <div class="test-case-input">
                        <span class="left-part">const left = ${t.left};</span>
                        <span class="right-part">const right = ${t.right};</span>
                    </div>
                    <span class="test-case-result ${t.ok ? 'success' : 'error'}">${expectedText}</span>
                </div>
            `;
        })
        .join("");

    return `
        <div class="test-cases-header">
            <div style="font-weight:700; margin-bottom:6px;">Testfälle (müssen alle stimmen)</div>
        </div>
        <div class="test-cases-list">
            ${rows}
        </div>
    `;
}

function renderCode(task) {
    return task.codeParts.map(part => {
        if (typeof part === "string") return escapeHtml(part);
        if (part && part.blank) {
            const isTarget = part.target === true;
            const typeAttr = (part.inputType || task.answerType) === "number" ? "number" : "text";
            const inputMode = typeAttr === "number" ? "numeric" : "text";
            
            return `<input 
                data-blank="${part.blank}" 
                data-target="${isTarget}" 
                type="${typeAttr}" 
                inputmode="${inputMode}"
                ${isTarget ? "" : "disabled"} 
                placeholder="${isTarget ? "?" : ""}" 
                class="code-blank"
            />`;
        }
        return "";
    }).join("");
}

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function escapeHtml(str) {
    return String(str).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}