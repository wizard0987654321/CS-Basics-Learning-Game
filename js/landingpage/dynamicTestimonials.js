// testimonials dynamically loaded from array of objects

export function testimonials() {
    const testimonials = [
  {
    name: "Givi",
    occupation: "THM Student",
    icon: "assets/landingpage/iconBoy.png",
    text: "Das CodeChameleon hat mir geholfen, komplexe If-For-Logik endlich spielerisch zu verstehen. Ein Game-Changer!"
  },
  {
    name: "Nikoloz",
    occupation: "JLU Student",
    icon: "assets/landingpage/iconBoy.png",
    text: "Der Wald der Schleifen macht Wiederholungen endlich begreifbar. Mein Code ist jetzt viel sauberer und effizienter."
  },
  {
    name: "Abdel",
    occupation: "THM Student",
    icon: "assets/landingpage/iconBoy.png",
    text: "Die Berge der Bedingungen haben mir geholfen, logische Pfade sicher zu meistern. Highly recommended!"
  }, 
  {
    name: "Maxine Musterfrau",
    occupation: "THM Student",
    icon: "assets/landingpage/iconGirl.png",
    text: "Das Gameplay ist sehr spannend gestaltet. Man vergisst völlig, dass man eigentlich gerade etwas lernt."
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
}