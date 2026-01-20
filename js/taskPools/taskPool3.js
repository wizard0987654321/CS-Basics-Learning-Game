// js/forTaskPool.js

export const taskPool3 = [
    {
        id: "check_equal",
        title: "Gleichheitsoperator",
        goal: "Initialisiere die Variable so, dass der Vergleich wahr (true) ergibt und die Ausgabe erfolgt.",
        answerType: "number",
        targetKey: "num",
        codeParts: [
            "let x = ", { blank: "num", target: true }, ";\n",
            "if (x === 5) {\n",
            "  console.log('Richtig');\n",
            "}"
        ],
        expectedBlank: () => 5
    },
    {
        id: "greater_than",
        title: "Größer-als-Vergleich",
        goal: "Wähle einen ganzzahligen Wert für x, der die Bedingung (x > 10) erfüllt.",
        answerType: "number",
        targetKey: "num",
        codeParts: [
            "let x = ", { blank: "num", target: true }, ";\n",
            "if (x > 10) {\n",
            "  console.log('Groß');\n",
            "}"
        ],
        expectedBlank: () => 11
    },
    {
        id: "even_check",
        title: "Modulo-Prüfung",
        goal: "Setze einen Wert ein, der bei der Modulo-Operation (% 2) keinen Rest lässt (gerade Zahl).",
        answerType: "number",
        targetKey: "num",
        codeParts: [
            "let n = ", { blank: "num", target: true }, ";\n",
            "if (n % 2 === 0) {\n",
            "  console.log('Gerade');\n",
            "}"
        ],
        expectedBlank: () => 4
    },
    {
        id: "not_equal",
        title: "Ungleichheitsoperator",
        goal: "Wähle einen Wert ungleich 0, damit die Bedingung im If-Statement erfüllt ist.",
        answerType: "number",
        targetKey: "num",
        codeParts: [
            "let x = ", { blank: "num", target: true }, ";\n",
            "if (x !== 0) {\n",
            "  console.log('Nicht Null');\n",
            "}"
        ],
        expectedBlank: () => 3
    }
];