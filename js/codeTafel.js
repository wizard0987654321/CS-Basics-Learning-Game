// Tutorial-Steuerung
window.addEventListener("DOMContentLoaded", () => {
    const overlay   = document.getElementById("tutorialOverlay");
    const nextBtn   = document.getElementById("tutorialNext");
    const closeBtn  = document.getElementById("tutorialClose");

    const hearts    = document.querySelectorAll(".heart");
    const partInit  = document.querySelector(".code-part.init");
    const partCond  = document.querySelector(".code-part.cond");
    const partStep  = document.querySelector(".code-part.step");
    const partBody  = document.querySelector(".code-part.body");

    const expInit   = document.querySelector(".exp-init");
    const expCond   = document.querySelector(".exp-cond");
    const expStep   = document.querySelector(".exp-step");
    const expBody   = document.querySelector(".exp-body");

    let currentStep = 0;
    let loopIndex   = 0; // i für die Schleifen-Demo (0,1,2)

    function resetHighlights() {
        document
            .querySelectorAll(".code-part, .explanation-list li")
            .forEach(el => el.classList.remove("highlight"));
    }

    function showStep(step) {
        resetHighlights();

        switch (step) {
            case 0:
                // Intro: alles sichtbar machen, aber noch ohne Highlights
                gsap.fromTo(".tutorial-card", { scale: 0.8, opacity: 0 }, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.4,
                    ease: "back.out(1.7)"
                });
                break;
            case 1:
                partInit.classList.add("highlight");
                expInit.classList.add("highlight");
                break;
            case 2:
                partCond.classList.add("highlight");
                expCond.classList.add("highlight");
                break;
            case 3:
                partStep.classList.add("highlight");
                expStep.classList.add("highlight");
                break;
            case 4:
                partBody.classList.add("highlight");
                expBody.classList.add("highlight");
                break;
            case 5:
                // Schleifendurchlauf animieren: i=0..2 -> Herzen leuchten
                runLoopDemo();
                break;
            default:
                closeTutorial();
        }
    }

    function runLoopDemo() {
        loopIndex = 0;
        hearts.forEach(h => h.classList.remove("active"));

        function stepLoop() {
            if (loopIndex >= 3) return; // i < 3

            const h = hearts[loopIndex];

            gsap.fromTo(h,
                { scale: 0.5, opacity: 0.3 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.4,
                    onStart() { h.classList.add("active"); }
                }
            );

            loopIndex++;
            if (loopIndex < 3) {
                setTimeout(stepLoop, 500);
            }
        }

        stepLoop();
    }

    function openTutorial() {
        overlay.style.display = "flex";
        currentStep = 0;
        showStep(0);
    }

    function closeTutorial() {
        overlay.style.display = "none";
    }

    nextBtn.addEventListener("click", () => {
        currentStep++;
        showStep(currentStep);
    });

    closeBtn.addEventListener("click", closeTutorial);

    // ----------------- Anbindung an deine A-Taste -----------------
    const buttonA = document.getElementById("btnA");
    if (buttonA) {
        buttonA.addEventListener("click", (e) => {
            buttonA.style.zIndex="100"
            e.preventDefault();
            openTutorial();
        });
    }
});
