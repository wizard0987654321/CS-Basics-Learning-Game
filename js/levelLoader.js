// js/levelLoader.js

// 1. Configuration: Define your levels here
const levelsConfig = [
  {
    id: "level-1",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees1.svg",
    // This custom property determines if we render the board
    hasBoard: true 
  },
  {
    id: "level-2",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds2.svg",
    treesImage: "assets/game/trees2.svg",
    hasBoard: false
  },
  {
    id: "level-3",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/trees3.svg",
    hasBoard: false
  },
  {
    id: "level-4",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees4.svg",
    hasBoard: false
  }
];

// 2. The Generator Function
export function initLevels() {
  const worldContainer = document.querySelector('.world-container');
  // variables created for click tracking and grayscale value
  let clickCounter = 0;
  let grayscaleVal = 100;

  // Clear container just in case
  worldContainer.innerHTML = ''; 

  levelsConfig.forEach((level) => {
    // Create the main section element
    const section = document.createElement('section');
    section.id = level.id;
    section.className = 'level-section';

    // 1. Render Special Items (like the Board in Level 1)
    let boardHTML = '';
    if (level.hasBoard) {
      boardHTML = `
        <div id="holzTafeldiv">
          <img id="holztafel" src="assets/game/holztafel.png" alt="Board">
          <button id="btnA" class="game-button">A</button>
        </div>
      `;
    }

    // 2. Construct the full HTML for this section
    section.innerHTML = `
      ${boardHTML}

      <button class="color-btn">Restore Color</button>

      <img src="${level.bgImage}" class="bg-layer" alt="Background">
      
      <div class="sun-wrapper">
        <img src="assets/game/sunRays.svg" class="sun-rays" alt="Sun Rays">
        <img src="assets/game/sunCircle.svg" class="sun-core" alt="Sun Core">
      </div>
      
      <img src="${level.cloudImage}" class="cloud-layer" alt="Clouds">
      <img src="${level.treesImage}" class="trees-layer" alt="Trees">
    `;

    // functionality for the color button, color restore
    const btn = section.querySelector('.color-btn');
    const trees = section.querySelector('.trees-layer');

    // Initial state for this specific section
    trees.style.filter = `grayscale(100%)`;

    // 3. click event
    btn.addEventListener('click', () => {
      // Hide the current button
      btn.style.display = 'none';

      // Increment global counter
      clickCounter++;

      // Update the global grayscale variable
      if (clickCounter >= 4) {
        grayscaleVal = 0;
      } else {
        grayscaleVal -= 15;
      }

      const allTrees = document.querySelectorAll('.trees-layer');
      allTrees.forEach((img) => {
        img.style.filter = `grayscale(${grayscaleVal}%)`;
      });

      console.log(`Click ${clickCounter}: New Grayscale is ${grayscaleVal}%`);
    });

    // Append to the world
    worldContainer.appendChild(section);
  });

  console.log(`World generated with ${levelsConfig.length} levels.`);
  
  // Return the count so your main game logic knows how many rooms there are
  return levelsConfig.length;
}