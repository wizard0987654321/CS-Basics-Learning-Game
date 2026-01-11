import { initAppleInteractions } from './appleManagerTest.js';
import { initAppleInteractionsThree } from './appleManagerThree.js';
import { initAppleInteractionsFour } from './appleManagerFour.js';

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
    onInit: initAppleInteractions,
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
    completed: false,
    onInit: initAppleInteractions,
    interactableObjects: [
      {
        id: "orange-1",
        image: "assets/game/oranges1.png",
        position: { x: 30, y: 40 }
      },
      {
        id: "orange-2",
        image: "assets/game/oranges2.png",
        position: { x: 50, y: 30 }
      },
      {
        id: "orange-3",
        image: "assets/game/oranges3.png",
        position: { x: 70, y: 35 }
      }
    ]
  },
  {
    id: "level-2-4",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/flowers4.svg",
    hasBoard: true,
    boardImage: "assets/game/character3.svg",
    boardButtonText: "D",
    overlaySource: "for_tasks",
    sunMessage: "2.4 Level, du hast das Ende erreicht!",
    completed: false
  },
  {
    id: "level-3.1",
    bgImage: "assets/game/landscape2.1.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees3.1.png",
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
    onInit: initAppleInteractionsThree,
    interactableObjects: [
      {
        id: "oranges1",
        image: "assets/game/oranges1.png",
        position: { x: 30, y: 40 }
      },
      {
        id: "oranges2",
        image: "assets/game/oranges2.png",
        position: { x: 50, y: 30 }
      }
    ]
  },
  {
    id: "level-3-4",
    bgImage: "assets/game/landscape2.2.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees3.4.png",
    hasBoard: true,
    boardImage: "assets/game/character4.png",
    boardButtonText: "D",
    overlaySource: "for_tasks",
    sunMessage: {
    initial: "Hier ist dein erster Gegner: der Mafia-Adler. Beantworte seine Fragen und schließe Level 1 ab.", // The world speaks...
    completed: "Gut gemacht! Den ersten Gegner besiegt – neue Herausforderungen warten auf dich." 
  },
    completed: false
  },
  {
    id: "level-4.1",
    bgImage: "assets/game/landscape2.2.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees4.1.png",
    hasBoard: true,
    boardButtonText: "A",
    overlaySource: "combined_if_for",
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
    onInit: initAppleInteractionsFour, // Our new helper function
  interactableObjects: [
      {
        id: "apple-1",
        image: "assets/game/apple7.png",
        position: { x: 30, y: 40 }
      },
      {
        id: "oranges-1",
        image: "assets/game/oranges1.png",
        position: { x: 50, y: 30 }
      },
      {
        id: "apple-2",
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
    boardImage: "assets/game/character5.png",
    boardButtonText: "D",
    overlaySource: "for_tasks",
    sunMessage: {
    initial: "Hier ist dein erster Gegner: der Mafia-Adler. Beantworte seine Fragen und schließe Level 1 ab.", // The world speaks...
    completed: "Gut gemacht! Den ersten Gegner besiegt – neue Herausforderungen warten auf dich." 
  },
    completed: false
  }
];