const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const overlay = document.getElementById("overlay");

const lines = menuBtn.querySelectorAll(".line");

// Toggle Menu
menuBtn.addEventListener("click", () => {

    // Mobile Menu
    mobileMenu.classList.toggle("opacity-0");
    mobileMenu.classList.toggle("invisible");
    mobileMenu.classList.toggle("-translate-y-4");

    // Overlay
    overlay.classList.toggle("opacity-0");
    overlay.classList.toggle("invisible");

    // Hamburger Animation
    lines[0].classList.toggle("rotate-45");
    lines[0].classList.toggle("translate-y-2");

    lines[1].classList.toggle("opacity-0");

    lines[2].classList.toggle("-rotate-45");
    lines[2].classList.toggle("-translate-y-2");

});


// Close when clicking outside
overlay.addEventListener("click", () => {

    mobileMenu.classList.add("opacity-0");
    mobileMenu.classList.add("invisible");
    mobileMenu.classList.add("-translate-y-4");

    overlay.classList.add("opacity-0");
    overlay.classList.add("invisible");

    lines[0].classList.remove("rotate-45", "translate-y-2");
    lines[1].classList.remove("opacity-0");
    lines[2].classList.remove("-rotate-45", "-translate-y-2");

});


// Reset on Desktop
window.addEventListener("resize", () => {

    if (window.innerWidth >= 1024) {

        mobileMenu.classList.add("opacity-0");
        mobileMenu.classList.add("invisible");
        mobileMenu.classList.add("-translate-y-4");

        overlay.classList.add("opacity-0");
        overlay.classList.add("invisible");

        lines[0].classList.remove("rotate-45", "translate-y-2");
        lines[1].classList.remove("opacity-0");
        lines[2].classList.remove("-rotate-45", "-translate-y-2");

    }

});