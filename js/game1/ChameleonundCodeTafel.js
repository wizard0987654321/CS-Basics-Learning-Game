// js/collisionLogic.js

window.addEventListener("DOMContentLoaded", () => {
  const sprite = document.getElementById("sprite");

  function isTouching(el1, el2) {
    const r1 = el1.getBoundingClientRect();
    const r2 = el2.getBoundingClientRect();

    return !(
      r1.right < r2.left ||
      r1.left > r2.right ||
      r1.bottom < r2.top ||
      r1.top > r2.bottom
    );
  }

  setInterval(() => {
    if (!sprite) return;

    // 1. Find ALL boards currently in the DOM
    const allBoards = document.querySelectorAll(".interactable-object");

    allBoards.forEach((board) => {
      // 2. Find the button associated with THIS specific board
      // (Assuming the button is inside the same div as the board)
      const buttonA = board.parentElement.querySelector(".game-button");

      if (!buttonA) return;

      // 3. Check collision for this specific board
      if (isTouching(sprite, board)) {
        buttonA.style.display = "block";
      } else {
        buttonA.style.display = "none";
      }
    });
  }, 50);
});