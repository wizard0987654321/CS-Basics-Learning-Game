// js/uiQuiz.js

// 1. Import all pools
import { quizPool1 } from '../quizPools/quizPool1.js';
import { quizPool2 } from '../quizPools/quizPool2.js';
import { quizPool3 } from '../quizPools/quizPool3.js'; 
import { quizPool4 } from '../quizPools/quizPool4.js';

import { pickUniqueQuestions } from './pickUniqueQuestions.js';

// 2. Map Levels to Pools
// We match the "Main Level ID" (e.g., "level-1") to the pool
const poolRegistry = {
    "level-1": quizPool1,
    "level-2": quizPool2,
    "level-3": quizPool3,
    "level-4": quizPool4
};

// Helper to find the right pool
function getPoolForLevel(levelId) {
    if (!levelId) return quizPoolLevel1; // Fallback

    // levelId is usually "level-1.2". We want "level-1".
    const mainLevel = levelId.split('.')[0]; 
    
    return poolRegistry[mainLevel] || quizPoolLevel1;
}

export function startQuiz(card, levelId) {
    let lives = 3;
    let currentIndex = 0;

    // --- DYNAMIC SELECTION HERE ---
    const selectedPool = getPoolForLevel(levelId);
    
    // Pick questions from the selected pool
    const questions = pickUniqueQuestions(selectedPool, 1);

    const weiterBtn = document.getElementById("tutorialNext");
    const closeBtn = document.getElementById("tutorialClose");
    const frageEl = card.querySelector(".quizFragen");
    const antwortenEl = card.querySelector("#antworten");
    const resultEl = card.querySelector("#quizResult");
    const hearts = card.querySelectorAll(".heart");

    function updateHearts() {
        hearts.forEach((h, i) => {
            if (i < lives) {
                if (!h.classList.contains("active")) {
                    h.classList.add("active");
                    gsap.fromTo(h, { scale: 0.5 }, { scale: 1, duration: 0.3 });
                }
            } else {
                if (h.classList.contains("active")) {
                    gsap.to(h, { 
                        scale: 1.3, duration: 0.1, 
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
        // If pool is empty or error
        if(!questions || questions.length === 0) {
            frageEl.textContent = "Keine Fragen gefunden!";
            return;
        }

        const q = questions[currentIndex];
        frageEl.innerHTML = `Frage ${currentIndex + 1}/${questions.length}: ${q.question.replace(/\n/g, '<br>')}`;
        
        antwortenEl.innerHTML = "";
        q.answers.forEach((ans) => {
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

    // ... Rest of your existing logic (weiterBtn.onclick, closeBtn.onclick, endGame) ...
    // (Copy your existing weiterBtn logic here exactly as it was)
    
    weiterBtn.onclick = () => {
        const selected = card.querySelector(".quiz-opt-btn.selected");
        if (!selected) return;

        const isCorrect = selected.dataset.correct === "true";

        if (!isCorrect) {
            lives--;
            updateHearts();
            gsap.fromTo(card, { x: -10 }, { x: 10, duration: 0.05, repeat: 5, yoyo: true });
            if (lives <= 0) return endGame(false);
        } else {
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
        
        if (win) {
            resultEl.innerHTML = `
                <div style="text-align:center; padding: 20px;">
                    <h2 style="margin: 0 0 10px 0; font-size: 24px; color: #10b981"> Quiz bestanden!</h2>
                    <p style="margin: 0 0 20px 0; color: #6b7280;">Hervorragend! Du hast alle Fragen richtig beantwortet.</p>
                    <button id="quizCloseBtn" class="tutorial-next-btn">Weiter</button>
                </div>
            `;
            resultEl.className = "quiz-result win";
            
            const closeBtn = resultEl.querySelector("#quizCloseBtn");
            if (closeBtn) {
                closeBtn.addEventListener("click", () => {
                    document.getElementById("tutorialOverlay").style.display = "none";
                });
            }
            
            const event = new CustomEvent("tutorialCompleted", { detail: { id: levelId } });
            document.dispatchEvent(event);
        } else {
            resultEl.innerHTML = `
                <div style="text-align:center; padding: 20px;">
                    <h2 style="margin: 0 0 10px 0; font-size: 24px; color: red"> Quiz nicht bestanden</h2>
                    <p style="margin: 0 0 20px 0; color: #6b7280;">Keine Herzen mehr übrig. Versuche es erneut!</p>
                    <button id="quizRetryBtn" class="tutorial-next-btn">Schließen</button>
                </div>
            `;
            resultEl.className = "quiz-result lose";
            
            const retryBtn = resultEl.querySelector("#quizRetryBtn");
            if (retryBtn) {
                retryBtn.addEventListener("click", () => {
                    document.getElementById("tutorialOverlay").style.display = "none";
                });
            }
        }
    }

    updateHearts();
    renderQuestion();
}