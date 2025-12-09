window.addEventListener("DOMContentLoaded", () => {
    const sprite = document.getElementById("sprite");
    const tafel  = document.getElementById("holztafel");

    // Sicherheitscheck
    if (!sprite || !tafel) {
        console.error("Sprite oder Tafel nicht gefunden:", sprite, tafel);
        return;
    }

    function isTouching(el1, el2) {
        const r1 = el1.getBoundingClientRect();
        const r2 = el2.getBoundingClientRect();

        return !(
            r1.right  < r2.left  ||
            r1.left   > r2.right ||
            r1.bottom < r2.top   ||
            r1.top    > r2.bottom
        );
    }

    // Prüfen z.B. alle 50ms
    const buttonA = document.getElementById("btnA");

    setInterval(() => {
        if (isTouching(sprite, tafel)) {
            buttonA.style.display = "block";
        } else {
            buttonA.style.display = "none";
        }
    }, 50);

    buttonA.addEventListener("click", () => {
        console.log("A gedrückt – Aktion an der Tafel!");
        // hier später: Frage anzeigen / Textbox etc.
    });
});



