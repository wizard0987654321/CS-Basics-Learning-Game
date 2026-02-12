// js/tutorialLogicIfFor.js

export function initCombinedLogic(card, levelId) {
    const nextBtn = document.getElementById("tutorialNext");
    const closeBtn = document.getElementById("tutorialClose");
    const overlay = document.getElementById("tutorialOverlay");

    // Elements - 3 Bäume
    const trees = [
        document.getElementById("tree-0"),
        document.getElementById("tree-1"),
        document.getElementById("tree-2")
    ];
    const eLoopIdx = document.getElementById("eLoopIdx");
    const eCondCheck = document.getElementById("eCondCheck");
    const eCondResult = document.getElementById("eCondResult");
    const eAction = document.getElementById("eAction");

    const partIfBlock = document.querySelector(".code-part.if-block");
    const partBody = document.querySelector(".code-part.body");
    const expLoop = document.querySelector(".exp-loop");
    const expIf = document.querySelector(".exp-if");
    const expBody = document.querySelector(".exp-body");

    // State
    let stepCounter = 0;
    let i = 0;
    const maxRuns = 3;

    function resetHighlights() {
        document.querySelectorAll(".code-part, .explanation-list li")
            .forEach(el => el.classList.remove("highlight"));
    }

    function tutorialStep() {
        resetHighlights();

        // 3 phases pro Durchlauf: 1. Loop, 2. If-Check, 3. Body
        const phase = stepCounter % 3;

        // Check if we've completed all runs
        if (stepCounter > 0 && stepCounter % 3 === 0 && i >= maxRuns) {
            const event = new CustomEvent("tutorialCompleted", { detail: { id: levelId } });
            document.dispatchEvent(event);
            closeTutorial();
            return;
        }

        switch (phase) {
            case 0: // LOOP: Zeige aktuelle i-Iteration
                expLoop.classList.add("highlight");
                const durchlaufNum = i + 1;
                eLoopIdx.textContent = durchlaufNum;

                // Visuelle Hervorhebung des aktuellen Baums
                trees.forEach((t, idx) => {
                    if (idx === i) {
                        t.style.transform = "scale(1.2)";
                    } else {
                        t.style.transform = "scale(1)";
                    }
                });
                break;

            case 1: // IF: Prüfe die Bedingung
                partIfBlock.classList.add("highlight");
                expIf.classList.add("highlight");

                eCondCheck.textContent = i;
                const conditionTrue = i > 0;
                eCondResult.textContent = conditionTrue ? "true" : "false";
                eCondResult.style.color = conditionTrue ? "#10b981" : "#ef4444";
                break;

            case 2: // BODY: Führe Aktion aus
                partBody.classList.add("highlight");
                expBody.classList.add("highlight");

                const conditionTrue2 = i > 0;
                if (conditionTrue2) {
                    eAction.textContent = "Farbe geben!";
                    eAction.style.color = "#10b981";
                    // Färbe den aktuellen Baum
                    trees[i].style.filter = "grayscale(0%)";
                } else {
                    eAction.textContent = "Keine Aktion";
                    eAction.style.color = "#999";
                }

                i++;
                break;
        }

        stepCounter++;
    }

    function closeTutorial() {
        overlay.style.display = "none";
        i = 0;
        stepCounter = 0;
    }

    nextBtn.onclick = tutorialStep;
    closeBtn.onclick = closeTutorial;
}