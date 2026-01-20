// js/forTaskPool.js

export const taskPool4 = [
    {
        id: "print_even_loop",
        title: "Kombinierte Logik",
        goal: "Setze die Schrittweite auf 1, damit die Schleife jede Zahl einzeln prüft, bevor die If-Bedingung filtert.",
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
        title: "Bedingte Akkumulation",
        goal: "Finde die Obergrenze n, sodass nur die geraden Werte 2 und 4 zur Gesamtsumme (6) addiert werden.",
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
        title: "Selektive Iteration",
        goal: "Bestimme den Startwert so, dass die erste Iteration direkt die Bedingung (i > 3) erfüllt.",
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
        title: "Startpunkt-Logik",
        goal: "Wähle den kleinsten positiven Startwert, der die Modulo-Bedingung für ungerade Zahlen erfüllt.",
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