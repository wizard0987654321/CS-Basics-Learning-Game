export function initAppleInteractions(section) {
  // Find all apples within the provided section
  const apples = section.querySelectorAll('.interactable-apple');
  
  apples.forEach(apple => {
    apple.addEventListener('click', () => {
      // The 'id' is already on the element from your loader's HTML string
      console.log(`Apple ID clicked: ${apple.id}`);

      // Handle the visual disappearance
      apple.style.display = 'none';
      
      // Optional: Logic to count how many are left in this section
      const remaining = section.querySelectorAll('.interactable-apple[style*="display: none"]').length;
      const total = apples.length;
      
      if (remaining === total) {
        console.log("All apples in this section are gone.");
      }
    });
  });
}