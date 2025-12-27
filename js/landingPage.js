gsap.registerPlugin(ScrollTrigger, TextPlugin);

const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// animation 1.1
gsap.fromTo("#main-logo", 
  { 
    y: -600, 
    opacity: 0, 
    scale: 0.8 
  }, 
  { 
    duration: 1.8, 
    y: 0, 
    opacity: 1, 
    scale: 1, 
    ease: "bounce.out", 
    delay: 0.5 
  }
);

// animation 2
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".parallax-container",
    start: "top top",
    end: "bottom top",
    scrub: true,
    pin: true
  }
});

tl.to(".layer-bg", { yPercent: 0, ease: "none" }, 0);
tl.to(".layer-mid", { yPercent: -5, ease: "none" }, 0);
tl.to(".layer-fg", { yPercent: -15, ease: "none" }, 0);

// animation 3
const ctaBtn = document.querySelector(".cta");

ctaBtn.addEventListener("mousemove", (e) => {
  const rect = ctaBtn.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;

  gsap.to(ctaBtn, { 
    x: x * 0.3, 
    y: y * 0.3, 
    duration: 0.3,
    ease: "power2.out"
  });
});

ctaBtn.addEventListener("mouseleave", () => {
  gsap.to(ctaBtn, { x: 0, y: 0, duration: 0.5, ease: "power2.out" });
});

ctaBtn.addEventListener("click", () => {
  window.open("game.html", "_blank");
});

// animation 4
const typeTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".video-section",
    start: "top 70%",
    toggleActions: "play none none none"
  }
});

typeTimeline.to(".video-title", {
  duration: 4, 
  text: "codeChameleon – Dein Coding Abenteuer",
  ease: "none"
});

// animation 5
const cards = document.querySelectorAll(".card");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
let currentIndex = 0;

function updateSlider() {
  cards.forEach((card, index) => {
    let offset = index - currentIndex;
    let xTranslation = offset * 150;
    let zTranslation = Math.abs(offset) * -200;
    let rotationY = offset * -35;
    let opacity = Math.abs(offset) > 2 ? 0 : 1;
    
    gsap.to(card, {
      x: xTranslation,
      z: zTranslation,
      rotationY: rotationY,
      opacity: opacity,
      duration: 0.8,
      ease: "power2.out",
      zIndex: 10 - Math.abs(offset),
      filter: `blur(${Math.abs(offset) * 2}px)`
    });
  });
}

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

updateSlider();

// animation 6
const tlRight = gsap.timeline({
  scrollTrigger: {
    trigger: ".world-right",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});

tlRight.from(".world-right .image-container", { x: 100, opacity: 0, duration: 1, ease: "power2.out" })
       .from(".world-right .world-title", { x: 50, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
       .from(".world-right .world-description", { x: 30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6");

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

// animation 7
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

// animation 8
gsap.to(".float", {
  y: -10,
  x: 5,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
  duration: 2.5,
  stagger: {
    each: 0.6,
    from: "start"
  }
});