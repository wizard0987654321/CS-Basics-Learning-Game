// js/ifQuizPool.js
export const ifQuizPool = [
    {
        id: "if_q01",
        question: "Wann wird der Code im if-Block ausgeführt?",
        answers: [
            { text: "Wenn die Bedingung true ist", correct: true },
            { text: "Wenn die Bedingung false ist", correct: false },
            { text: "Immer", correct: false }
        ]
    },

    {
        id: "if_q02",
        question: "Was passiert, wenn die if-Bedingung false ist?",
        answers: [
            { text: "Der if-Block wird ausgeführt", correct: false },
            { text: "Der else-Block wird ausgeführt (falls vorhanden)", correct: true },
            { text: "Das Programm stoppt", correct: false }
        ]
    },

    {
        id: "if_q03",
        question: "Was gibt folgender Code aus?\n\nif (5 > 3) { console.log('A'); }",
        answers: [
            { text: "A", correct: true },
            { text: "nichts", correct: false },
            { text: "Fehler", correct: false }
        ]
    },

    {
        id: "if_q04",
        question: "Was gibt folgender Code aus?\n\nif (3 > 5) { console.log('A'); } else { console.log('B'); }",
        answers: [
            { text: "A", correct: false },
            { text: "B", correct: true },
            { text: "nichts", correct: false }
        ]
    },

    {
        id: "if_q05",
        question: "Welche Vergleichsoperatoren liefern true oder false?",
        answers: [
            { text: "==, ===, >, <", correct: true },
            { text: "+, -, *", correct: false },
            { text: "++, --", correct: false }
        ]
    },

    {
        id: "if_q06",
        question: "Was ist der Unterschied zwischen == und === ?",
        answers: [
            { text: "=== vergleicht auch den Datentyp", correct: true },
            { text: "== ist strenger als ===", correct: false },
            { text: "Es gibt keinen Unterschied", correct: false }
        ]
    },

    {
        id: "if_q07",
        question: "Was ergibt der Ausdruck: 5 === '5' ?",
        answers: [
            { text: "true", correct: false },
            { text: "false", correct: true },
            { text: "Error", correct: false }
        ]
    },

    {
        id: "if_q08",
        question: "Was ergibt der Ausdruck: 5 == '5' ?",
        answers: [
            { text: "true", correct: true },
            { text: "false", correct: false },
            { text: "Error", correct: false }
        ]
    },

    {
        id: "if_q09",
        question: "Was passiert bei folgendem Code?\n\nif (false) { console.log('A'); }",
        answers: [
            { text: "A wird ausgegeben", correct: false },
            { text: "Es wird nichts ausgegeben", correct: true },
            { text: "Fehler", correct: false }
        ]
    },

    {
        id: "if_q10",
        question: "Welche Bedingung ist true?",
        answers: [
            { text: "3 > 5", correct: false },
            { text: "5 >= 5", correct: true },
            { text: "2 === '2'", correct: false }
        ]
    },

    {
        id: "if_q11",
        question: "Was macht der Operator && (UND)?",
        answers: [
            { text: "Mindestens eine Bedingung muss true sein", correct: false },
            { text: "Alle Bedingungen müssen true sein", correct: true },
            { text: "Alle Bedingungen müssen false sein", correct: false }
        ]
    },

    {
        id: "if_q12",
        question: "Was macht der Operator || (ODER)?",
        answers: [
            { text: "Alle Bedingungen müssen true sein", correct: false },
            { text: "Mindestens eine Bedingung muss true sein", correct: true },
            { text: "Alle Bedingungen müssen false sein", correct: false }
        ]
    },

    {
        id: "if_q13",
        question: "Was gibt folgender Code aus?\n\nif (true && false) { console.log('A'); } else { console.log('B'); }",
        answers: [
            { text: "A", correct: false },
            { text: "B", correct: true },
            { text: "nichts", correct: false }
        ]
    },

    {
        id: "if_q14",
        question: "Was gibt folgender Code aus?\n\nif (false || true) { console.log('A'); }",
        answers: [
            { text: "A", correct: true },
            { text: "false", correct: false },
            { text: "Error", correct: false }
        ]
    },

    {
        id: "if_q15",
        question: "Welche Aussage ist richtig?",
        answers: [
            { text: "else ist optional", correct: true },
            { text: "if benötigt immer else", correct: false },
            { text: "if darf keine Bedingung haben", correct: false }
        ]
    },

    {
        id: "if_q16",
        question: "Was passiert, wenn keine Bedingung true ist und es kein else gibt?",
        answers: [
            { text: "Der Code im if wird ausgeführt", correct: false },
            { text: "Es passiert nichts", correct: true },
            { text: "Das Programm bricht ab", correct: false }
        ]
    }
];
