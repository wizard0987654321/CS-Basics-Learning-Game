// js/worldSwitcher.js
import { teleportToLevel } from './gameEngine.js';

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.switch-btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetIndex = parseInt(btn.dataset.target);
            teleportToLevel(targetIndex);
        });
    });
});