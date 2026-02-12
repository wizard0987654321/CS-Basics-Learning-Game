// js/game/gameManager.js
// Global game manager: listens for gameCompleted and shows final overlay

let _handled = false;

function createWinOverlay() {
  // If overlay exists, return it
  let existing = document.getElementById('gameWinOverlay');
  if (existing) return existing;

  const overlay = document.createElement('div');
  overlay.id = 'gameWinOverlay';
  overlay.style.position = 'fixed';
  overlay.style.left = '0';
  overlay.style.top = '0';
  overlay.style.right = '0';
  overlay.style.bottom = '0';
  overlay.style.background = 'rgba(2,6,23,0.85)';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = '9999';

  const card = document.createElement('div');
  card.style.background = '#0b1220';
  card.style.borderRadius = '12px';
  card.style.padding = '28px';
  card.style.maxWidth = '520px';
  card.style.width = '90%';
  card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.6)';
  card.style.color = '#e6eef8';
  card.style.textAlign = 'center';

  card.innerHTML = `
    <h2 style="margin:0 0 12px; font-size:1.6rem;">🎉 Glückwunsch!</h2>
    <p style="margin:0 0 18px; color:#cbd5e1;">Du hast alle Level abgeschlossen und die Welt wieder bunt gemacht.</p>
    <div style="display:flex; gap:12px; justify-content:center; margin-top:8px;">
      <button id="replayGameBtn" style="background:#0ea5e9; color:white; border:none; padding:10px 14px; border-radius:8px; cursor:pointer;">Nochmal spielen</button>
      <button id="homeBtn" style="background:transparent; border:1px solid rgba(255,255,255,0.08); color:#e6eef8; padding:10px 14px; border-radius:8px; cursor:pointer;">Zurück zur Startseite</button>
      <button id="closeWinBtn" style="background:#111827; border:1px solid rgba(255,255,255,0.06); color:#cbd5e1; padding:10px 14px; border-radius:8px; cursor:pointer;">Schließen</button>
    </div>
  `;

  overlay.appendChild(card);
  document.body.appendChild(overlay);

  // Button handlers
  overlay.querySelector('#replayGameBtn').addEventListener('click', () => {
    // clear local progress maybe
    try { localStorage.removeItem('gameCompleted'); } catch(e){}
    window.location.reload();
  });

  overlay.querySelector('#homeBtn').addEventListener('click', () => {
    // navigate to root / index.html
    window.location.href = 'index.html';
  });

  overlay.querySelector('#closeWinBtn').addEventListener('click', () => {
    overlay.remove();
  });

  return overlay;
}

// Pause/disable controls optionally
function disableGameControls() {
  document.querySelectorAll('.dpad-btn, .switch-btn, .tutorial-trigger').forEach(el => {
    if (el instanceof HTMLButtonElement) el.disabled = true;
  });
}

function enableGameControls() {
  document.querySelectorAll('.dpad-btn, .switch-btn, .tutorial-trigger').forEach(el => {
    if (el instanceof HTMLButtonElement) el.disabled = false;
  });
}

// Create firework particles
function createFireworkParticle(x, y, color) {
  const particle = document.createElement('div');
  particle.style.position = 'fixed';
  particle.style.width = '6px';
  particle.style.height = '6px';
  particle.style.backgroundColor = color;
  particle.style.borderRadius = '50%';
  particle.style.left = x + 'px';
  particle.style.top = y + 'px';
  particle.style.pointerEvents = 'none';
  particle.style.zIndex = '10000';
  document.body.appendChild(particle);
  return particle;
}

// Create firework explosion
function createFireworkExplosion(x, y) {
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6ab04c', '#c44569', '#f8b500', '#ff6348'];
  const particleCount = 30;
  const particles = [];
  
  for (let i = 0; i < particleCount; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const particle = createFireworkParticle(x, y, color);
    particles.push(particle);
    
    const angle = (Math.PI * 2 * i) / particleCount;
    const velocity = 100 + Math.random() * 100;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;
    
    gsap.to(particle, {
      x: vx,
      y: vy,
      opacity: 0,
      duration: 1.5 + Math.random() * 0.5,
      ease: "power2.out",
      onComplete: () => particle.remove()
    });
  }
}

// Main firework animation
function createFireworks() {
  const fireworksCount = 8;
  const delays = [];
  
  for (let i = 0; i < fireworksCount; i++) {
    delays.push(i * 300 + Math.random() * 500);
  }
  
  delays.forEach((delay, index) => {
    setTimeout(() => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight * 0.7;
      createFireworkExplosion(x, y);
      
      // Create trailing sparkles
      if (Math.random() > 0.5) {
        setTimeout(() => {
          const x2 = Math.random() * window.innerWidth;
          const y2 = Math.random() * window.innerHeight * 0.7;
          createFireworkExplosion(x2, y2);
        }, 200);
      }
    }, delay);
  });
}

// Listen for global gameCompleted event
document.addEventListener('gameCompleted', (e) => {
  if (_handled) return; // only once
  _handled = true;

  // Start firework animation immediately
 if (window.gsap) {
    try {
      createFireworks();
    } catch (err) {
      // ignore
    }
  }

  // simple UX: disable controls and show overlay
  disableGameControls();

  // create overlay
  const overlay = createWinOverlay();

  // small animation with GSAP if available
  if (window.gsap) {
    try {
      gsap.from(overlay.firstChild, { opacity: 0, y: 20, duration: 0.9 });
    } catch (err) {
      // ignore
    }
  }

  // Persist flag
  try { localStorage.setItem('gameCompleted', 'true'); } catch (e) {}

  // Re-enable controls when overlay closed by user
  const closeBtn = overlay.querySelector('#closeWinBtn');
  closeBtn.addEventListener('click', () => {
    enableGameControls();
  });

});

// On load: if localStorage says gameCompleted, show small banner or allow user to replay
(function init() {
  try {
    const done = localStorage.getItem('gameCompleted');
    if (done === 'true') {
      // show a subtle toast or leave it — developer choice; we do nothing now
      // could show a small "Du hast das Spiel bereits abgeschlossen" banner
    }
  } catch(e) {}
})();

