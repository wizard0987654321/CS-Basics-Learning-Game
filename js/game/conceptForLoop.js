// js/appleInteractions.js

export function initAppleInteractions(section, levelConfig) {
  // Find all apples within the provided section
  const apples = section.querySelectorAll('.interactable-apple');
  
  apples.forEach(apple => {
    apple.addEventListener('click', () => {
      // 1. Handle visual disappearance
      apple.style.display = 'none';
      
      // 2. Count how many are hidden (using the style attribute)
      const collectedCount = section.querySelectorAll('.interactable-apple[style*="display: none"]').length;
      const total = apples.length;
      
      console.log(`Apple collected! ${collectedCount}/${total} in Level ${levelConfig.id}`);

      // 3. When all apples are gone, trigger color restoration
      if (collectedCount === total) {
        console.log(`All apples in Level ${levelConfig.id} collected. Triggering restoration...`);
        
        // Dispatch the same event the ColorManager is listening for
        const event = new CustomEvent("tutorialCompleted", { 
          detail: { id: levelConfig.id } 
        });
        document.dispatchEvent(event);
      }
    });
  });
}