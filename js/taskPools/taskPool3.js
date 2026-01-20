export const taskPool3 = [
    {
        id: "check_equal",
        title: "Gleichheitsoperator",
        goal: "Vervollständige den Code, damit der Vergleich (x === 5) wahr ergibt.",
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
        id: "if_keyword",
        title: "Das Schlüsselwort",
        goal: "Vervollständige die Syntax, um die Logik-Prüfung zu ermöglichen.",
        answerType: "string",
        targetKey: "keyword",
        codeParts: [
            { blank: "keyword", target: true }, " (10 > 5) {\n",
            "  console.log('Logik!');\n",
            "}"
        ],
        expectedBlank: () => "if"
    },
    {
        id: "boolean_logic",
        title: "Bedingung vervollständigen",
        goal: "Vervollständige den Code, damit der Block ausgeführt wird.",
        answerType: "string",
        targetKey: "bool",
        codeParts: [
            "let isGreen = true;\n",
            "if (", { blank: "bool", target: true }, ") {\n",
            "  console.log('Farbe gefunden!');\n",
            "}"
        ],
        expectedBlank: () => "isGreen"
    },
    {
        id: "logic_after_math",
        title: "Wertprüfung nach Operation",
        goal: "Vervollständige den Code, damit die Bedingung nach der Berechnung wahr ist.",
        answerType: "number",
        targetKey: "num",
        codeParts: [
            "let power = 8;\n",
            "power = power + 2;\n",
            "if (power === ", { blank: "num", target: true }, ") {\n",
            "  console.log('Maximum!');\n",
            "}"
        ],
        expectedBlank: () => 10
    }
];