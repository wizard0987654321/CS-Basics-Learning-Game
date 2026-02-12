import { levelsConfig } from './levels.js';

let globalClickCounter = 0;
let grayscaleVal = 100;

export function resetGrayscale() {
  grayscaleVal = 100;
  syncTreesColor(100);
 /* console.log("New World reached: Grayscale reset to 100%");*/
}

function syncTreesColor(value) {
  const allTrees = document.querySelectorAll('.trees-layer');
  allTrees.forEach(img => {
    img.style.filter = `grayscale(${value}%)`;
  });
}

export function initColorRestoration(section, levelConfig) {
  const btn = section.querySelector('.color-btn');
  const trees = section.querySelector('.trees-layer');
  const messageElement = section.querySelector('.level-message');

  trees.style.filter = `grayscale(${grayscaleVal}%)`;

  const handleRestoration = () => {
    if (levelConfig.completed) return;
    levelConfig.completed = true;

    if (btn) btn.style.display = 'none';

    // Reduce grayscale by 15%
    globalClickCounter++;

    if (grayscaleVal <= 55) {
      // If we are at 55% or less, go straight to full color
      grayscaleVal = 0;
    } else {
      // Otherwise, just decrease by the standard 15%
      grayscaleVal = Math.max(0, grayscaleVal - 15);
    }

    syncTreesColor(grayscaleVal);

    if (messageElement && levelConfig.sunMessage) {
      // 1. Get the values, but default to empty string if null/undefined
      const initial = levelConfig.sunMessage.initial || "";
      const completed = levelConfig.sunMessage.completed || "";

      // 2. Control logic: Only build HTML if at least one part exists
      let finalHTML = "";

      if (initial.trim()) {
        finalHTML += `<div>${initial}</div>`;
      }

      if (completed.trim()) {
        // If there was initial text, add a gap, otherwise just show completed
        const gap = finalHTML !== "" ? "<br/>" : "";
        finalHTML += `${gap}<span class="success-extra">${completed}</span>`;
      }

      // 3. Render and Display control
      if (finalHTML !== "") {
        messageElement.innerHTML = finalHTML;
        messageElement.style.display = "block";

        // Only animate if the 'success-extra' part was actually created
        const extraPart = messageElement.querySelector('.success-extra');
        if (extraPart) {
          gsap.from(extraPart, {
            opacity: 0,
            y: 10,
            duration: 1.8
          });
        }
      } else {
        // If both are empty or null, ensure the box stays hidden
        messageElement.style.display = "none";
      }
    }


   // console.log(`Success! Level ${levelConfig.id} restored. World Grayscale: ${grayscaleVal}%`);

    // --- NEW: If all levels are completed, dispatch `gameCompleted` ---
    try {
      if (Array.isArray(levelsConfig) && levelsConfig.length > 0) {
        const allDone = levelsConfig.every(l => l.completed === true);
        if (allDone) {
          console.log('All levels completed — dispatching gameCompleted');
          document.dispatchEvent(new CustomEvent('gameCompleted', { detail: { when: Date.now() } }));
        }
      }
    } catch (err) {
     // console.warn('Error checking levelsConfig for completion', err);
    }
  };

  // Button still works as a manual override
  if (btn) btn.addEventListener('click', handleRestoration);

  document.addEventListener("tutorialCompleted", (e) => {
    // Check if the ID from the tutorial matches this level section
    if (e.detail && e.detail.id === levelConfig.id) {
      handleRestoration();
    }
  });
}