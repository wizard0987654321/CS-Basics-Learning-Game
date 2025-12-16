// js/levelLoader.js

// 1. Configuration: Define your levels here
const levelsConfig = [
  {
    id: "level-1",
    bgImage: "assets/landscapePic2_normal.png",
    cloudImage: "assets/clouds1.svg",
    treesImage: "assets/trees1.svg",
    // This custom property determines if we render the board
    hasBoard: true 
  },
  {
    id: "level-2",
    bgImage: "assets/landscapePic1_river.png",
    cloudImage: "assets/clouds2.svg",
    treesImage: "assets/trees2.svg",
    hasBoard: false
  },
  {
    id: "level-3",
    bgImage: "assets/landscapePic2_normal.png",
    cloudImage: "assets/clouds3.svg",
    treesImage: "assets/trees3.svg",
    hasBoard: false
  },
  {
    id: "level-4",
    bgImage: "assets/landscapePic2_normal.png",
    cloudImage: "assets/clouds4.svg",
    treesImage: "assets/trees4.svg",
    hasBoard: false
  }
];

// 2. The Generator Function
export function initLevels() {
  const worldContainer = document.querySelector('.world-container');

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
          <img id="holztafel" src="assets/holztafel.png" alt="Board">
          <button id="btnA" class="game-button">A</button>
        </div>
      `;
    }

    // 2. Construct the full HTML for this section
    section.innerHTML = `
      ${boardHTML}
      <img src="${level.bgImage}" class="bg-layer" alt="Background">
      
      <div class="sun-wrapper">
        <img src="assets/sunRays.svg" class="sun-rays" alt="Sun Rays">
        <img src="assets/sunCircle.svg" class="sun-core" alt="Sun Core">
      </div>
      
      <img src="${level.cloudImage}" class="cloud-layer" alt="Clouds">
      <img src="${level.treesImage}" class="trees-layer" alt="Trees">
    `;

    // Append to the world
    worldContainer.appendChild(section);
  });

  console.log(`World generated with ${levelsConfig.length} levels.`);
  
  // Return the count so your main game logic knows how many rooms there are
  return levelsConfig.length;
}