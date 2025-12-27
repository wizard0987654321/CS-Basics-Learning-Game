// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// animation 1.1 - Logo falling with bounce effect 
gsap.fromTo("#main-logo", 
  { 
    y: -600,    // Start 600px above its natural position
    opacity: 0, 
    scale: 0.8  // Slightly smaller while falling
  }, 
  { 
    duration: 1.8, 
    y: 0,       // End at its natural center
    opacity: 1, 
    scale: 1, 
    ease: "bounce.out", // The magic "falling bounce" effect
    delay: 0.5 
  }
);


// animation 2 - Parallax Scrolling Effect
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".parallax-container",
    start: "top top",    // Start when the top of the container hits the top of the viewport
    end: "bottom top",   // End when the bottom of the container hits the top of the viewport
    scrub: true,         // Smoothly links scroll position to animation
    pin: true            // Keeps the section stuck while layers move
  }
});

// Layer 1: does not move at all
tl.to(".layer-bg", { yPercent: 0, ease: "none" }, 0);

// Layer 2: Moves a bit more (medium)
tl.to(".layer-mid", { yPercent: -5, ease: "none" }, 0);

// Layer 3: Moves the most (fastest foreground)
tl.to(".layer-fg", { yPercent: -15, ease: "none" }, 0);

const ctaBtn = document.querySelector(".cta");

// animation 3 - magnetic mouse effect
ctaBtn.addEventListener("mousemove", (e) => {
  const rect = ctaBtn.getBoundingClientRect();
  
  // Calculate distance from the center of the button
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;

  // Move the button toward the mouse (multiplied by 0.3 for subtleness)
  gsap.to(ctaBtn, { 
    x: x * 0.3, 
    y: y * 0.3, 
    duration: 0.3,
    ease: "power2.out"
  });
});

// Reset position when mouse leaves
ctaBtn.addEventListener("mouseleave", () => {
  gsap.to(ctaBtn, { 
    x: 0, 
    y: 0, 
    duration: 0.5, 
    ease: "power2.out" // Clean return to center
  });
});

// Navigation
ctaBtn.addEventListener("click", () => {
  window.open("game.html", "_blank");
});

// animation 4 - typewriter effect for video text

const typeTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".video-section",
    start: "top 70%", // Starts when section is 70% from the top
    toggleActions: "play none none none" // Plays only once
  }
});

typeTimeline.to(".video-title", {
  duration: 4, 
  text: "codeChameleon – Dein Coding Abenteuer",
  ease: "none"
});

// animation 5 - character slider

const cards = document.querySelectorAll(".card");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
let currentIndex = 0;

function updateSlider() {
  cards.forEach((card, index) => {
    let offset = index - currentIndex;
    
    // Logic to make it feel like a 3D arc
    let xTranslation = offset * 150; // Distance between cards
    let zTranslation = Math.abs(offset) * -200; // Move back in space
    let rotationY = offset * -35; // Tilt the side cards
    let opacity = Math.abs(offset) > 2 ? 0 : 1; // Hide cards far away
    
    gsap.to(card, {
      x: xTranslation,
      z: zTranslation,
      rotationY: rotationY,
      opacity: opacity,
      duration: 0.8,
      ease: "power2.out",
      zIndex: 10 - Math.abs(offset), // Active card stays on top
      filter: `blur(${Math.abs(offset) * 2}px)` // Side cards get blurry
    });
  });
}

// Navigation Events
nextBtn.addEventListener("click", () => {
  if (currentIndex < cards.length - 1) {
    currentIndex++;
    updateSlider();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
  }
});

// Initialize
updateSlider();

// animation 6 - world cards, on hover show picture flip

// --- World 1 (Coming from the RIGHT) ---
const tlRight = gsap.timeline({
  scrollTrigger: {
    trigger: ".world-right",
    start: "top 80%", // Starts when the card is 80% into the viewport
    toggleActions: "play none none none"
  }
});

tlRight.from(".world-right .image-container", { x: 100, opacity: 0, duration: 1, ease: "power2.out" })
       .from(".world-right .world-title", { x: 50, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6") // Starts 0.6s early
       .from(".world-right .world-description", { x: 30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6");

// --- World 2 (Coming from the LEFT) ---
const tlLeft = gsap.timeline({
  scrollTrigger: {
    trigger: ".world-left",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});

tlLeft.from(".world-left .image-container", { x: -100, opacity: 0, duration: 1, ease: "power2.out" })
      .from(".world-left .world-title", { x: -50, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
      .from(".world-left .world-description", { x: -30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6");


// animation 7 - dynamic testimonials, on hover turn card

const testimonials = [
  {
    name: "Givi Sabashvili",
    occupation: "THM Student",
    icon: "assets/landingpage/iconBoy.png",
    text: "Die Syntax-Wildnis hat mir geholfen, komplexe If-Else-Logik endlich spielerisch zu verstehen. Ein Game-Changer!"
  },
  {
    name: "Givi Sabashvili",
    occupation: "THM Student",
    icon: "assets/landingpage/iconBoy.png",
    text: "Die Syntax-Wildnis hat mir geholfen, komplexe If-Else-Logik endlich spielerisch zu verstehen. Ein Game-Changer!"
  },
  {
    name: "Givi Sabashvili",
    occupation: "THM Student",
    icon: "assets/landingpage/iconBoy.png",
    text: "Die Syntax-Wildnis hat mir geholfen, komplexe If-Else-Logik endlich spielerisch zu verstehen. Ein Game-Changer!"
  }, 
  {
    name: "Givi Sabashvili",
    occupation: "THM Student",
    icon: "assets/landingpage/iconBoy.png",
    text: "Die Syntax-Wildnis hat mir geholfen, komplexe If-Else-Logik endlich spielerisch zu verstehen. Ein Game-Changer!"
  }
];

const root = document.getElementById('testimonial-root');

testimonials.forEach(item => {
  const card = document.createElement('div');
  card.className = 'testimonial-card';
  card.innerHTML = `
    <div class="testimonial-header">
      <img src="${item.icon}" class="user-icon" alt="${item.name}">
      <div class="user-info">
        <h4 class="user-name">${item.name}</h4>
        <p class="user-occupation">${item.occupation}</p>
      </div>
    </div>
    <p class="testimonial-text">${item.text}</p>
  `;
  root.appendChild(card);
});

