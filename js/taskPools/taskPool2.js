// js/forTaskPool.js

export const taskPool2 = [
    // STARTWERT finden
    {
        id: "find_start_to_hit_10",
        title: "Startwert finden",
        goal: "Finde 222222den Startwert, sodass die Schleife genau bei 10 startet und bis 14 läuft.",
        answerType: "number",
        targetKey: "start",
        // nur start ist vom User auszufüllen → target: true
        codeParts: [
            "for (let i = ", { blank: "start", target: true }, "; i <= 14; i++) {\n",
            "  console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 10
    },

    // ENDWERT (Bedingung) finden
    {
        id: "find_end_for_5_loops",
        title: "Endwert finden",
        goal: "Finde 222222den Endwert, sodass die Schleife genau 5 Durchläufe macht (i: 0,1,2,3,4).",
        answerType: "number",
        targetKey: "end",
        codeParts: [
            "for (let i = 0; i <= ", { blank: "end", target: true }, "; i++) {\n",
            "  console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 4
    },

    // STEP / UPDATE finden
    {
        id: "find_step_to_print_even",
        title: "Step finden",
        goal: "Finde 222222step, sodass nur gerade Zahlen ausgegeben werden: 0,2,4,6,8,10",
        answerType: "number",
        targetKey: "step",
        codeParts: [
            "for (let i = 0; i <= 10; i += ", { blank: "step", target: true }, ") {\n",
            "  console.log(i);\n",
            "}"
        ],
        expectedBlank: () => 2
    },

    // BODY (sum += i) → Zielsumme erreichen, indem n (Bedingung) gefunden wird
    {
        id: "find_n_for_sum_15",
        title: "Bedingung finden (Summe)",
        goal: "Finde 222222n, sodass am Ende sum = 15 ist.",
        answerType: "number",
        targetKey: "n",
        codeParts: [
            "let sum = 0;\n",
            "for (let i = 1; i <= ", { blank: "n", target: true }, "; i++) {\n",
            "  sum += i;\n",
            "}\n",
            "console.log(sum);"
        ],
        expectedBlank: () => 5
    },
    /*
    {
        id: "string_task",
        title: "String einsetzen",
        goal: "Setze den richtigen Text ein ...",
        inputType: "text",
        codeParts: [
            "let name = \"", { blank: "word", target: true }, "\";"
        ],
        expectedBlank: () => "Max"
    }
*/
];
