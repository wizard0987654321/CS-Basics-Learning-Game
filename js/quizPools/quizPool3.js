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
        question: "Welcher Vergleich liefert durch Typ-Konvertierung (lose Gleichheit) 'true'?",
        answers: [
            { text: "5 == '5'", correct: true },
            { text: "5 === '5' (strikte Gleichheit)", correct: false },
            { text: "5 < 3", correct: false }
        ]
    },
    {
        id: "q04",
        question: "Wird die Meldung ausgegeben?\nlet age = 18;\nif (age >= 18) console.log('OK');",
        answers: [
            { text: "Ja, da 18 den Vergleich >= erfüllt", correct: true },
            { text: "Nein, nur Werte über 18 zählen", correct: false },
            { text: "Nein, da 18 eine Zahl und kein Text ist", correct: false }
        ]
    },
    {
        id: "q05",
        question: "Wann wird der Code innerhalb eines If-Blocks ausgeführt?",
        answers: [
            { text: "Nur wenn der Ausdruck in den Klammern 'true' ergibt", correct: true },
            { text: "Grundsätzlich bei jedem Durchlauf", correct: false },
            { text: "Nur wenn die Variable vorher definiert wurde", correct: false }
        ]
    },
    {
        id: "q06",
        question: "Was passiert hier? (Hinweis: 0 ist ein 'falsy' Value)\nlet x = 0;\nif (x) console.log('Hi');",
        answers: [
            { text: "Die Konsole gibt 'Hi' aus", correct: false },
            { text: "Keine Ausgabe, da 0 als 'false' gewertet wird", correct: true },
            { text: "Das Programm stürzt ab", correct: false }
        ]
    },
    {
        id: "q07",
        question: "Welche Syntax ist für einen korrekten Wertvergleich in JavaScript vorgesehen?",
        answers: [
            { text: "x === 5", correct: true },
            { text: "x = 5 (Zuweisung)", correct: false },
            { text: "x => 5 (Arrow-Funktion)", correct: false }
        ]
    },
    {
        id: "q08",
        question: "Was protokolliert die Konsole bei diesem Boolean-Check?\nlet admin = false;\nif (admin) console.log('Admin');",
        answers: [
            { text: "Den Text 'Admin'", correct: false },
            { text: "Nichts, da die Bedingung nicht erfüllt ist", correct: true },
            { text: "Den Wert 'false'", correct: false }
        ]
    },
    {
        id: "q09",
        question: "Welche dieser Bedingungen ist aufgrund der Datentypen 'false'?",
        answers: [
            { text: "3 <= 3", correct: false },
            { text: "10 > 1", correct: false },
            { text: "4 === '4' (Zahl vs. String)", correct: true }
        ]
    },
    {
        id: "q10",
        question: "Wie verhält sich das Programm bei einem 'if (false)' Statement?",
        answers: [
            { text: "Der zugehörige Code-Block wird übersprungen", correct: true },
            { text: "Der Code läuft trotzdem einmal durch", correct: false },
            { text: "Es wird eine Fehlermeldung ausgegeben", correct: false }
        ]
    },
    {
        id: "q11",
        question: "Was wird ausgegeben?\nlet x = 4;\nif (x !== 5) console.log(x);",
        answers: [
            { text: "Der Wert 4", correct: true },
            { text: "Der Wert 5", correct: false },
            { text: "Nichts, da x nicht 5 ist", correct: false }
        ]
    },
    {
        id: "q12",
        question: "Welcher Aufbau eines If-Statements ist syntaktisch korrekt?",
        answers: [
            { text: "if (x > 3) { ... }", correct: true },
            { text: "if x > 3 { ... }", correct: false },
            { text: "if (x = 3) { ... }", correct: false }
        ]
    },
    {
        id: "q13",
        question: "Welche Ausgabe erfolgt hier?\nlet loggedIn = true;\nif (loggedIn) console.log('Online');",
        answers: [
            { text: "Online", correct: true },
            { text: "Offline", correct: false },
            { text: "true", correct: false }
        ]
    },
    {
        id: "q14",
        question: "Wie arbeitet die Else-Verzweigung?\nlet a = 1;\nif (a > 2) console.log('X'); else console.log('Y');",
        answers: [
            { text: "Y (wird ausgeführt, wenn das If 'false' ist)", correct: true },
            { text: "X", correct: false },
            { text: "Beide Werte werden ausgegeben", correct: false }
        ]
    },
    {
        id: "q15",
        question: "Welcher Operator prüft sowohl den Wert als auch den Datentyp (strikt)?",
        answers: [
            { text: "===", correct: true },
            { text: "==", correct: false },
            { text: "=", correct: false }
        ]
    },
    {
        id: "q16",
        question: "Ist die Verwendung eines 'else'-Blocks nach einem 'if' zwingend erforderlich?",
        answers: [
            { text: "Nein, ein 'if' kann allein stehen", correct: true },
            { text: "Ja, sonst ist der Code unvollständig", correct: false },
            { text: "Nur bei numerischen Vergleichen", correct: false }
        ]
    },
    {
        id: "q17",
        question: "Was ist ein typischer Logik-Fehler bei If-Bedingungen?",
        answers: [
            { text: "Nutzung einer einfachen Zuweisung (=) statt eines Vergleichs (==/===)", correct: true },
            { text: "Die Verwendung von geschweiften Klammern", correct: false },
            { text: "Das Schreiben von Kommentaren", correct: false }
        ]
    },
    {
        id: "q18",
        question: "Kann ein Programmfluss ohne 'else' fortgesetzt werden?",
        answers: [
            { text: "Ja, der Code nach dem If-Block wird normal ausgeführt", correct: true },
            { text: "Nein, das Programm stoppt ohne 'else'", correct: false },
            { text: "Nur wenn die Bedingung wahr war", correct: false }
        ]
    }
];