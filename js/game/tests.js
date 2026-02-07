// Register ScrollTrigger plugin (if available) and refresh trigger positions
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  try { gsap.registerPlugin(ScrollTrigger); } catch(e) { /* already registered */ }
  ScrollTrigger.refresh();
  window.addEventListener('resize', () => ScrollTrigger.refresh());
}

// Animation prototype using GSAP
gsap.from(".title", {
  y: -100,         // animate down from above
  duration: 1.2,
  ease: "bounce.out"   // bounce!
});


const btn = document.querySelector(".cta");
    btn.addEventListener("click", () => {
      window.open("game.html", "_blank");
});

    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3 });
    });

    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.4 });
    });


    gsap.to(".float", {
      y: -5,
      x: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      duration: 2.5,
      stagger: 0.6
    });


  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    const inner = card.querySelector('.card-inner');
    let flipped = false; // track if already flipped

    card.addEventListener('mouseenter', () => {
      if (!flipped) {
        gsap.to(inner, { duration: 0.6, rotationY: 180, ease: "power2.inOut" });
        flipped = true; // stay flipped
      }
    });
  });

  const btn2 = document.querySelector(".animated-btn");
const lineH = btn2.querySelector(".horizontal");
const lineV = btn2.querySelector(".vertical");

btn2.addEventListener("mouseenter", () => {
  gsap.to(lineH, { width: "100%", duration: 0.5, ease: "power2.out" });
  gsap.to(lineV, { height: "100%", duration: 0.5, ease: "power2.out" });
});

btn2.addEventListener("mouseleave", () => {
  gsap.to(lineH, { width: 0, duration: 0.5, ease: "power2.in" });
  gsap.to(lineV, { height: 0, duration: 0.5, ease: "power2.in" });
});





const element = document.querySelector(".typewriter");
const text = element.textContent;
element.textContent = ""; 

gsap.to({ length: 0 }, {
  length: text.length,
  duration: 3,
  ease: "none",
  onUpdate: function() {
    element.textContent = text.substr(0, Math.floor(this.targets()[0].length));
  },
  scrollTrigger: {
    trigger: ".typewriter",
    start: "top bottom",     // start when the top of the element reaches the bottom of the viewport
    toggleActions: 'play none none none',
    once: true
  }
});

// From-left fade-in
// (ScrollTrigger-driven `.fromLeft` animation added below; kept for reference.)
    // fromLeft animations (fade and slide in from the left) — triggered when they enter the viewport
    if (document.querySelector('.fromLeft')) {
      gsap.from('.fromLeft', {
        x: -50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.fromLeft',
          start: 'top bottom',
          toggleActions: 'play none none none',
          once: true
        }
      });
    }
// Animation prototype using GSAP
