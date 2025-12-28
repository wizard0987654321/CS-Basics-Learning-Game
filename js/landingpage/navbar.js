export function responsiveNavbar() {
    const hamburger = document.querySelector("#hamburger");
    const navMenu = document.querySelector("#nav-menu");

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