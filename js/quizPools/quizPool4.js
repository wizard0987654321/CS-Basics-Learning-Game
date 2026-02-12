export const quizPool4 = [
    {
        id: "q01",
        question: "Wie oft wird 'X' ausgegeben?\nfor (let i = 0; i < 3; i++) {\n if (i === 1) console.log('X');\n}",
        answers: [
            { text: "1-mal (nur wenn i genau 1 ist)", correct: true },
            { text: "3-mal (in jedem Durchlauf)", correct: false },
            { text: "0-mal", correct: false }
        ]
    },
    {
        id: "q02",
        question: "Welche Werte werden ausgegeben?\nfor (let i = 0; i < 4; i++) {\n if (i < 2) console.log(i);\n}",
        answers: [
            { text: "0 und 1", correct: true },
            { text: "2 und 3", correct: false },
            { text: "0, 1, 2 und 3", correct: false }
        ]
    },
    {
        id: "q03",
        question: "Was passiert, wenn die If-Bedingung in der Schleife 'false' ist?",
        answers: [
            { text: "Der Code im If-Block wird für diesen Durchlauf übersprungen", correct: true },
            { text: "Die gesamte Schleife wird sofort beendet", correct: false },
            { text: "Die Zählvariable i wird zurückgesetzt", correct: false }
        ]
    },
    {
        id: "q04",
        question: "Wo muss das 'if' stehen, um den aktuellen Wert von 'i' zu prüfen?",
        answers: [
            { text: "Innerhalb der geschweiften Klammern { } der Schleife", correct: true },
            { text: "Direkt nach dem Wort 'for'", correct: false },
            { text: "Nach der schließenden Klammer } der Schleife", correct: false }
        ]
    },
    {
        id: "q05",
        question: "Was wird ausgegeben?\nfor (let i = 0; i < 3; i++) {\n if (true) console.log(i);\n}",
        answers: [
            { text: "0, 1, 2 (da die Bedingung immer wahr ist)", correct: true },
            { text: "Nichts", correct: false },
            { text: "Nur 0", correct: false }
        ]
    },
    {
        id: "q06",
        question: "Welche Anweisung gehört zum If-Block?\nif (i === 5) console.log('A'); console.log('B');",
        answers: [
            { text: "Nur console.log('A')", correct: true },
            { text: "Sowohl A als auch B", correct: false },
            { text: "Keine von beiden", correct: false }
        ]
    },
    {
        id: "q07",
        question: "Was ist der Zweck von If in einer Schleife?",
        answers: [
            { text: "Entscheidungen für jeden einzelnen Durchlauf treffen", correct: true },
            { text: "Die Schleife schneller zu machen", correct: false },
            { text: "Neue Variablen zu erfinden", correct: false }
        ]
    },
    {
        id: "q08",
        question: "Wenn 'i' den Wert 3 hat, wird der Code ausgeführt?\nif (i !== 3) { ... }",
        answers: [
            { text: "Nein, da 3 nicht ungleich 3 ist (false)", correct: true },
            { text: "Ja, der Code läuft immer", correct: false },
            { text: "Es kommt ein Fehler", correct: false }
        ]
    }
];