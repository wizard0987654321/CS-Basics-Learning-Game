// js/levelLoader.js
import { initAppleInteractions } from './appleManagerTest.js';
import { initColorRestoration } from './colorManager.js';

export const levelsConfig = [
  {
    id: "level-4.1",
    bgImage: "assets/game/landscape2.2.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees4.1.png",
    hasBoard: true,
    boardButtonText: "A",
    overlaySource: "if_intro",
    sunMessage: {
    initial: "Willkommen, codeChameleon! Deine Feinde haben der Welt die Farben genommen. Lerne zu coden und gib sie zurück. Starte beim ersten Tutorial.", 
    completed: "Gut gemacht! Die Welt wird langsam, aber sicher wieder farbig. Mach weiter mit deiner Reise und beantworte die Fragen." 
  },
    completed: false
  },
  {
    id: "level-4.2",
    bgImage: "assets/game/landscape2.2.png",
    cloudImage: "assets/game/clouds2.svg",
    treesImage: "assets/game/trees4.2.png",
    hasBoard: true,
    boardButtonText: "B",
    overlaySource: "loops_quiz",
    sunMessage: {
    initial: "", 
    completed: "Perfekt! Du hast das erste Quiz erfolgreich bestanden." // Shows only after completion
  },
    completed: false
  },
  {
    id: "level-4.3",
    bgImage: "assets/game/landscape2.3.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/trees4.3.png",
    hasBoard: false,
    sunMessage: {
    initial: "Bitte klicke auf die Äpfel und sammle alle 3. 3 Klicks, 3 Aktionen – das Ergebnis ist dasselbe.", // Shows at first
    completed: "Genauso funktionieren auch for-Schleifen: Sie führen eine Aktion mehrfach aus." // Message disappears after completion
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
    id: "level-4-4",
    bgImage: "assets/game/landscape2.3.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees4.4.png",
    hasBoard: true,
    boardImage: "assets/game/character2.svg",
    boardButtonText: "D",
    overlaySource: "for_tasks",
    sunMessage: {
    initial: "Hier ist dein erster Gegner: der Mafia-Adler. Beantworte seine Fragen und schließe Level 1 ab.", // The world speaks...
    completed: "Gut gemacht! Den ersten Gegner besiegt – neue Herausforderungen warten auf dich." 
  },
    completed: false
  },
  {
    id: "level-3.1",
    bgImage: "assets/game/landscape2.1.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees3.1.png",
    hasBoard: true,
    boardButtonText: "A",
    overlaySource: "loops_intro",
    sunMessage: {
    initial: "Willkommen, codeChameleon! Deine Feinde haben der Welt die Farben genommen. Lerne zu coden und gib sie zurück. Starte beim ersten Tutorial.", 
    completed: "Gut gemacht! Die Welt wird langsam, aber sicher wieder farbig. Mach weiter mit deiner Reise und beantworte die Fragen." 
  },
    completed: false
  },
  {
    id: "level-3.2",
    bgImage: "assets/game/landscape2.1.png",
    cloudImage: "assets/game/clouds2.svg",
    treesImage: "assets/game/trees3.2.png",
    hasBoard: true,
    boardButtonText: "B",
    overlaySource: "loops_quiz",
    sunMessage: {
    initial: "", 
    completed: "Perfekt! Du hast das erste Quiz erfolgreich bestanden." // Shows only after completion
  },
    completed: false
  },
  {
    id: "level-3.3",
    bgImage: "assets/game/landscape2.1.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/trees3.3.png",
    hasBoard: false,
    sunMessage: {
    initial: "Bitte klicke auf die Äpfel und sammle alle 3. 3 Klicks, 3 Aktionen – das Ergebnis ist dasselbe.", // Shows at first
    completed: "Genauso funktionieren auch for-Schleifen: Sie führen eine Aktion mehrfach aus." // Message disappears after completion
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
    id: "level-3-4",
    bgImage: "assets/game/landscape2.2.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees3.4.png",
    hasBoard: true,
    boardImage: "assets/game/character2.svg",
    boardButtonText: "D",
    overlaySource: "for_tasks",
    sunMessage: {
    initial: "Hier ist dein erster Gegner: der Mafia-Adler. Beantworte seine Fragen und schließe Level 1 ab.", // The world speaks...
    completed: "Gut gemacht! Den ersten Gegner besiegt – neue Herausforderungen warten auf dich." 
  },
    completed: false
  },
  {
    id: "level-1.1",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees1.svg",
    hasBoard: true,
    boardButtonText: "A",
    overlaySource: "loops_intro",
    sunMessage: {
    initial: "Willkommen, codeChameleon! Deine Feinde haben der Welt die Farben genommen. Lerne zu coden und gib sie zurück. Starte beim ersten Tutorial.", 
    completed: "Gut gemacht! Die Welt wird langsam, aber sicher wieder farbig. Mach weiter mit deiner Reise und beantworte die Fragen." 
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
    initial: "", 
    completed: "Perfekt! Du hast das erste Quiz erfolgreich bestanden." // Shows only after completion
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
    initial: "Bitte klicke auf die Äpfel und sammle alle 3. 3 Klicks, 3 Aktionen – das Ergebnis ist dasselbe.", // Shows at first
    completed: "Genauso funktionieren auch for-Schleifen: Sie führen eine Aktion mehrfach aus." // Message disappears after completion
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
    sunMessage: {
    initial: "Hier ist dein erster Gegner: der Mafia-Adler. Beantworte seine Fragen und schließe Level 1 ab.", // The world speaks...
    completed: "Gut gemacht! Den ersten Gegner besiegt – neue Herausforderungen warten auf dich." 
  },
    completed: false
  },
  {
    id: "level-2.1",
    bgImage: "assets/game/landscapePic3_lake.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/flowers1.svg",
    hasBoard: true,
    boardButtonText: "C",
    overlaySource: "loops_intro",
    sunMessage: "2.1 Level, Willkommen im neuen Abschnitt!",
    completed: false
  },
  {
    id: "level-2.2",
    bgImage: "assets/game/landscapePic3_lake.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/flowers2.svg",
    hasBoard: true,
    boardButtonText: "D",
    overlaySource: "loops_quiz",
    sunMessage: "2.2 Level, bleib dran!",
    completed: false
  },
  {
    id: "level-2.3",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds2.svg",
    treesImage: "assets/game/flowers3.svg",
    hasBoard: false,
    sunMessage: "2.3 Level, die Welt verändert sich...",
    completed: false
  },
  {
    id: "level-2.4",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/flowers4.svg",
    hasBoard: true,
    boardImage: "assets/game/character3.svg",
    boardButtonText: "D",
    overlaySource: "for_tasks",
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

