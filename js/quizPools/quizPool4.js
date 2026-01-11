export const quizPool4 = [
    {
        id: "q01",
        question: "Wie oft wird 'X' ausgegeben?\nfor (let i=0; i<4; i++) {\n if (i === 2) console.log('X');\n}",
        answers: [
            { text: "0 mal", correct: false },
            { text: "1 mal", correct: true },
            { text: "4 mal", correct: false }
        ]
    },
    {
        id: "q02",
        question: "Was wird ausgegeben?\nfor (let i=0; i<3; i++) {\n if (i > 1) console.log(i);\n}",
        answers: [
            { text: "2", correct: true },
            { text: "1,2", correct: false },
            { text: "0,1,2", correct: false }
        ]
    },
    {
        id: "q03",
        question: "Wie oft läuft der if-Block?\nfor (let i=0; i<5; i++) {\n if (i % 2 === 0) {}\n}",
        answers: [
            { text: "3 mal", correct: true },
            { text: "2 mal", correct: false },
            { text: "5 mal", correct: false }
        ]
    },
    {
        id: "q04",
        question: "Welche Zahlen sind gerade?",
        answers: [
            { text: "0, 2, 4", correct: true },
            { text: "1, 3, 5", correct: false },
            { text: "Alle", correct: false }
        ]
    },
    {
        id: "q05",
        question: "Was ist der Zweck von if in Schleifen?",
        answers: [
            { text: "Filtern von Werten", correct: true },
            { text: "Schleifen beenden", correct: false },
            { text: "Variablen erstellen", correct: false }
        ]
    },
    {
        id: "q06",
        question: "Wie oft wird console.log ausgeführt?\nfor (let i=1; i<=3; i++) {\n if (i !== 2) console.log(i);\n}",
        answers: [
            { text: "2 mal", correct: true },
            { text: "3 mal", correct: false },
            { text: "1 mal", correct: false }
        ]
    },
    {
        id: "q07",
        question: "Welche Zahlen werden ausgegeben?\nfor (let i=0; i<4; i++) {\n if (i < 2) console.log(i);\n}",
        answers: [
            { text: "0, 1", correct: true },
            { text: "2, 3", correct: false },
            { text: "0–3", correct: false }
        ]
    },
    {
        id: "q08",
        question: "Was passiert?\nfor (let i=0; i<3; i++) {\n if (false) console.log(i);\n}",
        answers: [
            { text: "Keine Ausgabe", correct: true },
            { text: "0,1,2", correct: false },
            { text: "Error", correct: false }
        ]
    },
    {
        id: "q09",
        question: "Was wird ausgegeben?\nfor (let i=3; i>0; i--) {\n if (i === 1) console.log('Hit');\n}",
        answers: [
            { text: "Hit einmal", correct: true },
            { text: "Hit zweimal", correct: false },
            { text: "Nie", correct: false }
        ]
    },
    {
        id: "q10",
        question: "Wann wird die Bedingung geprüft?",
        answers: [
            { text: "In jedem Durchlauf", correct: true },
            { text: "Nur einmal", correct: false },
            { text: "Am Ende", correct: false }
        ]
    },
    {
        id: "q11",
        question: "Welche Zahlen werden übersprungen?\nfor (let i=0; i<5; i++) {\n if (i === 2) continue;\n console.log(i);\n}",
        answers: [
            { text: "2", correct: true },
            { text: "0", correct: false },
            { text: "Alle", correct: false }
        ]
    },
    {
        id: "q12",
        question: "Was passiert ohne geschweifte Klammern?",
        answers: [
            { text: "Nur eine Zeile gehört zum if", correct: true },
            { text: "Alles gehört dazu", correct: false },
            { text: "Syntaxfehler", correct: false }
        ]
    },
    {
        id: "q13",
        question: "Wie viele Ausgaben?\nfor (let i=0; i<6; i++) {\n if (i === 0 || i === 5) console.log(i);\n}",
        answers: [
            { text: "2", correct: true },
            { text: "6", correct: false },
            { text: "1", correct: false }
        ]
    },
    {
        id: "q14",
        question: "Was ist ein realistischer Use-Case?",
        answers: [
            { text: "Treffer prüfen im Spiel", correct: true },
            { text: "Server starten", correct: false },
            { text: "HTML schreiben", correct: false }
        ]
    },
    {
        id: "q15",
        question: "Was wird NICHT ausgegeben?\nfor (let i=0; i<5; i++) {\n if (i > 1) console.log(i);\n}",
        answers: [
            { text: "1", correct: true },
            { text: "3", correct: false },
            { text: "4", correct: false }
        ]
    },
    {
        id: "q16",
        question: "Warum nutzt man if + for oft zusammen?",
        answers: [
            { text: "Logik auf mehrere Werte anwenden", correct: true },
            { text: "Schleifen vermeiden", correct: false },
            { text: "Code kürzen", correct: false }
        ]
    },
    {
        id: "q17",
        question: "Was passiert in jedem Schleifendurchlauf?",
        answers: [
            { text: "Die Bedingung wird geprüft", correct: true },
            { text: "Die Schleife endet", correct: false },
            { text: "Variablen werden gelöscht", correct: false }
        ]
    }
];
