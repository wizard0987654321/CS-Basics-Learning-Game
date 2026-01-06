// js/tutorialLogic.js

export function initTutorialLogic(card) {
// js/tutorialLogic.js

    export function initTutorialLogic(card) {
        const overlay  = document.getElementById("tutorialOverlay");
        const nextBtn  = document.getElementById("tutorialNext");
        const closeBtn = document.getElementById("tutorialClose");
        const btnA     = document.getElementById("btnA");

        const hearts   = document.querySelectorAll(".heart");

        const partInit = document.querySelector(".code-part.init");
        const partCond = document.querySelector(".code-part.cond");
        const partBody = document.querySelector(".code-part.body");
        const partStep = document.querySelector(".code-part.step");

        const expInit  = document.querySelector(".exp-init");
        const expCond  = document.querySelector(".exp-cond");
        const expBody  = document.querySelector(".exp-body");
        const expStep  = document.querySelector(".exp-step");

        const eI    = document.getElementById("eI");
        const eCond = document.getElementById("eCond");
        const eHearts = document.getElementById("eHearts");


        // ---------------- STATE ----------------
        let stepCounter = 0; // zählt Micro-Schritte
        let i = 0;
        const max = 3;

        function resetHighlights() {
            document
                .querySelectorAll(".code-part, .explanation-list li")
                .forEach(el => el.classList.remove("highlight"));
        }
        function syncExplanation() {
            eI.textContent = i;
            eCond.textContent = i;
            eHearts.textContent = Math.min(i + 1, 3); // oder i, je nach Logik
        }



        function setHeartsFilled(value) {
            const filled = Math.max(0, Math.min(value, hearts.length));
            hearts.forEach(h => h.classList.remove("active"));

            for (let idx = 0; idx < filled; idx++) {
                hearts[idx].classList.add("active");
            }
        }
        function tutorialStep() {
            resetHighlights();
            syncExplanation();

            const phase = stepCounter % 4;
            // 0 init | 1 cond | 2 body | 3 step

            if (phase === 1 && !(i < max)) {
                closeTutorial();
                return;
            }

            switch (phase) {
                case 0:
                    partInit.classList.add("highlight");
                    expInit.classList.add("highlight");
                    break;

                case 1:
                    partCond.classList.add("highlight");
                    expCond.classList.add("highlight");
                    break;

                case 2:
                    partBody.classList.add("highlight");
                    expBody.classList.add("highlight");

                    // count(i) soll i Herzen zeigen:
                    setHeartsFilled(i+1);

                    break;


                case 3:
                    partStep.classList.add("highlight");
                    expStep.classList.add("highlight");
                    setTimeout(() => i++, 200);
                    break;
            }

            stepCounter++;
        }

        function openTutorial() {
            overlay.style.display = "flex";
            stepCounter = 0;
            i = 0;
            resetHighlights();
            syncExplanation();
            hearts.forEach(h => h.classList.remove("active"));

            gsap.fromTo(".tutorial-card",
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
            );
        }

        function closeTutorial() {
            overlay.style.display = "none";
        }

        nextBtn.addEventListener("click", tutorialStep);
        closeBtn.addEventListener("click", closeTutorial);

        btnA.addEventListener("click", (e) => {
            e.preventDefault();
            openTutorial();
        });

    }}