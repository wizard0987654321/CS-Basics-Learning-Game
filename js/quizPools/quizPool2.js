export const quizPool2 = [
    {
        id: "q01",
        question: "Wie viele Iterationen werden hier ausgeführt?\nfor (let i = 0; i < 6; i += 2)",
        answers: [
            { text: "2 Durchläufe", correct: false },
            { text: "3 Durchläufe (bei 0, 2, 4)", correct: true },
            { text: "6 Durchläufe", correct: false }
        ]
    },
    {
        id: "q02",
        question: "Welche Werte nimmt die Variable i nacheinander an?\nfor (let i = 1; i < 5; i += 2)",
        answers: [
            { text: "1, 3", correct: true },
            { text: "1, 2, 3, 4", correct: false },
            { text: "2, 4", correct: false }
        ]
    },
    {
        id: "q03",
        question: "Welches Problem verursacht dieser Code?\nfor (let i = 0; i < 3; i--)",
        answers: [
            { text: "Endlosschleife (i entfernt sich vom Zielwert)", correct: true },
            { text: "Syntaxfehler", correct: false },
            { text: "Die Schleife wird übersprungen", correct: false }
        ]
    },
    {
        id: "q04",
        question: "Wie oft wird dieser rückwärtszählende Code ausgeführt?\nfor (let i = 5; i > 0; i--)",
        answers: [
            { text: "4-mal", correct: false },
            { text: "5-mal (von 5 bis 1)", correct: true },
            { text: "6-mal", correct: false }
        ]
    },
    {
        id: "q05",
        question: "Welcher Ausdruck aktualisiert die Zählvariable korrekt?",
        answers: [
            { text: "i = i + 1", correct: true },
            { text: "i < i + 1", correct: false },
            { text: "i === i + 1", correct: false }
        ]
    },
    {
        id: "q06",
        question: "Welche Sequenz wird in der Konsole ausgegeben?\nfor (let i = 3; i < 6; i++) console.log(i);",
        answers: [
            { text: "3, 4, 5", correct: true },
            { text: "4, 5, 6", correct: false },
            { text: "3, 4, 5, 6", correct: false }
        ]
    },
    {
        id: "q07",
        question: "Wie viele Durchläufe erlaubt ein inklusiver Vergleich (<=)?\nfor (let i = 0; i <= 0; i++)",
        answers: [
            { text: "0 Durchläufe", correct: false },
            { text: "1 Durchlauf (i ist gleich 0)", correct: true },
            { text: "Die Schleife ist ungültig", correct: false }
        ]
    },
    {
        id: "q08",
        question: "Bei welcher Bedingung bricht die Schleife sofort ab, wenn i = 0?",
        answers: [
            { text: "i < 0", correct: true },
            { text: "i <= 0", correct: false },
            { text: "i >= 0", correct: false }
        ]
    },
    {
        id: "q09",
        question: "Welcher Ausdruck ist KEIN Update, weil er den Wert von i nicht speichert?",
        answers: [
            { text: "i + 1 (ohne Zuweisung)", correct: true },
            { text: "i--", correct: false },
            { text: "i += 1", correct: false }
        ]
    }
];