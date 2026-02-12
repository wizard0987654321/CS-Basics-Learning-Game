// js/forTaskPool.js

export const taskPool1 = [
    {
        id: "find_start_simple",
        title: "Startwert bestimmen",
        goal: "Ergänze den Startwert, sodass die Zahlenfolge 3, 4, 5 ausgegeben wird.",
        answerType: "number",
        targetKey: "start",
        codeParts: [
            "for (let i = ", { blank: "start", target: true }, "; i <= 5; i++) {\n",
            "  console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 3
    },
    {
        id: "find_end_simple",
        title: "Iterationsgrenze",
        goal: "Bestimme den Endwert für exakt 4 Durchläufe (0, 1, 2, 3).",
        answerType: "number",
        targetKey: "end",
        codeParts: [
            "for (let i = 0; i <= ", { blank: "end", target: true }, "; i++) {\n",
            "  console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 3
    },
    {
        id: "count_to_10",
        title: "Zählschleife",
        goal: "Setze den Endwert so, dass die Schleife bei 1 beginnt und inklusive 10 zählt.",
        answerType: "number",
        targetKey: "end",
        codeParts: [
            "for (let i = 1; i <= ", { blank: "end", target: true }, "; i++) {\n",
            "  console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 10
    },
    {
        id: "step_one",
        title: "Schrittweite",
        goal: "Definiere die Schrittweite so, dass jede Zahl nacheinander (Inkrement von 1) ausgegeben wird.",
        answerType: "number",
        targetKey: "step",
        codeParts: [
            "for (let i = 0; i < 5; i += ", { blank: "step", target: true }, ") {\n",
            "  console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 1
    }
];