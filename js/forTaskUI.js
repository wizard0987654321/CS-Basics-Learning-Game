// js/forTaskUI.js
import { forTaskPool } from "./forTaskPool.js";

let tasks = [];
let currentTaskIndex = 0;
let currentLevelId = null;

export function startForTasks(card, levelId) {
    if (!card) return;

    currentLevelId = levelId;
    tasks = shuffle([...forTaskPool]);
    currentTaskIndex = 0;

    // Set up persistent buttons (Next and Close)
    const nextBtn = card.querySelector("#tutorialNext");
    const closeBtn = card.querySelector("#tutorialClose");
    
    if (nextBtn) {
        // Clear old listeners by cloning
        const newNextBtn = nextBtn.cloneNode(true);
        nextBtn.replaceWith(newNextBtn);
        newNextBtn.addEventListener("click", () => nextTask(card));
    }

    if (closeBtn) {
        const newCloseBtn = closeBtn.cloneNode(true);
        closeBtn.replaceWith(newCloseBtn);
        newCloseBtn.addEventListener("click", closeOverlay);
    }

    renderTask(card, tasks[currentTaskIndex]);
}

function renderTask(card, task) {
    // 1. Fill Text and Code
    card.querySelector("#task-goal").textContent = task.goal;
    
    // This is the line that was failing - renderCode is now defined below!
    card.querySelector("#task-code").innerHTML = renderCode(task);
    
    // 2. Reset Feedback and State
    const feedback = card.querySelector("#task-feedback");
    feedback.textContent = "";
    card.dataset.lastCorrect = "false";

    // 3. Reset Next Button
    const nextBtn = card.querySelector("#nextBtn");
    if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.style.opacity = "0.5";
        nextBtn.style.display = "inline-block"; // Ensure it's visible
    }

    // 4. Setup Check Button
    const checkBtn = card.querySelector("#checkBtn");
    if (checkBtn) {
        const newCheckBtn = checkBtn.cloneNode(true);
        checkBtn.replaceWith(newCheckBtn);
        newCheckBtn.addEventListener("click", () => checkTask(card, task));
    }

    // 5. Focus Input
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
    const input = card.querySelector('input[data-target="true"]');

    if (!input) return;

    const userValue = input.type === "number" ? Number(input.value) : input.value.trim();
    const expectedRaw = task.expectedBlank();
    const expectedValue = input.type === "number" ? Number(expectedRaw) : String(expectedRaw).trim();

    if (userValue === expectedValue) {
        feedback.textContent = "✅ Richtig Antwort!";
        feedback.style.color = "#10b981";
        card.dataset.lastCorrect = "true";
        if (nextBtn) {
            nextBtn.disabled = false;
            nextBtn.style.opacity = "1";
            nextBtn.style.cursor = "pointer";
        }
    } else {
        feedback.textContent = "❌ Falsche Antwort";
        feedback.style.color = "#ef4444";
        card.dataset.lastCorrect = "false";
    }
}

function nextTask(card) {
    if (card.dataset.lastCorrect !== "true") return;

    currentTaskIndex++;
    if (currentTaskIndex >= tasks.length) {
        finishForTasks(card);
    } else {
        renderTask(card, tasks[currentTaskIndex]);
    }
}

function finishForTasks(card) {
    const container = card.querySelector("#task-content");
    container.innerHTML = `
        <div style="text-align:center; padding: 20px;">
            <h2>🎉 Alle Aufgaben gelöst!</h2>
            <p>Du hast die Welt ein Stück bunter gemacht.</p>
            <button id="finalCloseBtn" class="tutorial-next-btn">Welt heilen</button>
        </div>
    `;

    // Trigger the color restoration
    const event = new CustomEvent("tutorialCompleted", { detail: { id: currentLevelId } });
    document.dispatchEvent(event);

    container.querySelector("#finalCloseBtn").addEventListener("click", closeOverlay);
}

function closeOverlay() {
    document.getElementById("tutorialOverlay").style.display = "none";
}

// --- HELPER FUNCTIONS (The missing ones) ---

function renderCode(task) {
    return task.codeParts
        .map((part) => {
            if (typeof part === "string") return escapeHtml(part);

            if (part && part.blank) {
                const isTarget = part.target === true;
                const blankType = part.inputType || task.inputType || "number";
                const typeAttr = blankType === "number" ? "number" : "text";

                return `<input
                    data-blank="${part.blank}"
                    data-target="${isTarget}"
                    type="${typeAttr}"
                    ${isTarget ? "" : "disabled"}
                    placeholder="${isTarget ? "?" : ""}"
                    class="code-blank"
                />`;
            }
            return "";
        })
        .join("");
}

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