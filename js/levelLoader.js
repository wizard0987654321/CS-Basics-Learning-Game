// js/levelLoader.js
import { initAppleInteractions } from './appleManagerTest.js';
import { initColorRestoration } from './colorManager.js';

export const levelsConfig = [
  {
    id: "level-1.1",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees1.svg",
    hasBoard: true,
    boardButtonText: "A",
    overlaySource: "loops_intro",
    sunMessage: {
    initial: "Willkommen! Schau dir die Tafel an.", // Shows on enter
    completed: "Gut gemacht! Die Welt wird bunter." // Shows after tutorial
  },
    completed: false
  },
  {
    id: "level-1.2",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds2.svg",
    treesImage: "assets/game/trees2.svg",
    hasBoard: true,
    boardButtonText: "B",
    overlaySource: "loops_quiz",
    sunMessage: {
    initial: "", // Nothing shows at first
    completed: "Das Quiz war spitze!" // Shows only after completion
  },
    completed: false
  },
  {
    id: "level-1.3",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/trees3.svg",
    hasBoard: false,
    sunMessage: {
    initial: "Sammle alle Äpfel!", // Shows at first
    completed: "" // Message disappears after completion
  },
    completed: false,
    interactableObjects: [
      {
        id: "apple-1",
        image: "assets/game/apple7.png",
        position: { x: 30, y: 40 }
      },
      {
        id: "apple-2",
        image: "assets/game/apple7.png",
        position: { x: 50, y: 30 }
      },
      {
        id: "apple-3",
        image: "assets/game/apple7.png",
        position: { x: 70, y: 35 }
      }
    ]
  },
  {
    id: "level-1-4",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees4.svg",
    hasBoard: true,
    boardImage: "assets/game/character2.svg",
    boardButtonText: "D",
    overlaySource: "for_tasks",
    sunMessage: "1.4 Level, du hast erfolgreich tutorial gelesen, jetzt mache weiter und finde die neue Herausforderungen", // The world speaks...
    completed: false
  },
  {
    id: "level-2.1",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees4.svg",
    hasBoard: true,
    boardButtonText: "C",
    overlaySource: "loops_intro",
    sunMessage: "2.1 Level, Willkommen im neuen Abschnitt!",
    completed: false
  },
  {
    id: "level-2.2",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees4.svg",
    hasBoard: true,
    boardButtonText: "D",
    overlaySource: "loops_quiz",
    sunMessage: "2.2 Level, bleib dran!",
    completed: false
  },
  {
    id: "level-2.3",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees4.svg",
    hasBoard: false,
    sunMessage: "2.3 Level, die Welt verändert sich...",
    completed: false
  },
  {
    id: "level-2.4",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees4.svg",
    hasBoard: false,
    sunMessage: "2.4 Level, du hast das Ende erreicht!",
    completed: false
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
    const initialText = level.sunMessage?.initial || "";
    const displayStyle = initialText ? "block" : "none";

    const interactablesHTML = level.interactableObjects
      ? level.interactableObjects.map(obj => `
      <img 
        src="${obj.image}" 
        id="${obj.id}" 
        class="interactable-apple" 
        style="position: absolute; left: ${obj.position.x}%; top: ${obj.position.y}%;"
      >
    `).join('')
      : '';

      const triggerImg = level.boardImage || "assets/game/holztafel.png";

    let boardHTML = level.hasBoard ? `
    <div class="holzTafeldiv">
      <img id="${level.id}Object" class="interactable-object" src="${triggerImg}" alt="Board">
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

  <div class="level-message" style="display: ${displayStyle}">${initialText}</div>
  
  <img src="${level.cloudImage}" class="cloud-layer" alt="Clouds">
  <img src="${level.treesImage}" class="trees-layer" alt="Trees">

  <div class="interactables-container">
        ${interactablesHTML}
      </div>
`;

    if (level.interactableObjects) {
      initAppleInteractions(section, level);
    }

    initColorRestoration(section, level);

    worldContainer.appendChild(section);
  });

  return levelsConfig.length;
}

