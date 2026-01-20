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
        question: "Was ist eine häufige Ursache für logische Fehler in Schleifen?",
        answers: [
            { text: "Falsche Aktualisierung der Zählvariable", correct: true },
            { text: "Zu viele Kommentare im Rumpf", correct: false },
            { text: "Nutzung von 'let' statt 'const'", correct: false }
        ]
    },
    {
        id: "q10",
        question: "Welche Syntax ist typisch für eine Dekrement-Schleife (Rückwärtszählen)?",
        answers: [
            { text: "Startwert hoch ansetzen, i-- als Update, i > Ziel als Bedingung", correct: true },
            { text: "Startwert 0, i++ als Update, i < 0 als Bedingung", correct: false },
            { text: "Startwert 0, i+=2 als Update", correct: false }
        ]
    },
    {
        id: "q11",
        question: "Welche Zahlenfolge generiert dieser Code?\nfor (let i = 2; i <= 6; i += 2)",
        answers: [
            { text: "2, 4, 6", correct: true },
            { text: "2, 3, 4, 5, 6", correct: false },
            { text: "4, 6, 8", correct: false }
        ]
    },
    {
        id: "q12",
        question: "Wann genau findet die Prüfung der Schleifenbedingung statt?",
        answers: [
            { text: "Vor jedem einzelnen Durchlauf des Blocks", correct: true },
            { text: "Erst nachdem der Code-Block ausgeführt wurde", correct: false },
            { text: "Nur bei der Initialisierung der Variable", correct: false }
        ]
    },
    {
        id: "q13",
        question: "Welche Bedingung resultiert bei i=0 und i++ in den meisten Iterationen?",
        answers: [
            { text: "i < 10", correct: true },
            { text: "i < 3", correct: false },
            { text: "i < 1", correct: false }
        ]
    },
    {
        id: "q14",
        question: "Wie stellt man sicher, dass eine Schleife nicht unendlich läuft?",
        answers: [
            { text: "Kombination aus gültiger Abbruchbedingung und Zähler-Update", correct: true },
            { text: "Durch regelmäßiges Leeren der Konsole", correct: false },
            { text: "Indem man keine Variablen verwendet", correct: false }
        ]
    },
    {
        id: "q15",
        question: "Können für die Initialisierung einer Schleife negative Werte genutzt werden?",
        answers: [
            { text: "Ja, negative Ganzzahlen sind zulässig", correct: true },
            { text: "Nein, Zähler müssen immer bei 0 oder 1 starten", correct: false },
            { text: "Nur wenn die Schrittweite ebenfalls negativ ist", correct: false }
        ]
    },
    {
        id: "q16",
        question: "Welcher Ausdruck ist KEIN klassisches Update der Zählvariable?",
        answers: [
            { text: "i ** 2 (Potenzierung ohne Zuweisung)", correct: true },
            { text: "i-- (Dekrement)", correct: false },
            { text: "i += 1 (Additions-Zuweisung)", correct: false }
        ]
    },
    {
        id: "q17",
        question: "Was ist der Vorteil einer Schrittweite von i += 2 gegenüber i++?",
        answers: [
            { text: "Effizientes Überspringen von Werten (z. B. nur gerade Zahlen)", correct: true },
            { text: "Die Schleife wird dadurch schneller im Speicher", correct: false },
            { text: "Es verhindert automatisch alle Syntaxfehler", correct: false }
        ]
    },
    {
        id: "q18",
        question: "Welche zwei Faktoren bestimmen primär die Anzahl der Durchläufe?",
        answers: [
            { text: "Die Relation von Bedingung und Update-Schritt", correct: true },
            { text: "Die Anzahl der Zeilen innerhalb der Klammern", correct: false },
            { text: "Der Name der verwendeten Variable", correct: false }
        ]
    }
];