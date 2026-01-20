// js/forTaskPool.js

export const taskPool2 = [
    {
        id: "even_numbers",
        title: "Gerade Zahlen",
        goal: "Bestimme die Schrittweite, um die Folge 0, 2, 4, 6 zu erzeugen.",
        answerType: "number",
        targetKey: "step",
        codeParts: [
            "for (let i = 0; i <= 6; i += ", { blank: "step", target: true }, ") {\n",
            "  console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 2
    },
    {
        id: "reverse_loop",
        title: "Rückwärts-Iteration",
        goal: "Ergänze den Startwert für eine absteigende Sequenz von 5 bis 1.",
        answerType: "number",
        targetKey: "start",
        codeParts: [
            "for (let i = ", { blank: "start", target: true }, "; i >= 1; i--) {\n",
            "  console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 5
    },
    {
        id: "sum_till_10",
        title: "Wertakkumulation",
        goal: "Finde den Endwert n, sodass die Summe der Zahlen (1 + 2 + ... + n) exakt 10 ergibt.",
        answerType: "number",
        targetKey: "n",
        codeParts: [
            "let sum = 0;\n",
            "for (let i = 1; i <= ", { blank: "n", target: true }, "; i++) {\n",
            "  sum += i;\n",
            "}\n",
            "console.log(sum);"
        ],
        expectedBlank: () => 4
    },
    {
        id: "skip_numbers",
        title: "Schritte überspringen",
        goal: "Passe die Schrittweite an, um die ungeraden Zahlen 1, 3, 5 auszugeben.",
        answerType: "number",
        targetKey: "step",
        codeParts: [
            "for (let i = 1; i < 6; i += ", { blank: "step", target: true }, ") {\n",
            "  console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 2
    }
];