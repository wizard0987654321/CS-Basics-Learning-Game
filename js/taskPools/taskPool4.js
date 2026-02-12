// js/taskPool4.js

export const taskPool4 = [
    {
        id: "schleife_und_bedingung_1",
        title: "Schleife mit Bedingung steuern",
        goal: "Die Schleife zählt ab 0. Fülle die Lücken so, dass nur Zahlen größer als 2 ausgegeben werden.\nErwartete Ausgabe: 3, 4",
        answerType: "number",
        codeParts: [
            "for (let i = 0; i < ", { blank: "schleife_end", target: true, inputType: "number" }, "; i++) {\n",
            "  if (i > ", { blank: "bedingung", target: true, inputType: "number" }, ") {\n",
            "    console.log(i);\n",
            "  }\n",
            "}"
        ],
        expectedAnswers: {
            schleife_end: 5,
            bedingung: 2
        },
        hint: "Erste Lücke: Wie viel muss i kleiner sein? (0, 1, 2, 3, 4 = 5 Durchläufe)\nZweite Lücke: Welche Grenze? (nur 3, 4 sollen ausgegeben werden)"
    },
    {
        id: "schleife_und_bedingung_2",
        title: "Zähler mit Schleife und Bedingung",
        goal: "Die Schleife zählt von 1 bis 6. Fülle die Lücken so, dass genau 3 Werte gezählt werden.\nErwartete Ausgabe: 3",
        answerType: "number",
        codeParts: [
            "let count = 0;\n",
            "for (let i = 1; i <= ", { blank: "schleife_end", target: true, inputType: "number" }, "; i++) {\n",
            "  if (i >= ", { blank: "bedingung", target: true, inputType: "number" }, ") {\n",
            "    count = count + 1;\n",
            "  }\n",
            "}\n",
            "console.log(count); // Ergebnis: 3"
        ],
        expectedAnswers: {
            schleife_end: 6,
            bedingung: 4
        },
        hint: "Erste Lücke: Bis welcher Zahl zählt die Schleife? (1, 2, 3, 4, 5, 6)\nZweite Lücke: Ab welcher Zahl wird gezählt? (4, 5, 6 sind 3 Zahlen)"
    },
    {
        id: "schleife_und_bedingung_3",
        title: "Durchlauf filtern",
        goal: "Die Schleife zählt von 0 bis 3. Fülle die Lücken so, dass eine Zahl übersprungen wird.\nErwartete Ausgabe: 0, 1, 3",
        answerType: "number",
        codeParts: [
            "for (let i = 0; i < ", { blank: "schleife_end", target: true, inputType: "number" }, "; i++) {\n",
            "  if (i !== ", { blank: "bedingung", target: true, inputType: "number" }, ") {\n",
            "    console.log(i);\n",
            "  }\n",
            "}"
        ],
        expectedAnswers: {
            schleife_end: 4,
            bedingung: 2
        },
        hint: "Die Schleife zählt 0..3. Überlege, welche Zahl du ausschließen musst, damit nur 0,1,3 ausgegeben werden (welche Lücke ist das?)."
    },
    {
        id: "anfangswert_mit_bedingung",
        title: "Mit anderem Anfangswert starten",
        goal: "Die Schleife läuft bis 8. Fülle Startwert und Vergleichswert so, dass nur 5 und 6 ausgegeben werden.\nErwartete Ausgabe: 5, 6",
        answerType: "number",
        codeParts: [
            "for (let i = ", { blank: "start", target: true, inputType: "number" }, "; i <= 8; i++) {\n",
            "  if (i < ", { blank: "operator_val", target: true, inputType: "number" }, ") {\n",
            "    console.log(i);\n",
            "  }\n",
            "}"
        ],
        expectedAnswers: {
            start: 5,
            operator_val: 7
        },
        hint: "Die Schleife läuft von deinem Startwert bis 8. Überlege: Bei welchem Startwert und welcher Grenze (i < ?) werden nur 5 und 6 ausgegeben?"
    },
    {
        id: "operator_eingeben_1",
        title: "Operator selbst eingeben",
        goal: "Die Schleife zählt von 0 bis 5. Fülle den Operator so, dass nur Zahlen von 2 aufwärts ausgegeben werden.\nErwartete Ausgabe: 2, 3, 4, 5",
        answerType: "string",
        codeParts: [
            "for (let i = 0; i <= 5; i++) {\n",
            "  if (i ", { blank: "op1", target: true, inputType: "text" }, " 2) {\n",
            "    console.log(i);\n",
            "  }\n",
            "}"
        ],
        expectedBlank: () => ">="
    },
    {
        id: "operator_eingeben_2",
        title: "Ungleichheits-Operator",
        goal: "Die Schleife zählt von 1 bis 6. Fülle den Operator so, dass nur alle Zahlen außer 3 ausgegeben werden.\nErwartete Ausgabe: 1, 2, 4, 5, 6",
        answerType: "string",
        codeParts: [
            "for (let i = 1; i <= 6; i++) {\n",
            "  if (i ", { blank: "op2", target: true, inputType: "text" }, " 3) {\n",
            "    console.log(i);\n",
            "  }\n",
            "}"
        ],
        expectedBlank: () => "!=="
    },
    {
        id: "operator_eingeben_3",
        title: "Kleiner-oder-gleich Operator",
        goal: "Die Schleife zählt von 2 bis 7. Fülle den Operator so, dass nur Zahlen bis 5 ausgegeben werden.\nErwartete Ausgabe: 2, 3, 4, 5",
        answerType: "string",
        codeParts: [
            "for (let i = 2; i <= 7; i++) {\n",
            "  if (i ", { blank: "op3", target: true, inputType: "text" }, " 5) {\n",
            "    console.log(i);\n",
            "  }\n",
            "}"
        ],
        expectedBlank: () => "<="
    },
    {
        id: "inkrement_wert",
        title: "Mit anderem Inkrement zählen",
        goal: "Die Schleife startet bei 0 und zählt mit bestimmter Schrittweite bis 8. Fülle die Lücken so, dass nur die gewünschten Zahlen ausgegeben werden.\nErwartete Ausgabe: 4, 6, 8",
        answerType: "number",
        codeParts: [
            "for (let i = 0; i <= 8; i += ", { blank: "inkrement", target: true, inputType: "number" }, ") {\n",
            "  if (i >= ", { blank: "grenze", target: true, inputType: "number" }, ") {\n",
            "    console.log(i);\n",
            "  }\n",
            "}"
        ],
        expectedAnswers: {
            inkrement: 2,
            grenze: 3
        },
        hint: "Die Schleife zählt mit Schrittweite. Überlege: Welche Schrittweite und Schwelle führen zur Ausgabe 4,6,8?"
    }
];

