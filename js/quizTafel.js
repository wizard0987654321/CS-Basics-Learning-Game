// js/quizTafel.js
import { quizPool } from './quizpool.js';
import { pickUniqueQuestions } from './pickUniqueQuestions.js';

// js/quizTafel.js

export function startQuiz(card, levelId) {
    let lives = 3;
    let currentIndex = 0;
    const questions = pickUniqueQuestions(quizPool, 3);

    const weiterBtn = document.getElementById("tutorialNext");
    const closeBtn = document.getElementById("tutorialClose");
    
    const frageEl = card.querySelector(".quizFragen");
    const antwortenEl = card.querySelector("#antworten");
    const resultEl = card.querySelector("#quizResult");
    
    // We select the ".heart" elements just like in the tutorial
    const hearts = card.querySelectorAll(".heart");

    function updateHearts() {
        hearts.forEach((h, i) => {
            if (i < lives) {
                // Keep or make active
                if (!h.classList.contains("active")) {
                    h.classList.add("active");
                    gsap.fromTo(h, { scale: 0.5 }, { scale: 1, duration: 0.3 });
                }
            } else {
                // If this heart should be "lost"
                if (h.classList.contains("active")) {
                    // Small "shrink" animation before removing the class
                    gsap.to(h, { 
                        scale: 1.3, 
                        duration: 0.1, 
                        onComplete: () => {
                            h.classList.remove("active");
                            gsap.to(h, { scale: 1, duration: 0.2 });
                        } 
                    });
                }
            }
        });
    }

    function renderQuestion() {
        const q = questions[currentIndex];
        frageEl.textContent = `Frage ${currentIndex + 1}/${questions.length}: ${q.question}`;
        
        antwortenEl.innerHTML = "";
        q.answers.forEach((ans, idx) => {
            const btn = document.createElement("button");
            btn.className = "quiz-opt-btn";
            btn.textContent = ans.text;
            btn.onclick = () => {
                card.querySelectorAll(".quiz-opt-btn").forEach(b => b.classList.remove("selected"));
                btn.classList.add("selected");
                btn.dataset.correct = ans.correct;
            };
            antwortenEl.appendChild(btn);
        });
    }

    weiterBtn.onclick = () => {
        const selected = card.querySelector(".quiz-opt-btn.selected");
        if (!selected) return;

        const isCorrect = selected.dataset.correct === "true";

        if (!isCorrect) {
            lives--;
            updateHearts(); // This removes the .active class
            
            // Shake the card to show error
            gsap.fromTo(card, { x: -10 }, { x: 10, duration: 0.05, repeat: 5, yoyo: true });
            
            if (lives <= 0) return endGame(false);
        } else {
            // Success animation for correctly answered question
            currentIndex++;
            if (currentIndex >= questions.length) {
                endGame(true);
            } else {
                renderQuestion();
            }
        }
    };

    closeBtn.onclick = () => {
        document.getElementById("tutorialOverlay").style.display = "none";
    };

    function endGame(win) {
        frageEl.style.display = "none";
        antwortenEl.style.display = "none";
        weiterBtn.style.display = "none";
        
        resultEl.style.display = "block";
        resultEl.className = win ? "quiz-result win" : "quiz-result lose";
        resultEl.textContent = win ? "🎉 Quiz bestanden!" : "❌ Keine Herzen mehr übrig!";
    
        if (win) {
            const event = new CustomEvent("tutorialCompleted", { 
                detail: { id: levelId } 
            });
            document.dispatchEvent(event);
        }
    }

    // Initial state: ensure hearts are active at start
    updateHearts();
    renderQuestion();
}