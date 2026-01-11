// js/forTaskPool.js

export const taskPool4 = [
    {
        id: "print_even_loop",
        title: "Gerade Zahlen ausgeben",
        goal: "Setze den Step so, dass nur gerade Zahlen geprüft werden.",
        answerType: "number",
        targetKey: "step",
        codeParts: [
            "for (let i = 0; i <= 6; i += ", { blank: "step", target: true }, ") {\n",
            "  if (i % 2 === 0) {\n",
            "    console.log(i);\n",
            "  }\n",
            "}"
        ],
        expectedBlank: () => 1
    },
    {
        id: "sum_even_only",
        title: "Nur gerade summieren",
        goal: "Finde n, sodass 2 + 4 = 6 berechnet wird.",
        answerType: "number",
        targetKey: "n",
        codeParts: [
            "let sum = 0;\n",
            "for (let i = 1; i <= ", { blank: "n", target: true }, "; i++) {\n",
            "  if (i % 2 === 0) sum += i;\n",
            "}\n",
            "console.log(sum);"
        ],
        expectedBlank: () => 4
    },
    {
        id: "count_gt_3",
        title: "Größer als 3",
        goal: "Finde den Startwert, sodass nur Zahlen > 3 ausgegeben werden.",
        answerType: "number",
        targetKey: "start",
        codeParts: [
            "for (let i = ", { blank: "start", target: true }, "; i <= 6; i++) {\n",
            "  if (i > 3) console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 4
    },
    {
        id: "print_odd",
        title: "Ungerade Zahlen",
        goal: "Setze den Startwert für ungerade Zahlen.",
        answerType: "number",
        targetKey: "start",
        codeParts: [
            "for (let i = ", { blank: "start", target: true }, "; i < 6; i++) {\n",
            "  if (i % 2 === 1) console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 1
    }
];
