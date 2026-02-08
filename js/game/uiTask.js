import { taskPool1 } from "../taskPools/taskPool1.js";
import { taskPool2 } from "../taskPools/taskPool2.js";
import { taskPool3 } from "../taskPools/taskPool3.js";
import { taskPool4 } from "../taskPools/taskPool4.js";

let tasks = [];
let currentTaskIndex = 0;
let currentLevelId = null;

// Map Levels to Task Pools
const taskPoolRegistry = {
    "level-1": taskPool1, // Fallback or Basics
    "level-2": taskPool2, // Change to ifTaskPool when ready
    "level-3": taskPool3,
    "level-4": taskPool4
};

export function startTasks(card, levelId) {
    if (!card) return;

    // Restore the global "Weiter" button visibility
    const globalNext = card.querySelector("#tutorialNext");
    if (globalNext) globalNext.style.display = "";

    currentLevelId = levelId;

    // --- DYNAMIC POOL SELECTION ---
    const parts = levelId.split(/[.-]/);
    const mainLevel = `${parts[0]}-${parts[1]}`;
    const selectedPool = taskPoolRegistry[mainLevel] || taskPool1;

    // Shuffle and reset
    tasks = shuffle([...selectedPool]);
    currentTaskIndex = 0;

    // Set up persistent buttons
    setupGlobalButtons(card);

    renderTask(card, tasks[currentTaskIndex]);
}

function setupGlobalButtons(card) {
    const nextBtn = card.querySelector("#tutorialNext");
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

    const feedback = card.querySelector("#task-feedback");
    feedback.textContent = "";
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
    container.innerHTML = `
        <div style="text-align:center; padding: 20px;">
            <h2>🎉 Sektion abgeschlossen!</h2>
            <p>Hervorragend! Du hast alle Aufgaben in diesem Bereich gemeistert.</p>
            <button id="finalCloseBtn" class="tutorial-next-btn">Weiter</button>
        </div>
    `;

    const event = new CustomEvent("tutorialCompleted", { detail: { id: currentLevelId } });
    document.dispatchEvent(event);

    container.querySelector("#finalCloseBtn").addEventListener("click", closeOverlay);
}

function closeOverlay() {
    document.getElementById("tutorialOverlay").style.display = "none";
}

// --- HELPERS ---
function renderCode(task) {
    return task.codeParts.map(part => {
        if (typeof part === "string") return escapeHtml(part);
        if (part && part.blank) {
            const isTarget = part.target === true;
            const typeAttr = (part.inputType || task.answerType) === "number" ? "number" : "text";
            return `<input data-blank="${part.blank}" data-target="${isTarget}" type="${typeAttr}" ${isTarget ? "" : "disabled"} placeholder="${isTarget ? "?" : ""}" class="code-blank" />`;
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