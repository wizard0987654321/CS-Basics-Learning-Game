// testimonials dynamically loaded from array of objects

export function testimonials() {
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
}