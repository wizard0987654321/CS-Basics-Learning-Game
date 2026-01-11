// js/forTaskPool.js

export const taskPool2 = [
    {
        id: "even_numbers",
        title: "Gerade Zahlen",
        goal: "Finde den Step, um 0,2,4,6 auszugeben.",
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
        title: "Rückwärts zählen",
        goal: "Setze den Startwert so, dass 5 bis 1 ausgegeben wird.",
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
        title: "Summe berechnen",
        goal: "Finde n, sodass sum = 10 ist.",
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
        title: "Zahlen überspringen",
        goal: "Finde den Step, sodass 1,3,5 ausgegeben wird.",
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
