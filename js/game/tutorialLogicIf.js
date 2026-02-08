// js/tutorialLogicIf.js

export function initIfTutorialLogic(card, levelId) {
    const overlay = document.getElementById("tutorialOverlay");
    const nextBtn = document.getElementById("tutorialNext");
    const closeBtn = document.getElementById("tutorialClose");

    // Elements defined in the HTML we created
    const bucket = document.getElementById("vis-bucket");
    const tree = document.getElementById("vis-tree");
    
    // Code parts
    const partCond = document.querySelector(".code-part.cond");
    const partBody = document.querySelector(".code-part.body");

    // Explanation parts
    const expCond = document.querySelector(".exp-cond");
    const expBody = document.querySelector(".exp-body");
    const eVal = document.getElementById("eVal");

    // --- STATE ---
    let stepCounter = 0;
    let hatFarbe = false; // We start with NO paint
    let runCount = 0;     // We will run the simulation twice (False then True)

    function resetHighlights() {
        document.querySelectorAll(".code-part, .explanation-list li")
            .forEach(el => el.classList.remove("highlight"));
    }

    function tutorialStep() {
        resetHighlights();

        // There are 3 phases: 
        // 0: Check Condition
        // 1: Result (Skip or Enter)
        // 2: Reset/Loop

        const phase = stepCounter % 3;

        switch (phase) {
            case 0: // HIGHLIGHT CONDITION
                partCond.classList.add("highlight");
                expCond.classList.add("highlight");
                
                // Update text based on variable
                eVal.textContent = hatFarbe.toString();
                eVal.style.color = hatFarbe ? "#2ecc71" : "#e74c3c"; // Green or Red text
                
                // Visual feedback: Is bucket active?
                if(hatFarbe) {
                    bucket.classList.add("active");
                    bucket.style.opacity = "1";
                } else {
                    bucket.classList.remove("active");
                    bucket.style.opacity = "0.3";
                }
                break;

            case 1: // EXECUTION
                if (hatFarbe === true) {
                    // TRUE: Enter Body
                    partBody.classList.add("highlight");
                    expBody.classList.add("highlight");
                    
                    // Visual: Color the tree!
                    tree.style.filter = "grayscale(0%)";
                    tree.style.transform = "scale(1.1)";
                    expBody.innerHTML = "Wahr! <br>-> baumFaerben() ausgeführt.";
                } else {
                    // FALSE: Skip Body
                    expCond.innerHTML = "Prüfung: Ist Farbe da? (<span style='color:red'>false</span>) <br>-> Überspringe { }";
                    // Visual: Tree stays gray
                    tree.style.filter = "grayscale(100%)";
                    tree.style.transform = "scale(1)";
                }
                break;

            case 2: // RESET FOR NEXT RUN OR FINISH
                if (runCount === 0) {
                    // Setup for Run 2 (Success Case)
                    alert("Gut! Aber wir hatten keine Farbe. Probieren wir es jetzt mit Farbe!");
                    hatFarbe = true;
                    runCount++;
                    stepCounter = -1; // Will become 0 after i++
                    
                    // Reset visuals for smooth transition
                    resetHighlights();
                    expCond.innerHTML = "Prüfung: Ist Farbe da? (<span id='eVal'>...</span>)";
                } else {
                    // FINISHED
                    const event = new CustomEvent("tutorialCompleted", { 
                        detail: { id: levelId } 
                    });
                    document.dispatchEvent(event);
                    closeTutorial();
                    return;
                }
                break;
        }

        stepCounter++;
    }

    function closeTutorial() {
        overlay.style.display = "none";
        // Reset state for next opening
        runCount = 0;
        hatFarbe = false;
        stepCounter = 0;
    }

    nextBtn.onclick = tutorialStep; // Use onclick to overwrite old listeners
    closeBtn.onclick = closeTutorial;
    
    // Start the first step immediately or wait for click? 
    // Usually waiting for click is better, but let's reset visuals first
    resetHighlights();
}