// js/ifTaskPool.js (Ausschnitt)
export const ifTaskPool = [
    // ============================================================
    // Vergleichsoperatoren: Operator einsetzen (eindeutig über Testfälle)
    // Ziel: Der Operator muss für ALLE Fälle richtig sein
    // ============================================================

    {
        id: "op_gte_unique",
        title: "Operator einsetzen: ",
        goal: `Setze den Operator so ein, dass "OK" ausgegeben wird.`,
        codeParts: [
            "const left = ___;\nconst right = ___;\n\n",
            "if (left ", { blank: "op", target: true, inputType: "text" }, " right) {\n",
            '  console.log("OK");\n',
            "} "
        ],
        testCases: [
            { left: 60, right: 60, ok: true },   // Gleichheit muss OK sein
            { left: 61, right: 60, ok: true },   // größer muss OK sein
        ],
        expectedBlank: () => ">="
    },

    {
        id: "op_lte_unique",
        title: "Operator einsetzen: ",
        goal: `Setze den Operator so ein, dass "OK" ausgegeben wird.`,
        codeParts: [
            "const left = ___;\nconst right = ___;\n\n",
            "if (left ", { blank: "op", target: true, inputType: "text" }, " right) {\n",
            '  console.log("OK");\n',
            "}"
        ],
        testCases: [
            { left: 50, right: 50, ok: true },   // Gleichheit muss OK sein
            { left: 49, right: 50, ok: true },   // kleiner muss OK sein
        ],
        expectedBlank: () => "<="
    },

    {
        id: "op_gt_unique",
        title: "Operator einsetzen: >",
        goal: `Setze den Operator so ein, dass "OK" ausgegeben wird. \n !== ist nicht erlaubt`,
        codeParts: [
            "const left = ___;\nconst right = ___;\n\n",
            "if (left ", { blank: "op", target: true, inputType: "text" }, " right) {\n",
            '  console.log("OK");\n',
            "}"
        ],
        testCases: [
            { left: 11, right: 10, ok: true },   // größer -> OK

        ],
        expectedBlank: () => ">"
    },

    {
        id: "op_lt_unique",
        title: "Operator einsetzen: <",
        goal: `Setze den Operator so ein, dass "OK" ausgegeben wird. \n !== ist nicht erlaubt`,
        codeParts: [
            "const left = ___;\nconst right = ___;\n\n",
            "if (left ", { blank: "op", target: true, inputType: "text" }, " right) {\n",
            '  console.log("OK");\n',
            "} "
        ],
        testCases: [
            { left: 15, right: 18, ok: true },   // kleiner -> OK

        ],
        expectedBlank: () => "<"
    },

    {
        id: "op_eqeq_unique",
        title: "Operator einsetzen: ",
        goal: `Setze den Operator so ein, dass "OK" ausgegeben wird.`,
        codeParts: [
            "const left = ___;\nconst right = ___;\n\n",
            "if (left ", { blank: "op", target: true, inputType: "text" }, " right) {\n",
            '  console.log("OK");\n',
            "}"
        ],
        testCases: [
            { left: 7, right: 7, ok: true },
            { left: 7, right: "7", ok: true },
        ],
        expectedBlank: () => "=="
    },
    {
        id: "op_eqeqeq_unique",
        title: "Operator einsetzen: ",
        goal: `Setze den Operator so ein, dass "OK" ausgegeben wird.  \n == ist nicht erlaubt\``,
        codeParts: [
            "const left = ___;\nconst right = ___;\n\n",
            "if (left ", { blank: "op", target: true, inputType: "text" }, " right) {\n",
            '  console.log("OK");\n',
            "}"
        ],
        testCases: [
            { left: 7, right: 7, ok: true },
            { left: "gleich", right: "gleich", ok: true },
        ],
        expectedBlank: () => "==="
    },

    {
        id: "op_not_eqeqeq_unique",
        title: "Operator einsetzen: ",
        goal: `Setze den Operator so ein, dass "OK" ausgegeben wird.`,
        codeParts: [
            "const left = ___;\nconst right = ___;\n\n",
            "if (left ", { blank: "op", target: true, inputType: "text" }, " right) {\n",
            '  console.log("OK");\n',
            "}"
        ],
        testCases: [
            { left: 8, right: 7, ok: true },  // ungleich -> BLOCK
            { left: 7, right: 10, ok: true },   // ungleich -> OK
            { left: "word", right: 7, ok: true }    // ungleich -> OK
        ],
        expectedBlank: () => "!=="
    },
];
