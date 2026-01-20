export const quizPool4 = [
    {
        id: "q01",
        question: "Wie oft wird der String 'X' protokolliert?\nfor (let i = 0; i < 4; i++) {\n if (i === 2) console.log('X');\n}",
        answers: [
            { text: "0-mal", correct: false },
            { text: "1-mal (nur wenn i den Wert 2 hat)", correct: true },
            { text: "4-mal", correct: false }
        ]
    },
    {
        id: "q02",
        question: "Welche Werte passieren den Filter (i > 1)?\nfor (let i = 0; i < 3; i++) {\n if (i > 1) console.log(i);\n}",
        answers: [
            { text: "Nur der Wert 2", correct: true },
            { text: "Die Werte 1 und 2", correct: false },
            { text: "0, 1 und 2", correct: false }
        ]
    },
    {
        id: "q03",
        question: "Wie oft ist die Modulo-Bedingung wahr?\nfor (let i = 0; i < 5; i++) {\n if (i % 2 === 0) { ... }\n}",
        answers: [
            { text: "3-mal (bei 0, 2, 4)", correct: true },
            { text: "2-mal (bei 1, 3)", correct: false },
            { text: "5-mal", correct: false }
        ]
    },
    {
        id: "q04",
        question: "Welche Zahlenfolge besteht ausschließlich aus geraden Zahlen (Modulo 2 === 0)?",
        answers: [
            { text: "0, 2, 4", correct: true },
            { text: "1, 3, 5", correct: false },
            { text: "Alle Ganzzahlen", correct: false }
        ]
    },
    {
        id: "q05",
        question: "Was ist der primäre Zweck eines If-Statements innerhalb einer Schleife?",
        answers: [
            { text: "Das Filtern von Werten während der Iteration", correct: true },
            { text: "Das vorzeitige Beenden des gesamten Programms", correct: false },
            { text: "Das Deklarieren neuer globaler Variablen", correct: false }
        ]
    },
    {
        id: "q06",
        question: "Wie oft wird die Konsole aufgerufen?\nfor (let i = 1; i <= 3; i++) {\n if (i !== 2) console.log(i);\n}",
        answers: [
            { text: "2-mal (bei 1 und 3)", correct: true },
            { text: "3-mal", correct: false },
            { text: "1-mal", correct: false }
        ]
    },
    {
        id: "q07",
        question: "Welche Werte werden durch die Bedingung (i < 2) selektiert?\nfor (let i = 0; i < 4; i++) {\n if (i < 2) console.log(i);\n}",
        answers: [
            { text: "0 und 1", correct: true },
            { text: "2 und 3", correct: false },
            { text: "0, 1, 2 und 3", correct: false }
        ]
    },
    {
        id: "q08",
        question: "Welche Ausgabe erzeugt dieser Code?\nfor (let i = 0; i < 3; i++) {\n if (false) console.log(i);\n}",
        answers: [
            { text: "Keine Ausgabe (die Bedingung ist nie erfüllt)", correct: true },
            { text: "0, 1, 2", correct: false },
            { text: "Ein Syntax-Fehler", correct: false }
        ]
    },
    {
        id: "q09",
        question: "Wird 'Hit' protokolliert?\nfor (let i = 3; i > 0; i--) {\n if (i === 1) console.log('Hit');\n}",
        answers: [
            { text: "Ja, genau einmal am Ende der Iteration", correct: true },
            { text: "Ja, dreimal hintereinander", correct: false },
            { text: "Nein, da rückwärts gezählt wird", correct: false }
        ]
    },
    {
        id: "q10",
        question: "Wann wird das If-Statement innerhalb der Schleife evaluiert?",
        answers: [
            { text: "In jedem einzelnen Durchlauf der Schleife", correct: true },
            { text: "Nur beim ersten Start der Schleife", correct: false },
            { text: "Erst nachdem die Schleife komplett beendet wurde", correct: false }
        ]
    },
    {
        id: "q11",
        question: "Welche Zahl wird durch das Schlüsselwort 'continue' übersprungen?\nfor (let i = 0; i < 5; i++) {\n if (i === 2) continue;\n console.log(i);\n}",
        answers: [
            { text: "Die Zahl 2", correct: true },
            { text: "Die Zahl 0", correct: false },
            { text: "Alle Zahlen nach der 2", correct: false }
        ]
    },
    {
        id: "q12",
        question: "Was passiert, wenn nach einem 'if' keine geschweiften Klammern folgen?",
        answers: [
            { text: "Nur die unmittelbar folgende Code-Zeile gehört zum If", correct: true },
            { text: "Alle folgenden Zeilen werden Teil des If-Blocks", correct: false },
            { text: "Der Code führt immer zu einem Absturz", correct: false }
        ]
    },
    {
        id: "q13",
        question: "Wie viele Protokolleinträge erzeugt die ODER-Verknüpfung (||)?\nfor (let i = 0; i < 6; i++) {\n if (i === 0 || i === 5) console.log(i);\n}",
        answers: [
            { text: "2 (bei den Werten 0 und 5)", correct: true },
            { text: "6 (für jeden Durchlauf)", correct: false },
            { text: "1 (nur beim ersten Treffer)", correct: false }
        ]
    },
    {
        id: "q14",
        question: "Was ist ein typisches Anwendungsbeispiel für If in einer Schleife?",
        answers: [
            { text: "Prüfen auf Kollisionen mit Objekten in einem Spiel", correct: true },
            { text: "Initialisieren des gesamten Webservers", correct: false },
            { text: "Grundlegendes Strukturieren von HTML-Dokumenten", correct: false }
        ]
    },
    {
        id: "q15",
        question: "Welcher Wert wird hier NICHT ausgegeben?\nfor (let i = 0; i < 5; i++) {\n if (i > 1) console.log(i);\n}",
        answers: [
            { text: "Die Zahl 1", correct: true },
            { text: "Die Zahl 3", correct: false },
            { text: "Die Zahl 4", correct: false }
        ]
    },
    {
        id: "q16",
        question: "Warum ist die Kombination von 'if' und 'for' so mächtig?",
        answers: [
            { text: "Weil Logik individuell auf Mengen von Daten angewendet werden kann", correct: true },
            { text: "Weil dadurch Schleifen überflüssig werden", correct: false },
            { text: "Weil der Browser den Code dadurch automatisch kürzt", correct: false }
        ]
    },
    {
        id: "q17",
        question: "Was geschieht bei jeder Iteration einer kombinierten Logik?",
        answers: [
            { text: "Die Bedingung des 'if' wird basierend auf dem aktuellen 'i' neu geprüft", correct: true },
            { text: "Die Zählvariable 'i' wird sofort gelöscht", correct: false },
            { text: "Die gesamte Schleife wird neugestartet", correct: false }
        ]
    }
];