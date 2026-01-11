// js/forTaskPool.js

export const taskPool3 = [
    {
        id: "check_equal",
        title: "Gleich prüfen",
        goal: "Setze die Zahl so, dass 'Richtig' ausgegeben wird.",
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
        title: "Größer als",
        goal: "Setze x so, dass die Bedingung true ist.",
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
        title: "Gerade Zahl",
        goal: "Setze eine gerade Zahl ein.",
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
        title: "Ungleich",
        goal: "Setze eine Zahl, sodass die Ausgabe erscheint.",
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
