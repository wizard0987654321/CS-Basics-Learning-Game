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

  // --- DYNAMIC CHECK LOOP ---
  setInterval(() => {
    // 1. Try to find the items dynamically (because they might not exist yet)
    const tafel = document.getElementById("holztafel");
    const buttonA = document.getElementById("btnA");

    // 2. If the board is missing (e.g., Level 2), stop here to prevent errors
    if (!tafel || !buttonA || !sprite) {
      return; 
    }

    // 3. If elements exist, check collision
    if (isTouching(sprite, tafel)) {
      buttonA.style.display = "block";
    } else {
      buttonA.style.display = "none";
    }
  }, 50);
});