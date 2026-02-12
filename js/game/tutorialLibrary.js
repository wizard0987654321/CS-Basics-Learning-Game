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
  if_operators: {
    type: "tutorial",
    title: "Operatoren – Kurzüberblick",
    html: `
      <div style="padding:12px;">
        <h3 style="margin-top:0; margin-bottom:1rem;">Kurze Übersicht: Operatoren in Bedingungen</h3>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom:1.5rem;">
          <!-- Vergleichsoperatoren -->
          <div style="background: rgba(255,255,255,0.04); padding:0.75rem; border-radius:8px; border-left: 3px solid #0074d9;">
            <div style="font-weight:700; color:#0074d9; margin-bottom:0.5rem;">Gleichheit</div>
            <ul style="list-style:none; padding:0; margin:0; font-size:0.85rem;">
              <li style="margin-bottom:0.4rem;"><code style="background:#111; padding:2px 4px; border-radius:3px;">==</code> Gleich (lose)</li>
              <li><code style="background:#111; padding:2px 4px; border-radius:3px;">===</code> Gleich (streng)</li>
            </ul>
          </div>
          
          <!-- Ungleichheitsoperatoren -->
          <div style="background: rgba(255,255,255,0.04); padding:0.75rem; border-radius:8px; border-left: 3px solid #ef4444;">
            <div style="font-weight:700; color:#ef4444; margin-bottom:0.5rem;">Ungleichheit</div>
            <ul style="list-style:none; padding:0; margin:0; font-size:0.85rem;">
              <li style="margin-bottom:0.4rem;"><code style="background:#111; padding:2px 4px; border-radius:3px;">!=</code> Ungleich (lose)</li>
              <li><code style="background:#111; padding:2px 4px; border-radius:3px;">!==</code> Ungleich (streng)</li>
            </ul>
          </div>
          
          <!-- Größer / Kleiner -->
          <div style="background: rgba(255,255,255,0.04); padding:0.75rem; border-radius:8px; border-left: 3px solid #10b981;">
            <div style="font-weight:700; color:#10b981; margin-bottom:0.5rem;">Vergleich</div>
            <ul style="list-style:none; padding:0; margin:0; font-size:0.85rem;">
              <li style="margin-bottom:0.4rem;"><code style="background:#111; padding:2px 4px; border-radius:3px;">&gt;</code> Größer</li>
              <li><code style="background:#111; padding:2px 4px; border-radius:3px;">&lt;</code> Kleiner</li>
            </ul>
          </div>
          
          <!-- Mit Gleichheit -->
          <div style="background: rgba(255,255,255,0.04); padding:0.75rem; border-radius:8px; border-left: 3px solid #f59e0b;">
            <div style="font-weight:700; color:#f59e0b; margin-bottom:0.5rem;">Mit Gleichheit</div>
            <ul style="list-style:none; padding:0; margin:0; font-size:0.85rem;">
              <li style="margin-bottom:0.4rem;"><code style="background:#111; padding:2px 4px; border-radius:3px;">&gt;=</code> Größer oder gleich</li>
              <li><code style="background:#111; padding:2px 4px; border-radius:3px;">&lt;=</code> Kleiner oder gleich</li>
            </ul>
          </div>
        </div>

        <!-- Beispiele -->
        <div style="background: rgba(16,185,129,0.08); border-left: 3px solid #10b981; padding:0.75rem; border-radius:8px; margin-bottom:1rem;">
          <div style="font-weight:700; color:#10b981; margin-bottom:0.5rem;">Beispiele</div>
          <ul style="list-style:none; padding:0; margin:0; font-size:0.85rem; color:#cbd5e1;">
            <li style="margin-bottom:0.25rem;"><code>5 == '5'</code> ist <em>true</em> (lose Gleichheit)</li>
            <li style="margin-bottom:0.25rem;"><code>5 === '5'</code> ist <em>false</em> (streng, Typ zählt)</li>
            <li><code>11 &gt; 10</code> ist <em>true</em> (größer)</li>
          </ul>
        </div>

        <!-- Tipp -->
        <div style="background: rgba(59,130,246,0.08); border-left: 3px solid #0074d9; padding:0.75rem; border-radius:8px;">
          <div style="font-weight:700; color:#0074d9; margin-bottom:0.5rem;">💡 Tipp zur Kurzform</div>
          <p style="margin:0; font-size:0.85rem; color:#cbd5e1;">
            Für Wahrheitswerte (true/false) kannst du kürzer schreiben:
            <br><code style="background:#111; padding:2px 4px; border-radius:3px;">if (hatFarbe)</code> statt <code style="background:#111; padding:2px 4px; border-radius:3px;">if (hatFarbe == true)</code>
          </p>
        </div>
      </div>
    `
  },
  if_intro: {
    type: "tutorial", // We keep the type "tutorial"
    title: "IF-BEDINGUNGEN – Einführung",
    html: `
      <div class="heart-row">
        <div id="vis-bucket" class="visual-item" style="font-size: 3rem; opacity: 0.3; transition: all 0.3s;">
           🎨
        </div>
        <div style="font-size: 3rem; display:flex; align-items:center;">➜</div>
        <div id="vis-tree" class="visual-item" style="font-size: 3rem; filter: grayscale(100%); transition: all 0.5s;">
           🌳
        </div>
      </div>

      <pre class="code-line">
if ( <span class="code-part cond" id="condExpr">hatFarbe</span> ) {
  <span class="code-part body">baumFaerben();</span>
}
      </pre>

      <ul class="explanation-list">
        <li class="exp exp-cond">
          <span id="eCondText">Prüfung:</span> Ist Farbe da?
          (<span id="eVal">false</span>)
        </li>
        <li class="exp exp-body">
          Dann: Führe den Code in { } aus.
        </li>
      </ul>
    `
  },
  combined_if_for: {
    type: "tutorial",
    title: "KOMBINATION: If & For",
    html: `
      <div class="heart-row">
        <div id="tree-0" class="visual-item" style="font-size: 2.5rem; filter: grayscale(100%); transition: all 0.3s;">🌳</div>
        <div id="tree-1" class="visual-item" style="font-size: 2.5rem; filter: grayscale(100%); transition: all 0.3s;">🌳</div>
        <div id="tree-2" class="visual-item" style="font-size: 2.5rem; filter: grayscale(100%); transition: all 0.3s;">🌳</div>
      </div>

      <pre class="code-line">
for (let i = 0; i < 3; i++) {
  <span class="code-part if-block">if (i > 0) {</span>
    <span class="code-part body">farbeGeben();</span>
  }
}
      </pre>

      <ul class="explanation-list">
        <li class="exp exp-loop">
          Durchlauf <span id="eLoopIdx">1</span>
        </li>
        <li class="exp exp-if">
          Ist <span id="eCondCheck">0</span> > 0? <span id="eCondResult">false</span>
        </li>
        <li class="exp exp-body">
          <span id="eAction">Keine Aktion</span>
        </li>
      </ul>
    `
  },
    loops_quiz: {
    type: "quiz", // We use this to tell codeTafel to use the Quiz Engine
    title: "Das Quiz",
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
    title: "Training",
    html: `<div id="task-content">
        <p><strong>Ziel:</strong> <span id="task-goal"></span></p>

        <pre class="code-block-container"><code id="task-code"></code></pre>

        <p id="task-feedback" class="feedback-text"></p>

        <div class="tutorial-controls">
          <button id="checkBtn" class="tutorial-next-btn">Prüfen</button>
        </div>
      </div>`
  }
};