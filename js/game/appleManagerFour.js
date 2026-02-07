export function initAppleInteractionsFour(section, levelConfig) {
    const items = section.querySelectorAll('.interactable-apple');
    const messageBox = section.querySelector('.level-message');

    function showOverlay(text) {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.6);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;

        overlay.innerHTML = `
            <div style="background:#fff;padding:2rem;border-radius:12px;text-align:center;box-shadow: 0 4px 15px rgba(0,0,0,0.3); max-width: 80%;">
                <p style="font-size: 1.2rem; margin-bottom: 1.5rem; color: #333;">${text}</p>
                <button style="padding: 0.5rem 2rem; cursor: pointer; border: none; background: #4CAF50; color: white; border-radius: 5px; font-weight: bold;">OK</button>
            </div>
        `;

        overlay.querySelector('button').onclick = () => overlay.remove();
        document.body.appendChild(overlay);
    }

    items.forEach(item => {
        item.addEventListener('click', () => {
            // 1. Logic Check (The IF condition based on ID)
            if (item.id.includes('apple')) {
                // If it is an apple
                showOverlay("Gut, Apfel gesammelt!");
                levelConfig.sunMessage.completed = "Du hast die Äpfel erfolgreich mit der Bedingung gefiltert!";
            } else if (item.id.includes('orange')) {
                // If it is an orange
                showOverlay("Bedingung false, Orangen nicht einsammeln, die Schleife macht weiter.");
            }

            // 2. Visual: Hide the object
            item.style.display = 'none';

            // 3. Progress Check: Count how many are now hidden
            const hiddenCount = section.querySelectorAll('.interactable-apple[style*="display: none"]').length;
            const total = items.length;

            console.log(`Object processed: ${hiddenCount}/${total}`);

            // 4. Completion: After all 3 objects are clicked
            if (hiddenCount === total) {
                // Update the Sun Message UI
                const initial = levelConfig.sunMessage.initial || "";
                const completed = levelConfig.sunMessage.completed || "";
                messageBox.innerHTML = `${initial}<br><br><strong>${completed}</strong>`;

                // Dispatch the event to restore color
                const event = new CustomEvent("tutorialCompleted", { 
                    detail: { id: levelConfig.id } 
                });
                document.dispatchEvent(event);
            }
        });
    });
}