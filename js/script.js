// =====================================
// MOBILE MENU
// =====================================

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const overlay = document.getElementById("overlay");

if (menuBtn && mobileMenu && overlay) {

    const lines = menuBtn.querySelectorAll(".line");

    function closeMenu() {
        mobileMenu.classList.add("opacity-0");
        mobileMenu.classList.add("invisible");
        mobileMenu.classList.add("-translate-y-4");

        overlay.classList.add("opacity-0");
        overlay.classList.add("invisible");

        lines[0].classList.remove("rotate-45", "translate-y-2");
        lines[1].classList.remove("opacity-0");
        lines[2].classList.remove("-rotate-45", "-translate-y-2");
    }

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
    overlay.addEventListener("click", closeMenu);

    // Reset on Desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth >= 1024) {
            closeMenu();
        }
    });

}


// =====================================
// CAMERA TABS
// =====================================

const tabs = document.querySelectorAll(".camera-tab");
const sections = document.querySelectorAll(".camera-section");

if (tabs.length > 0 && sections.length > 0) {

    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            // Reset tabs
            tabs.forEach(t => {
                t.classList.remove("text-blueink", "border-blueink");
                t.classList.add("text-gray-400", "border-transparent");
            });

            // Activate clicked tab
            tab.classList.remove("text-gray-400", "border-transparent");
            tab.classList.add("text-blueink", "border-blueink");

            // Hide all sections
            sections.forEach(section => {
                section.classList.add("hidden");
            });

            // Show selected section
            const activeSection = document.getElementById(tab.dataset.camera);

            if (activeSection) {
                activeSection.classList.remove("hidden");
            }

        });

    });

}