// js/levelLoader.js

const levelsConfig = [
  {
    id: "level-1.1",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees1.svg",
    hasBoard: true,
    boardButtonText: "A",
    overlaySource: "loops_intro",
    sunMessage: "1.1 Level, du hast erfolgreich tutorial gelesen, jetzt mache weiter und finde die neue Herausforderungen" // The world speaks...
  },
  {
    id: "level-1.2",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds2.svg",
    treesImage: "assets/game/trees2.svg",
    hasBoard: true,
    boardButtonText: "B",
    overlaySource: "loops_quiz",
    sunMessage: "1.2 Level, du hast erfolgreich tutorial gelesen, jetzt mache weiter und finde die neue Herausforderungen" // The world speaks...
  },
  {
    id: "level-1.3",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/trees3.svg",
    hasBoard: false,
    sunMessage: "1.3 Level, du hast erfolgreich tutorial gelesen, jetzt mache weiter und finde die neue Herausforderungen" // The world speaks...
  },
  {
    id: "level-1.4",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees4.svg",
    hasBoard: false,
    sunMessage: "1.4 Level, du hast erfolgreich tutorial gelesen, jetzt mache weiter und finde die neue Herausforderungen" // The world speaks...
  }
];

export function initLevels() {
  const worldContainer = document.querySelector('.world-container');
  let clickCounter = 0;
  let grayscaleVal = 100;

  worldContainer.innerHTML = '';

  levelsConfig.forEach((level) => {
    const section = document.createElement('section');
    section.id = level.id;
    section.className = 'level-section';

    let boardHTML = level.hasBoard ? `
    <div class="holzTafeldiv">
      <img id="holztafel" class="interactable-object" src="assets/game/holztafel.png" alt="Board">
      <button class="game-button tutorial-trigger" data-tutorial="${level.overlaySource}">
        ${level.boardButtonText}
      </button> 
    </div>` : '';

    section.innerHTML = `
  ${boardHTML}
  <button class="color-btn">Restore Color</button>
  
  <img src="${level.bgImage}" class="bg-layer" alt="Background">
  
  <div class="sun-wrapper">
    <img src="assets/game/sunRays.svg" class="sun-rays" alt="Sun Rays">
    <img src="assets/game/sunCircle.svg" class="sun-core" alt="Sun Core">
  </div>

  <div class="level-message">${level.sunMessage}</div>
  
  <img src="${level.cloudImage}" class="cloud-layer" alt="Clouds">
  <img src="${level.treesImage}" class="trees-layer" alt="Trees">
`;

    // ... (Keep your existing color restoration logic here)
    const btn = section.querySelector('.color-btn');
    const trees = section.querySelector('.trees-layer');
    const messageElement = section.querySelector('.level-message');
    trees.style.filter = `grayscale(100%)`;

    btn.addEventListener('click', () => {
      btn.style.display = 'none';
      clickCounter++;
      grayscaleVal = (clickCounter >= 4) ? 0 : grayscaleVal - 15;
      document.querySelectorAll('.trees-layer').forEach(img => {
        img.style.filter = `grayscale(${grayscaleVal}%)`;
        messageElement.style.display = "block";
      });
    });

    worldContainer.appendChild(section);
  });

  return levelsConfig.length;
}