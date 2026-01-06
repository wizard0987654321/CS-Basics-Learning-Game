let globalClickCounter = 0;
let grayscaleVal = 100;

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
    grayscaleVal = Math.max(0, grayscaleVal - 15);

    syncTreesColor(grayscaleVal);
    if (messageElement) messageElement.style.display = "block";
    
    console.log(`Success! Level ${levelConfig.id} restored. World Grayscale: ${grayscaleVal}%`);
  };

  // Button still works as a manual override
  if (btn) btn.addEventListener('click', handleRestoration);

  // --- NEW: Listen for the ID-specific event ---
  document.addEventListener("tutorialCompleted", (e) => {
    // Check if the ID from the tutorial matches this level section
    if (e.detail && e.detail.id === levelConfig.id) {
      handleRestoration();
    }
  });
}