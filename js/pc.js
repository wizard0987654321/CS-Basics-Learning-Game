// =============== TASTATUR-STEUERUNG (PC / Laptop) ===============

window.addEventListener("keydown", (e) => {
    // wenn schon am Laufen → nichts doppelt starten
    if (isWalking) return;

    if (e.key === "ArrowRight") {
        startWalking("right");
    } else if (e.key === "ArrowLeft") {
        startWalking("left");
    }
});

window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        stopWalking();
    }
});
