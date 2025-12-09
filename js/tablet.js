// =============== TOUCH / D-PAD-STEUERUNG (Tablet / Handy) ===============

window.addEventListener("DOMContentLoaded", () => {
    // 1. nur auf Geräten mit Touch aktivieren
    const isTouchDevice =
        "ontouchstart" in window || navigator.maxTouchPoints > 0;

    if (!isTouchDevice) {
        // Auf normalen PCs mit Tastatur: nichts tun, Tastatur übernimmt
        return;
    }

    // 2. Buttons aus dem HTML holen
    const leftBtn  = document.querySelector(".dpad-btn.left");
    const rightBtn = document.querySelector(".dpad-btn.right");
    const upBtn    = document.querySelector(".dpad-btn.up");
    const downBtn  = document.querySelector(".dpad-btn.down");

    const btnA     = document.querySelector(".btn-a");
    const btnB     = document.querySelector(".btn-b");

    // 3. Hilfsfunktion: Maus + Touch zusammenfassen
    function onPress(el, handlerDown, handlerUp) {
        if (!el) return;

        const start = (e) => {
            e.preventDefault();
            handlerDown();
        };

        const end = (e) => {
            e.preventDefault();
            if (handlerUp) handlerUp();
        };

        // Finger & Maus runter
        el.addEventListener("mousedown", start);
        el.addEventListener("touchstart", start);

        // Finger & Maus hoch / raus
        ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach(ev =>
            el.addEventListener(ev, end)
        );
    }

    // 4. Links/Rechts laufen über D-Pad
    onPress(leftBtn,  () => startWalking("left"),  () => stopWalking());
    onPress(rightBtn, () => startWalking("right"), () => stopWalking());

    // Up/Down kannst du später nutzen (springen, Menü ...)
    onPress(upBtn,   () => console.log("UP pressed"));
    onPress(downBtn, () => console.log("DOWN pressed"));

    // 5. A-Button: Interaktion (z.B. mit Tafel)
    if (btnA) {
        btnA.addEventListener("click", (e) => {
            e.preventDefault();
            console.log("A pressed – hier Interaktion ausführen");
            // z.B. checken, ob Chameleon bei Tafel ist -> Frage anzeigen
        });
    }

    // 6. B-Button: Zurück / Abbrechen
    if (btnB) {
        btnB.addEventListener("click", (e) => {
            e.preventDefault();
            console.log("B pressed – hier zurück gehen");
            // z.B. Dialog schließen, Textfenster schließen usw.
        });
    }
});
