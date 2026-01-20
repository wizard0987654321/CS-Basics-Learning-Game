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
        question: "Wie wird die Entstehung einer Endlosschleife verhindert?",
        answers: [
            { text: "Durch ein korrektes Update der Zählvariable", correct: true },
            { text: "Durch das Platzieren von Kommentaren", correct: false },
            { text: "Durch die Nutzung von console.log", correct: false }
        ]
    },
    {
        id: "q06",
        question: "Wann wird die Ausführung einer for-Schleife abgebrochen?",
        answers: [
            { text: "Sobald die Bedingung 'false' ergibt", correct: true },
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
        question: "Was passiert, wenn die Zählvariable i im Kopf der Schleife nie verändert wird?",
        answers: [
            { text: "Es entsteht eine Endlosschleife", correct: true },
            { text: "Die Schleife wird übersprungen", correct: false },
            { text: "Der Code wirft sofort einen Syntaxfehler", correct: false }
        ]
    },
    {
        id: "q09",
        question: "Was protokolliert die Konsole bei diesem Aufruf?\nfor (let i = 2; i < 5; i++) console.log(i);",
        answers: [
            { text: "2, 3, 4", correct: true },
            { text: "1, 2, 3", correct: false },
            { text: "2, 3", correct: false }
        ]
    },
    {
        id: "q10",
        question: "Was ist der primäre Einsatzzweck von Schleifen in der Programmierung?",
        answers: [
            { text: "Automatisierte Wiederholung von Code-Blöcken", correct: true },
            { text: "Überprüfung von logischen Bedingungen", correct: false },
            { text: "Speichern von permanenten Daten", correct: false }
        ]
    },
    {
        id: "q11",
        question: "Welcher Wert dient hier als Initialisierung (Startwert)?\nfor (let i = 5; i < 7; i++)",
        answers: [
            { text: "5", correct: true },
            { text: "0", correct: false },
            { text: "7", correct: false }
        ]
    },
    {
        id: "q12",
        question: "Wie oft wird die Bedingung (i <= 1) bei diesem Startwert erfüllt?\nfor (let i = 1; i <= 1; i++)",
        answers: [
            { text: "0-mal", correct: false },
            { text: "1-mal", correct: true },
            { text: "2-mal", correct: false }
        ]
    },
    {
        id: "q13",
        question: "Bei welcher Konstellation wird die Schleife NICHT gestartet?",
        answers: [
            { text: "Startwert i = 0; Bedingung i < 0", correct: true },
            { text: "Startwert i = 0; Bedingung i < 1", correct: false },
            { text: "Startwert i = 0; Bedingung i <= 0", correct: false }
        ]
    },
    {
        id: "q14",
        question: "Zu welchem Zeitpunkt wird die Schleifenbedingung geprüft?",
        answers: [
            { text: "Unmittelbar vor jedem Durchlauf", correct: true },
            { text: "Nur ein einziges Mal zu Beginn", correct: false },
            { text: "Erst nach Ausführung des Rumpf-Codes", correct: false }
        ]
    },
    {
        id: "q15",
        question: "Ist es möglich, dass eine for-Schleife 0-mal ausgeführt wird?",
        answers: [
            { text: "Ja, wenn die Startbedingung bereits 'false' ist", correct: true },
            { text: "Nein, sie läuft immer mindestens einmal", correct: false },
            { text: "Nur durch manuelle Steuerung mit 'break'", correct: false }
        ]
    },
    {
        id: "q16",
        question: "Welcher dieser Ausdrücke ist KEIN gültiges Update für eine Zählvariable?",
        answers: [
            { text: "i++", correct: false },
            { text: "i += 1", correct: false },
            { text: "i === 1", correct: true }
        ]
    },
    {
        id: "q17",
        question: "Dürfen für Zählvariablen auch andere Namen als 'i' verwendet werden?",
        answers: [
            { text: "Ja, jeder gültige Variablenname ist erlaubt", correct: true },
            { text: "Nein, 'i' ist ein fest reserviertes Schlüsselwort", correct: false },
            { text: "Nur in bestimmten Programmiersprachen", correct: false }
        ]
    },
    {
        id: "q18",
        question: "Was befindet sich üblicherweise im sogenannten Schleifenrumpf?",
        answers: [
            { text: "Der Code, der wiederholt ausgeführt werden soll", correct: true },
            { text: "Ausschließlich die Abbruchbedingung", correct: false },
            { text: "Nur die Deklaration neuer Variablen", correct: false }
        ]
    }
];