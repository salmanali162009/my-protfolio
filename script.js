
// Scroll Animation
const elements = document.querySelectorAll(".scroll");

function animateScroll() {
    
    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
}
window.addEventListener("scroll", animateScroll);
window.addEventListener("load", animateScroll);

// Mobile Menu
function toggleMenu() {
    const nav = document.getElementById("nav");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}
