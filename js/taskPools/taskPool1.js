// js/forTaskPool.js

export const taskPool1 = [
    {
        id: "find_start_simple",
        title: "Startwert finden",
        goal: "Finde den Startwert, sodass 3, 4, 5 ausgegeben werden.",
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
        title: "Endwert finden",
        goal: "Finde den Endwert, sodass genau 4 Durchläufe passieren (0–3).",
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
        title: "Bis 10 zählen",
        goal: "Finde den Endwert, damit bis 10 gezählt wird.",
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
        title: "Schrittgröße",
        goal: "Setze den Step so, dass jede Zahl einzeln ausgegeben wird.",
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
