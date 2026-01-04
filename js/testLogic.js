const testBtn = document.getElementById("testButton");
const overlay = document.getElementById("tutorialOverlay");
const card = document.querySelector(".tutorial-card");


if (testBtn) {
    testBtn.onclick = () => {
        console.log("button clicked");

        // 1. Put content into the card
        card.innerHTML = `
            <h2>Test Overlay</h2>
            <p>Empty Overlay, code Aufgaben</p>
            <div class="tutorial-controls">
        <button id="tutorialNext" class="tutorial-next-btn">Weiter ➜</button>
        <button id="tutorialClose" class="tutorial-close-btn">X</button>
      </div> `;

        // 2. Show the overlay
        overlay.style.display = "flex";

        // 3. Make the close button work
        document.getElementById("tutorialClose").onclick = () => {
            overlay.style.display = "none";
        };
    };
} else {
    console.error("Could not find #testButton in the HTML!");
}