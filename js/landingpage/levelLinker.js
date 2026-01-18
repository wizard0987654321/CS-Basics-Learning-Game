export default function openLevel() {
  const levelButtons = document.querySelectorAll(".level-btn");

  levelButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // 1. Get the level number (e.g., "0", "1", "2")
      const levelIndex = this.getAttribute("data-level");

      // 2. Open the game window with a "query parameter"
      // This creates a URL like: "your-game-path/index.html?startLevel=2"
      // CHANGE "game.html" to the actual path of your game file
      window.open(`game.html?startLevel=${levelIndex}`, "_blank");
    });
  });
}