export const quizPool3 = [
    {
        id: "q01",
        question: "Welche Ausgabe erfolgt bei diesem Statement?\nlet x = 5;\nif (x > 3) console.log('A');",
        answers: [
            { text: "A", correct: true },
            { text: "Keine Ausgabe", correct: false },
            { text: "Syntax-Fehler", correct: false }
        ]
    },
    {
        id: "q02",
        question: "Wie reagiert das Programm auf diesen Code?\nlet x = 2;\nif (x > 5) console.log(x);",
        answers: [
            { text: "Der Wert 2 wird ausgegeben", correct: false },
            { text: "Die Bedingung ist falsch; keine Ausgabe erfolgt", correct: true },
            { text: "Ein Fehler tritt auf", correct: false }
        ]
    },
    {
        id: "q03",
        question: "Wird die Meldung ausgegeben?\nlet age = 18;\nif (age >= 18) console.log('OK');",
        answers: [
            { text: "Ja, da 18 den Vergleich >= erfüllt", correct: true },
            { text: "Nein, nur Werte über 18 zählen", correct: false },
            { text: "Nein, da 18 eine Zahl und kein Text ist", correct: false }
        ]
    },
    {
        id: "q04",
        question: "Wann wird der Code innerhalb eines If-Blocks ausgeführt?",
        answers: [
            { text: "Nur wenn der Ausdruck in den Klammern 'true' ergibt", correct: true },
            { text: "Grundsätzlich bei jedem Durchlauf", correct: false },
            { text: "Nur wenn die Variable vorher definiert wurde", correct: false }
        ]
    },
    {
        id: "q05",
        question: "Welche Syntax ist für einen korrekten Vergleich in JavaScript vorgesehen?",
        answers: [
            { text: "x === 5", correct: true },
            { text: "x = 5 (Das ist eine Zuweisung)", correct: false },
            { text: "x => 5 (Das ist eine Funktion)", correct: false }
        ]
    },
    {
        id: "q06",
        question: "Was protokolliert die Konsole bei diesem Boolean-Check?\nlet admin = false;\nif (admin) console.log('Admin');",
        answers: [
            { text: "Den Text 'Admin'", correct: false },
            { text: "Nichts, da die Bedingung nicht erfüllt ist", correct: true },
            { text: "Den Wert 'false'", correct: false }
        ]
    },
    {
        id: "q07",
        question: "Welche dieser Bedingungen ist aufgrund der Datentypen 'false'?",
        answers: [
            { text: "3 <= 3", correct: false },
            { text: "10 > 1", correct: false },
            { text: "4 === '4' (Zahl vs. String)", correct: true }
        ]
    },
    {
        id: "q08",
        question: "Wie verhält sich das Programm bei einem 'if (false)' Statement?",
        answers: [
            { text: "Der zugehörige Code-Block wird übersprungen", correct: true },
            { text: "Der Code läuft trotzdem einmal durch", correct: false },
            { text: "Es wird eine Fehlermeldung ausgegeben", correct: false }
        ]
    },
    {
        id: "q09",
        question: "Was wird ausgegeben?\nlet x = 4;\nif (x !== 5) console.log(x);",
        answers: [
            { text: "Der Wert 4", correct: true },
            { text: "Der Wert 5", correct: false },
            { text: "Nichts, da x nicht 5 ist", correct: false }
        ]
    },
    {
        id: "q10",
        question: "Wie arbeitet die Else-Verzweigung?\nlet a = 1;\nif (a > 2) console.log('X'); else console.log('Y');",
        answers: [
            { text: "Y (wird ausgeführt, wenn das If 'false' ist)", correct: true },
            { text: "X", correct: false },
            { text: "Beide Werte werden ausgegeben", correct: false }
        ]
    }
];