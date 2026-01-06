// js/tutorialLibrary.js

export const tutorialLibrary = {
  loops_intro: {
    type: "tutorial",
    title: "SCHLEIFEN – Einführung",
    html: `
      <div class="heart-row">
            <div class="heart" data-index="0"></div>
            <div class="heart" data-index="1"></div>
            <div class="heart" data-index="2"></div>
          </div>

          <pre class="code-line">
for (
  <span class="code-part init">let i = 0;</span>
  <span class="code-part cond">i &lt; 3;</span>
  <span class="code-part step">i++</span>
) {
  <span class="code-part body">herzenAuffüllen();</span>
}</pre>

          <!-- ERKLÄRUNGEN (DYNAMISCH) -->
          <ul class="explanation-list">
            <li class="exp exp-init">
              let i = <span id="eI">0</span> → Startwert
            </li>
            <li class="exp exp-cond">
              <span id="eCond">0</span> &lt; 3 → Bedingung
            </li>
            <li class="exp exp-body">
              Heart aufgefüllt (<span id="eHearts">0</span>/3)
            </li>
            <li class="exp exp-step">
              i++ → Zählweise
            </li>
          </ul>
    `
  },
    loops_quiz: {
    type: "quiz", // We use this to tell codeTafel to use the Quiz Engine
    title: "SCHLEIFEN – Das Quiz",
    html: `
      <div class="heart-row">
        <div class="heart active" data-index="0"></div>
        <div class="heart active" data-index="1"></div>
        <div class="heart active" data-index="2"></div>
      </div>
      <div id="quizText" class="quiz-Aufgaben">
        <div class="quizFragen">Lade Fragen...</div>
        <div id="antworten"></div>
      </div>
      <div id="quizResult" class="quiz-result" style="display:none; margin-top: 10px"></div>
    `
  },
  for_tasks: {
    type: "tasks",
    title: "SCHLEIFEN – Training",
    html: `<div id="task-content">
        <p><strong>Ziel:</strong> <span id="task-goal"></span></p>

        <pre class="code-block-container">
          <code id="task-code"></code>
        </pre>

        <p id="task-feedback" class="feedback-text"></p>

        <div class="tutorial-controls">
          <button id="checkBtn" class="tutorial-next-btn">Prüfen</button>
        </div>
      </div>`
  }
};