export function responsiveNavbar() {
    const hamburger = document.querySelector("#hamburger");
    const navMenu = document.querySelector("#nav-menu");
    const navLogo = document.querySelector(".nav-logo"); // 1. Select the logo

    // scroll to the top if game name on navbar clicked
    if (navLogo) {
        navLogo.style.cursor = "pointer"; 
        navLogo.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // if hamburger clicked, show navbar for mobile
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    // if any of navbar links clicked, hide navbar for mobile
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
        });
    });
}