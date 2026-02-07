// js/combinedIfForTutorialLogic.js

export function initCombinedLogic(card, levelId) {
    const nextBtn = document.getElementById("tutorialNext");
    const closeBtn = document.getElementById("tutorialClose");
    const overlay = document.getElementById("tutorialOverlay");

    // Elements
    const trees = [document.getElementById("tree-0"), document.getElementById("tree-1")];
    const eTreeIdx = document.getElementById("eTreeIdx");
    const eTreeIdx2 = document.getElementById("eTreeIdx2");
    const eIsGray = document.getElementById("eIsGray");

    const partIf = document.querySelector(".if-block");
    const partBody = document.querySelector(".body");
    const expLoop = document.querySelector(".exp-loop");
    const expIf = document.querySelector(".exp-if");
    const expBody = document.querySelector(".exp-body");

    // State
    let stepCounter = 0;
    let i = 0;
    const maxTrees = 2;

    function resetHighlights() {
        document.querySelectorAll(".code-part, .explanation-list li")
            .forEach(el => el.classList.remove("highlight"));
    }

    function tutorialStep() {
        resetHighlights();

        // 3 steps per tree: 1. Loop/Selection, 2. If-Check, 3. Paint/Body
        const phase = stepCounter % 3;

        if (i >= maxTrees) {
            const event = new CustomEvent("tutorialCompleted", { detail: { id: levelId } });
            document.dispatchEvent(event);
            closeTutorial();
            return;
        }

        switch (phase) {
            case 0: // LOOP STEP
                expLoop.classList.add("highlight");
                eTreeIdx.textContent = i;
                trees[i].style.transform = "scale(1.2)";
                if (i > 0) trees[i-1].style.transform = "scale(1)";
                break;

            case 1: // IF CHECK
                partIf.classList.add("highlight");
                expIf.classList.add("highlight");
                eTreeIdx2.textContent = i;
                eIsGray.textContent = "true";
                break;

            case 2: // BODY EXECUTION
                partBody.classList.add("highlight");
                expBody.classList.add("highlight");
                trees[i].style.filter = "grayscale(0%)";
                
                // Prepare for next tree iteration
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