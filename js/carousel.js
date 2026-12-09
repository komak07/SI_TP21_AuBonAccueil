const menuCarousel = document.querySelector("#menuCarousel");

const menuTrack = menuCarousel.querySelector(".carousel-track");
const menuCards = menuCarousel.querySelectorAll(".menu-card");
const menuDots = menuCarousel.querySelectorAll(".carousel-dot");

const prevMenu = menuCarousel.querySelector(".prev");
const nextMenu = menuCarousel.querySelector(".next");

let currentMenu = 2;

function afficherMenu(index) {

    // Navigation circulaire
    currentMenu = (index + menuCards.length) % menuCards.length;

    // Centrage de la carte sélectionnée
    const carte = menuCards[currentMenu];

    const position =
        carte.offsetLeft + carte.offsetWidth / 2;

    menuTrack.style.transform =
        `translateX(-${position}px)`;

    // Activation des cartes
    menuCards.forEach((card, i) => {
        card.classList.toggle("active", i === currentMenu);
    });

    // Activation des points
    menuDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentMenu);
    });
}

// Menu précédent
prevMenu.addEventListener("click", () => {
    afficherMenu(currentMenu - 1);
});

// Menu suivant
nextMenu.addEventListener("click", () => {
    afficherMenu(currentMenu + 1);
});

// Sélection directe
menuDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        afficherMenu(index);
    });
});

// Recentrage au redimensionnement
window.addEventListener("resize", () => {
    afficherMenu(currentMenu);
});

// Initialisation
afficherMenu(currentMenu);