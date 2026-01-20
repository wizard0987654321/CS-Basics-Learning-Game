// js/forTaskPool.js

export const taskPool4 = [
    {
        id: "keyword_for",
        title: "Die Wiederholung",
        goal: "Vervollständige die Syntax, damit die Anweisungen mehrfach ausgeführt werden.",
        answerType: "string",
        targetKey: "keyword",
        codeParts: [
            { blank: "keyword", target: true }, " (let i = 0; i < 3; i++) {\n",
            "  if (i === 1) {\n",
            "    console.log('Mitte');\n",
            "  }\n",
            "}"
        ],
        expectedBlank: () => "for"
    },
    {
        id: "keyword_if",
        title: "Die Entscheidung",
        goal: "Vervollständige den Code, um innerhalb der Schleife eine Bedingung zu prüfen.",
        answerType: "string",
        targetKey: "keyword",
        codeParts: [
            "for (let i = 0; i < 5; i++) {\n",
            "  ", { blank: "keyword", target: true }, " (i === 3) {\n",
            "    console.log('Gefunden!');\n",
            "  }\n",
            "}"
        ],
        expectedBlank: () => "if"
    },
    {
        id: "variable_check",
        title: "Zählvariable einsetzen",
        goal: "Welche Variable muss geprüft werden, um den aktuellen Durchlauf der Schleife zu erkennen?",
        answerType: "string",
        targetKey: "variable",
        codeParts: [
            "for (let i = 0; i <= 5; i++) {\n",
            "  if (", { blank: "variable", target: true }, " === 5) {\n",
            "    console.log('Ziel erreicht');\n",
            "  }\n",
            "}"
        ],
        expectedBlank: () => "i"
    },
    {
        id: "logic_result",
        title: "Die Schatztruhe",
        goal: "Dieser Code aktualisiert die Variable in jedem Durchlauf. Welchen Wert muss das 'if' prüfen, um die Truhe zu öffnen?",
        answerType: "number",
        targetKey: "num",
        codeParts: [
            "let gold = 0;\n",
            "for (let i = 0; i < 3; i++) {\n",
            "  gold = gold + 5;\n",
            "}\n",
            "if (gold === ", { blank: "num", target: true }, ") {\n",
            "  console.log('Schatztruhe geöffnet!');\n",
            "}"
        ],
        expectedBlank: () => 15
    }
];