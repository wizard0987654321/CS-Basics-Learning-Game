import { initAppleInteractions } from './conceptForLoop.js';
import { initAppleInteractionsThree } from './conceptIfCondition.js';
import { initAppleInteractionsFour } from './conceptIfForCombined.js';

export const levelsConfig = [
  {
    id: "level-1.1",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees1.svg",
    hasBoard: true,
    boardButtonText: "Tutorial öffnen",
    overlaySource: "loops_intro",
    sunMessage: {
      initial: "Willkommen! Der Welt wurden die Farben entzogen. Durch das Erlernen von Coding-Basics in JavaScript-Syntax – die als Fundament für viele weitere Sprachen dient – kann die Farbigkeit zurückgewonnen werden. Nutze die Pfeiltasten zum Bewegen und starte beim ersten Tutorial.",
      completed: "Gut gemacht! Die Welt wird langsam, aber sicher wieder farbig. Lauf weiter rechts, mach weiter mit deiner Reise und beantworte die Fragen."
    },
    completed: false
  },
  {
    id: "level-1.2",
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
        position: { x: 46, y: 40 }
      },
      {
        id: "apple-2",
        image: "assets/game/apple7.png",
        position: { x: 53, y: 50 }
      },
      {
        id: "apple-3",
        image: "assets/game/apple7.png",
        position: { x: 80, y: 35 }
      }
    ]
  },
  {
    id: "level-1.3",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds2.svg",
    treesImage: "assets/game/trees2.svg",
    hasBoard: true,
    boardButtonText: "Quiz öffnen",
    overlaySource: "loops_quiz",
    sunMessage: {
      initial: "",
      completed: "Perfekt! Du hast das erste Quiz erfolgreich bestanden." // Shows only after completion
    },
    completed: false
  },
  {
    id: "level-1-4",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees4.svg",
    hasBoard: true,
    boardImage: "assets/game/character2.svg",
    boardButtonText: "Aufgabe öffnen",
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
    boardButtonText: "Tutorial öffnen",
    overlaySource: "loops_intro",
    sunMessage: {
      initial: "Gleiche Welt, Level 2. Hier erwarten dich etwas komplexere Aufgaben zu Schleifen. Wiederhole zuerst bitte das Tutorial.",
      completed: "Tutorial abgeschlossen. Jetzt warten komplexere For-Schleifen-Quizze und Aufgaben auf dich."
    },
    completed: false
  },
  {
    id: "level-2.2",
    bgImage: "assets/game/landscapePic2_normal.png",
    cloudImage: "assets/game/clouds2.svg",
    treesImage: "assets/game/flowers3.svg",
    hasBoard: false,
    sunMessage: {
      initial: "Klicke auf die Orangen und sammle sie ein.",
      completed: "Perfekt! Alle Orangen eingesammelt. Bei Schleifen wird die Variable nicht immer um 1 erhöht – manchmal laufen sie, wie hier, schneller."
    },

    completed: false,
    onInit: initAppleInteractions,
    interactableObjects: [
      {
        id: "orange-1",
        image: "assets/game/oranges1.png",
        position: { x: 46, y: 40 }
      },
      {
        id: "orange-2",
        image: "assets/game/oranges2.png",
        position: { x: 55, y: 37 }
      },
      {
        id: "orange-3",
        image: "assets/game/oranges3.png",
        position: { x: 79, y: 44 }
      }
    ]
  },
  {
    id: "level-2.3",
    bgImage: "assets/game/landscapePic3_lake.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/flowers2.svg",
    hasBoard: true,
    boardButtonText: "Quiz öffnen",
    overlaySource: "loops_quiz",
    sunMessage: {
      initial: "Versuche dieses Quiz zu den For-Schleifen.",
      completed: "Sehr gut! Quiz bestanden – die Blumen werden wieder bunt."
    },

    completed: false
  },
  {
    id: "level-2-4",
    bgImage: "assets/game/landscapePic1_river.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/flowers4.svg",
    hasBoard: true,
    boardImage: "assets/game/character3.svg",
    boardButtonText: "Aufgabe öffnen",
    overlaySource: "for_tasks",
    sunMessage: {
      initial: "Jetzt ist es Zeit für die Aufgaben der Gangster-Schlange. Kannst du sie besiegen?",
      completed: "Gut gemacht! Die Gangster-Schlange besiegt. Du kommst mit Schleifen schon gut zurecht – jetzt geht es mit einem neuen Thema weiter."
    },

    completed: false
  },
  {
    id: "level-3.1",
    bgImage: "assets/game/landscape2.1.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees3.1.png",
    hasBoard: true,
    boardButtonText: "Tutorial öffnen",
    overlaySource: "if_operators",
    sunMessage: {
      initial: "Okay, hier beginnt die zweite Welt. Das ist dein drittes Level im Spiel. Wir starten wieder mit einem Tutorial.",
      completed: "Neue Welt, neues Tutorial. Jetzt bist du bereit, deine Fortschritte auch mit If-Bedingungen zu machen."
    },
    completed: false
  },
  {
    id: "level-3.2",
    bgImage: "assets/game/landscape2.1.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/trees3.3.png",
    hasBoard: false,
    sunMessage: {
      initial: "Bitte klicke auf beide Objekte und achte auf die Nachrichten.",
      completed: "So funktionieren Bedingungen: Sie sind entweder erfüllt oder nicht erfüllt – 0 oder 1, true oder false, Orange1 oder Orange2."
    },
    completed: false,
    onInit: initAppleInteractionsThree,
    interactableObjects: [
      {
        id: "oranges1",
        image: "assets/game/oranges1.png",
        position: { x: 53, y: 58 }
      },
      {
        id: "oranges2",
        image: "assets/game/oranges2.png",
        position: { x: 60, y: 58 }
      }
    ]
  },
  {
    id: "level-3.3",
    bgImage: "assets/game/landscape2.1.png",
    cloudImage: "assets/game/clouds2.svg",
    treesImage: "assets/game/trees3.2.png",
    hasBoard: true,
    boardButtonText: "Quiz öffnen",
    overlaySource: "loops_quiz",
    sunMessage: {
      initial: "Teste dein Wissen mit diesem Quiz zu If-Bedingungen.",
      completed: "Perfekt! Du hast das If-Bedingungen-Quiz erfolgreich bestanden."
    },
    completed: false
  },
  {
    id: "level-3-4",
    bgImage: "assets/game/landscape2.2.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees3.4.png",
    hasBoard: true,
    boardImage: "assets/game/character4.png",
    boardButtonText: "Aufgabe öffnen",
    overlaySource: "for_tasks",
    sunMessage: {
      initial: "In der Fantasy-Welt hat der Potion-Master, die Zauberer-Ratte, Fragen zu If-Bedingungen vorbereitet. Versuche, sie zu beantworten.",
      completed: "Gut gemacht! Den Gegner besiegt – das letzte Level wartet auf dich."
    },
    completed: false
  },
  {
    id: "level-4.1",
    bgImage: "assets/game/landscape2.2.png",
    cloudImage: "assets/game/clouds1.svg",
    treesImage: "assets/game/trees4.1.png",
    hasBoard: true,
    boardButtonText: "Tutorial öffnen",
    overlaySource: "combined_if_for",
    sunMessage: {
      initial: "Willkommen! Das ist bereits das letzte Level. Gib der Welt ihre Farben zurück und gewinne das Spiel. Schau dir zuerst noch einmal das Tutorial an.",
      completed: "Gut gemacht! Wie du gesehen hast, können For-Schleifen und If-Bedingungen auch gemeinsam verwendet werden."
    },
    completed: false
  },
  {
    id: "level-4.2",
    bgImage: "assets/game/landscape2.3.png",
    cloudImage: "assets/game/clouds3.svg",
    treesImage: "assets/game/trees4.3.png",
    hasBoard: false,
    sunMessage: {
      initial: "Bitte klicke auf die Äpfel und Orangen und versuche, alles zu sammeln.",
      completed: "So arbeiten Schleifen und Bedingungen zusammen: Die gleiche Aktion wird mehrfach ausgeführt. Äpfel werden gesammelt, Orangen jedoch nicht – die If-Bedingung ist hier false."
    },
    completed: false,
    onInit: initAppleInteractionsFour, // Our new helper function
    interactableObjects: [
      {
        id: "apple-1",
        image: "assets/game/apple7.png",
        position: { x: 37, y: 49 }
      },
      {
        id: "oranges-1",
        image: "assets/game/oranges1.png",
        position: { x: 62, y: 54 }
      },
      {
        id: "apple-2",
        image: "assets/game/apple7.png",
        position: { x: 75, y: 48 }
      }
    ]
  },
  {
    id: "level-4.3",
    bgImage: "assets/game/landscape2.2.png",
    cloudImage: "assets/game/clouds2.svg",
    treesImage: "assets/game/trees4.2.png",
    hasBoard: true,
    boardButtonText: "Quiz öffnen",
    overlaySource: "loops_quiz",
    sunMessage: {
      initial: "Beweise dein Wissen im letzten Quiz.",
      completed: "Perfekt! Du hast das letzte Quiz erfolgreich bestanden."
    },
    completed: false
  },
  {
    id: "level-4-4",
    bgImage: "assets/game/landscape2.3.png",
    cloudImage: "assets/game/clouds4.svg",
    treesImage: "assets/game/trees4.4.png",
    hasBoard: true,
    boardImage: "assets/game/character5.png",
    boardButtonText: "Aufgabe öffnen",
    overlaySource: "for_tasks",
    sunMessage: {
      initial: "Nicht jeder, der dir Fragen stellt, ist ein Gegner. Viele helfen dir dabei, Schleifen und Bedingungen besser zu verstehen. Zum Abschluss beantworte die Fragen des weisen, alten Schildkrötenzauberers.",
      completed: "Glückwunsch! Du hast alle Level abgeschlossen und die Farben in der ganzen Welt zurückgebracht."
    },
    completed: false
  }
];
