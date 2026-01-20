export const quizPool1 = [
    {
        id: "q01",
        question: "Wie viele Iterationen führt dieser Code aus?\nfor (let i = 0; i < 3; i++) { ... }",
        answers: [
            { text: "2 Durchläufe", correct: false },
            { text: "3 Durchläufe", correct: true },
            { text: "4 Durchläufe", correct: false }
        ]
    },
    {
        id: "q02",
        question: "Welche Werte werden in dieser Sequenz ausgegeben?\nfor (let i = 1; i <= 3; i++)",
        answers: [
            { text: "1, 2, 3", correct: true },
            { text: "0, 1, 2", correct: false },
            { text: "1, 2", correct: false }
        ]
    },
    {
        id: "q03",
        question: "Welche Funktion erfüllt der Ausdruck i++ innerhalb der Schleife?",
        answers: [
            { text: "Inkrement (erhöht i um 1)", correct: true },
            { text: "Initialisierung (setzt i auf 1)", correct: false },
            { text: "Terminierung (beendet die Schleife)", correct: false }
        ]
    },
    {
        id: "q04",
        question: "Wie oft wird der Schleifenrumpf hier ausgeführt?\nfor (let i = 0; i < 1; i++)",
        answers: [
            { text: "0-mal", correct: false },
            { text: "1-mal", correct: true },
            { text: "Endlos", correct: false }
        ]
    },
    {
        id: "q05",
        question: "Was ist ein wichtiger Faktor, um eine Endlosschleife zu verhindern?",
        answers: [
            { text: "Eine Bedingung, die irgendwann 'false' wird", correct: true },
            { text: "Viele Kommentare im Code", correct: false },
            { text: "Die Nutzung von console.log", correct: false }
        ]
    },
    {
        id: "q06",
        question: "Wann wird die Ausführung einer for-Schleife beendet?",
        answers: [
            { text: "Sobald die Bedingung nicht mehr erfüllt ist", correct: true },
            { text: "Sobald der erste Code-Block endet", correct: false },
            { text: "Nach jedem i++ Ausdruck", correct: false }
        ]
    },
    {
        id: "q07",
        question: "Welche Werte nimmt i nacheinander an?\nfor (let i = 0; i < 2; i++)",
        answers: [
            { text: "0, 1", correct: true },
            { text: "1, 2", correct: false },
            { text: "0, 1, 2", correct: false }
        ]
    },
    {
        id: "q08",
        question: "Was passiert, wenn die Bedingung (z. B. i < 5) niemals false wird?",
        answers: [
            { text: "Der Code läuft in einer Endlosschleife weiter", correct: true },
            { text: "Die Schleife wird automatisch nach 100 Versuchen gestoppt", correct: false },
            { text: "Der Code löscht die Variable i", correct: false }
        ]
    }
];