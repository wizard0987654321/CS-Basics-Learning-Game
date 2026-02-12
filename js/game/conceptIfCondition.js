export function initAppleInteractionsThree(section, levelConfig) {
    const oranges = section.querySelectorAll('#oranges1, #oranges2');
    const clicked = new Set();
    const messageBox = section.querySelector('.level-message'); // Get the text box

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

    function handleOrangeClick(e) {
        const orange = e.target;

        // prevent double counting
        if (clicked.has(orange.id)) return;

        clicked.add(orange.id);
        orange.style.display = 'none';

        showOverlay(`You clicked ${orange.id}`);

        console.log(
            `Orange collected! ${clicked.size}/${oranges.length} in Level ${levelConfig.id}`
        );

        // when all oranges are clicked → dispatch SAME event
        if (clicked.size === oranges.length) {
            console.log(
                `All oranges in Level ${levelConfig.id} collected. Triggering restoration...`
            );

            const event = new CustomEvent('tutorialCompleted', {
                detail: { id: levelConfig.id }
            });

            document.dispatchEvent(event);
        }
    }

    oranges.forEach(orange =>
        orange.addEventListener('click', handleOrangeClick)
    );
}
