// js/levelLoader.js
import { levelsConfig } from './levels.js';
import { initAppleInteractions } from './appleManagerTest.js';
import { initColorRestoration } from './colorManager.js';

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
  ${/* <button class="color-btn">Restore Color</button> */ ""}
  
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

    if (typeof level.onInit === 'function') {
      level.onInit(section, level);
    }

    initColorRestoration(section, level);

    worldContainer.appendChild(section);
  });

  return levelsConfig.length;
}

