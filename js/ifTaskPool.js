// js/ifTaskPool.js
export const ifTaskPool = [

    {
        id: "op_eq_eq_eq",
        title: "Vergleichsoperator einsetzen ",
        goal: `Setze den richtigen Operator so ein, dass console.log("OK") ausgeführt wird.`,
        codeParts: [
            "const role = \"admin\";\n\n",
            "if (role ", { blank: "op", target: true, inputType: "text" }, " \"admin\") {\n",
            '  console.log("OK");\n',
            "}"
        ],
        expectedBlank: () => "==="
    },

    {
        id: "op_not_eq_eq_eq",
        title: "Vergleichsoperator einsetzen ",
        goal: `Setze den Operator so ein, dass console.log("OK") ausgeführt wird.`,
        codeParts: [
            "const role = \"user\";\n\n",
            "if (role ", { blank: "op", target: true, inputType: "text" }, " \"admin\") {\n",
            '  console.log("OK");\n',
            "}"
        ],
        expectedBlank: () => "!="
    },

    {
        id: "op_gt",
        title: "Vergleichsoperator einsetzen ",
        goal: `Setze den Operator so ein, dass console.log("OK") ausgeführt wird.`,
        codeParts: [
            "const points = 80;\nconst limit = 60;\n\n",
            "if (points ", { blank: "op", target: true, inputType: "text" }, " limit) {\n",
            '  console.log("OK");\n',
            "} "
        ],
        expectedBlank: () => ">"
    },

    {
        id: "op_gte",
        title: "Vergleichsoperator einsetzen ",
        goal: `Setze den Operator so ein, dass console.log("OK") ausgeführt wird.`,
        codeParts: [
            "const points = 60;\nconst limit = 60;\n\n",
            "if (points ", { blank: "op", target: true, inputType: "text" }, " limit) {\n",
            '  console.log("OK");\n',
            "}"
        ],
        expectedBlank: () => ">="
    },

    {
        id: "op_lt",
        title: "Vergleichsoperator einsetzen ",
        goal: `Setze den Operator so ein, dass console.log("OK") ausgeführt wird.`,
        codeParts: [
            "const age = 15;\nconst minAge = 18;\n\n",
            "if (age ", { blank: "op", target: true, inputType: "text" }, " minAge) {\n",
            '  console.log("OK");\n',
            "}"
        ],
        expectedBlank: () => "<"
    },

    {
        id: "op_lte",
        title: "Vergleichsoperator einsetzen ",
        goal: `Setze den Operator so ein, dass console.log("OK") ausgeführt wird.`,
        codeParts: [
            "const speed =40;\nconst maxSpeed = 50;\n\n",
            "if (speed ", { blank: "op", target: true, inputType: "text" }, " maxSpeed) {\n",
            '  console.log("OK");\n',
            "}"
        ],
        expectedBlank: () => "<="
    },

    // Optional: == und != (nur wenn du sie lehren willst)
    {
        id: "op_eq_eq",
        title: "Vergleichsoperator einsetzen (==) (optional)",
        goal: `Setze den Operator so ein, dass console.log("OK") ausgeführt wird.`,
        codeParts: [
            "const n = 5;\n\n",
            "if (n ", { blank: "op", target: true, inputType: "text" }, " \"5\") {\n",
            '  console.log("OK");\n',
            "}"
        ],
        expectedBlank: () => "=="
    },

    {
        id: "op_not_eq",
        title: "Vergleichsoperator einsetzen (!=) (optional)",
        goal: `Setze den Operator so ein, dass console.log("OK") ausgeführt wird.`,
        codeParts: [
            "const n = 6;\n\n",
            "if (n ", { blank: "op", target: true, inputType: "text" }, " \"5\") {\n",
            '  console.log("OK");\n',
            "}"
        ],
        expectedBlank: () => "!="
    },
    {
        id: "negation_variable",
        title: "Vergleichsoperator einsetzen \n (!, ==, ===, <, >, <=, >=, &&, || )   ",
        goal: `Es soll : console.log("OK") ausgeführt werden`,
        codeParts: [
            "const isBanned = false;\n\n",
            "if (", { blank: "var", target: true, inputType: "text" }, "isBanned ) {\n",
            '  console.log("OK");\n',
            "}"
        ],
        expectedBlank: () => "!"
    },
    /*
    // ============================================================
    // 2) Operator einsetzen (Bugfix/Operator-Training)
    // ============================================================
    {
        id: "operator_strict_equals",
        title: "Operator einsetzen: strenger Vergleich",
        goal: `Setze den OPERATOR ein, sodass gilt:
- role = "admin"  → "ADMIN"
- role = "user"   → "USER"
Hinweis: Nutze den strengen Vergleich.`,
        codeParts: [
            'const role = "admin";\n\n',
            'if (role ', { blank: "op", target: true, inputType: "text" }, ' "admin") {\n',
            '  console.log("ADMIN");\n',
            "} else {\n",
            '  console.log("USER");\n',
            "}"
        ],
        expectedBlank: () => "==="
    },

    // ============================================================
    // 3) Grenzwert-Aufgabe (eindeutig durch "kleinster Wert")
    // ============================================================
    {
        id: "threshold_min",
        title: "Grenzwert finden: kleinster Wert",
        goal: `Setze die ZAHL ein, sodass gilt:
- score = 50 → "PASS"
- score = 49 → "FAIL"
Regel: Nimm den KLEINSTEN möglichen Grenzwert.`,
        codeParts: [
            "const score = 50;\n\n",
            'if (score >= ', { blank: "minScore", target: true, inputType: "number" }, ") {\n",
            '  console.log("PASS");\n',
            "} else {\n",
            '  console.log("FAIL");\n',
            "}"
        ],
        expectedBlank: () => 50
    },

    // ============================================================
    // 4) Grenzwert-Aufgabe (eindeutig durch Testfälle + "kleinster")
    // ============================================================
    {
        id: "grade_A_min",
        title: "else-if: A-Grenze (kleinster Wert)",
        goal: `Setze die ZAHL ein, sodass gilt:
- points = 75 → "A"
- points = 65 → "B"
Regel: Nimm den KLEINSTEN möglichen Wert.`,
        codeParts: [
            "const points = 75;\n",
            "let grade;\n\n",
            'if (points >= ', { blank: "A", target: true, inputType: "number" }, ') grade = "A";\n',
            'else if (points >= 60) grade = "B";\n',
            'else grade = "C";\n\n',
            "console.log(grade);"
        ],
        // 65 darf nicht A werden -> A muss > 65 sein -> kleinster ist 66
        expectedBlank: () => 66
    },

    // ============================================================
    // 5) && Logik: Bedingung bauen (aber mit Vorgabe "nutze &&")
    // ============================================================
    {
        id: "and_condition",
        title: "Logik (&&): Bedingung einsetzen",
        goal: `Fülle die BEDINGUNG aus, sodass gilt:
- isLoggedIn=true UND isAdmin=true → "OK"
- isLoggedIn=true UND isAdmin=false → "NO"
Regel: Verwende && (UND).`,
        codeParts: [
            "const isLoggedIn = true;\n",
            "const isAdmin = false;\n\n",
            "if (", { blank: "cond", target: true, inputType: "text" }, ") {\n",
            '  console.log("OK");\n',
            "} else {\n",
            '  console.log("NO");\n',
            "}"
        ],
        expectedBlank: () => "isLoggedIn && isAdmin"
    },

    // ============================================================
    // 6) || Logik: Bedingung bauen (mit Testfällen + "nutze ||")
    // ============================================================
    {
        id: "or_condition",
        title: "Logik (||): Bedingung einsetzen",
        goal: `Fülle die BEDINGUNG aus, sodass gilt:
- role="admin" → "ALLOW"
- role="user" und premium=true → "ALLOW"
- role="user" und premium=false → "DENY"
Regel: Verwende || (ODER).`,
        codeParts: [
            'const role = "user";\n',
            "const premium = true;\n\n",
            "if (", { blank: "cond", target: true, inputType: "text" }, ") {\n",
            '  console.log("ALLOW");\n',
            "} else {\n",
            '  console.log("DENY");\n',
            "}"
        ],
        expectedBlank: () => 'role === "admin" || premium === true'
    },

    // ============================================================
    // 7) else-if Reihenfolge verstehen (nicht raten, sondern logisch)
    // ============================================================
    {
        id: "elseif_order_fix",
        title: "else-if Reihenfolge: Grenzwert einsetzen",
        goal: `Setze die ZAHL ein, sodass gilt:
- x = 10 → "BIG"
- x = 9  → "SMALL"
Regel: Nimm den GRÖSSTEN möglichen Wert.`,
        codeParts: [
            "const x = 10;\n\n",
            'if (x > ', { blank: "t", target: true, inputType: "number" }, ') {\n',
            '  console.log("BIG");\n',
            "} else {\n",
            '  console.log("SMALL");\n',
            "}"
        ],
        // 10 soll BIG, 9 soll SMALL -> t muss 9 sein (größter Wert der 10 noch true lässt: 9)
        expectedBlank: () => 9
    },

    // ============================================================
    // 8) String: Variable einsetzen (kein Rätsel, Form vorgegeben)
    // ============================================================
    {
        id: "string_variable",
        title: "String: Variable einsetzen",
        goal: `Setze den STRING ein, sodass gilt:
- Ausgabe soll "ADMIN" sein
Hinweis: Der Vergleich steht schon fest.`,
        codeParts: [
            "const role = \"", { blank: "role", target: true, inputType: "text" }, "\";\n\n",
            'if (role === "admin") {\n',
            '  console.log("ADMIN");\n',
            "} else {\n",
            '  console.log("USER");\n',
            "}"
        ],
        expectedBlank: () => "admin"
    }*/
];
