export const quizPool2 = [
    {
        id: "q01",
        question: "Wie oft läuft:\nfor (let i=0; i<6; i+=2)?",
        answers: [
            { text: "2 mal", correct: false },
            { text: "3 mal", correct: true },
            { text: "6 mal", correct: false }
        ]
    },
    {
        id: "q02",
        question: "Welche Werte nimmt i an?\nfor (let i=1; i<5; i+=2)",
        answers: [
            { text: "1, 3", correct: true },
            { text: "1, 2, 3, 4", correct: false },
            { text: "2, 4", correct: false }
        ]
    },
    {
        id: "q03",
        question: "Was passiert bei:\nfor (let i=0; i<3; i--)?",
        answers: [
            { text: "Endlosschleife", correct: true },
            { text: "3 Durchläufe", correct: false },
            { text: "0 Durchläufe", correct: false }
        ]
    },
    {
        id: "q04",
        question: "Wie oft läuft:\nfor (let i=5; i>0; i--)?",
        answers: [
            { text: "4 mal", correct: false },
            { text: "5 mal", correct: true },
            { text: "6 mal", correct: false }
        ]
    },
    {
        id: "q05",
        question: "Welche Änderung ist korrekt?",
        answers: [
            { text: "i = i + 1", correct: true },
            { text: "i < i + 1", correct: false },
            { text: "i === i++", correct: false }
        ]
    },
    {
        id: "q06",
        question: "Was wird ausgegeben?\nfor (let i=3; i<6; i++) console.log(i);",
        answers: [
            { text: "3, 4, 5", correct: true },
            { text: "4, 5, 6", correct: false },
            { text: "3, 4", correct: false }
        ]
    },
    {
        id: "q07",
        question: "Wie viele Durchläufe?\nfor (let i=0; i<=0; i++)",
        answers: [
            { text: "0", correct: false },
            { text: "1", correct: true },
            { text: "Unendlich", correct: false }
        ]
    },
    {
        id: "q08",
        question: "Welche Bedingung stoppt sofort?",
        answers: [
            { text: "i<0 bei i=0", correct: true },
            { text: "i<=0 bei i=0", correct: false },
            { text: "i>=0 bei i=0", correct: false }
        ]
    },
    {
        id: "q09",
        question: "Was ist der häufigste Fehler?",
        answers: [
            { text: "Zähler falsch verändern", correct: true },
            { text: "Zu wenig Code", correct: false },
            { text: "Zu viele Variablen", correct: false }
        ]
    },
    {
        id: "q10",
        question: "Welche Schleife zählt rückwärts?",
        answers: [
            { text: "i-- mit i>0", correct: true },
            { text: "i++ mit i<0", correct: false },
            { text: "i+=2 mit i<5", correct: false }
        ]
    },
    {
        id: "q11",
        question: "Welche Werte entstehen?\nfor (let i=2; i<=6; i+=2)",
        answers: [
            { text: "2, 4, 6", correct: true },
            { text: "2, 3, 4", correct: false },
            { text: "4, 6, 8", correct: false }
        ]
    },
    {
        id: "q12",
        question: "Wann wird die Bedingung geprüft?",
        answers: [
            { text: "Vor jedem Durchlauf", correct: true },
            { text: "Nur einmal", correct: false },
            { text: "Nach der Schleife", correct: false }
        ]
    },
    {
        id: "q13",
        question: "Welche Schleife läuft am längsten?",
        answers: [
            { text: "i<10", correct: true },
            { text: "i<3", correct: false },
            { text: "i<1", correct: false }
        ]
    },
    {
        id: "q14",
        question: "Was verhindert Endlosschleifen?",
        answers: [
            { text: "Logische Bedingung + Update", correct: true },
            { text: "console.log", correct: false },
            { text: "Kommentare", correct: false }
        ]
    },
    {
        id: "q15",
        question: "Kann man negative Startwerte nutzen?",
        answers: [
            { text: "Ja", correct: true },
            { text: "Nein", correct: false },
            { text: "Nur mit while", correct: false }
        ]
    },
    {
        id: "q16",
        question: "Was ist KEIN gültiger Update-Ausdruck?",
        answers: [
            { text: "i ** 2", correct: true },
            { text: "i--", correct: false },
            { text: "i+=1", correct: false }
        ]
    },
    {
        id: "q17",
        question: "Warum nutzt man i+=2?",
        answers: [
            { text: "Um Schritte zu überspringen", correct: true },
            { text: "Um Schleifen zu stoppen", correct: false },
            { text: "Um Variablen zu löschen", correct: false }
        ]
    },
    {
        id: "q18",
        question: "Was bestimmt die Anzahl der Durchläufe?",
        answers: [
            { text: "Bedingung + Update", correct: true },
            { text: "Variable", correct: false },
            { text: "Klammern", correct: false }
        ]
    }
];
