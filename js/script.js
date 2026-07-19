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


// =====================================
// CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");
        const formMessage = document.getElementById("form-message");

        // Remove previous input borders
        [name, email, subject, message].forEach(input => {
            input.classList.remove("border-red-500");
        });

        // Hide previous message
        formMessage.classList.add("hidden");
        formMessage.classList.remove("text-red-600", "text-green-600");

        // Validation
        if (name.value.trim() === "") {

            formMessage.textContent = "Please enter your name.";
            formMessage.classList.remove("hidden");
            formMessage.classList.add("text-red-600");

            name.classList.add("border-red-500");
            name.focus();

            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {

            formMessage.textContent = "Please enter a valid email address.";
            formMessage.classList.remove("hidden");
            formMessage.classList.add("text-red-600");

            email.classList.add("border-red-500");
            email.focus();

            return;

        }

        if (subject.value.trim() === "") {

            formMessage.textContent = "Please enter a subject.";
            formMessage.classList.remove("hidden");
            formMessage.classList.add("text-red-600");

            subject.classList.add("border-red-500");
            subject.focus();

            return;

        }

        if (message.value.trim() === "") {

            formMessage.textContent = "Please enter your message.";
            formMessage.classList.remove("hidden");
            formMessage.classList.add("text-red-600");

            message.classList.add("border-red-500");
            message.focus();

            return;

        }

        // Success
        formMessage.textContent = "Thank you! Your message has been sent successfully.";
        formMessage.classList.remove("hidden");
        formMessage.classList.add("text-green-600");

        contactForm.reset();

    });

}


// =====================================
// THANK YOU LANGUAGES
// =====================================

const thankYouText = document.getElementById("thank-you-text");

if (thankYouText) {

    const thankYouLanguages = [
        "merci beaucoup!",   // French
        "thank you!",        // English
        "salamat!",          // Filipino
        "ありがとう!",         // Japanese
        "감사합니다!",         // Korean
        "谢谢!",              // Chinese
        "gracias!",          // Spanish
        "grazie!",           // Italian
        "danke!",            // German
        "terima kasih!",     // Indonesian / Malay
        "obrigado!",         // Portuguese
        "dhanyavaad!",       // Hindi
        "شكراً!",            // Arabic
        "asante!",           // Swahili
        "cпасибо!"           // Russian
    ];

    let index = 0;

    setInterval(() => {

        // Fade out
        thankYouText.classList.add("opacity-0");

        setTimeout(() => {

            index = (index + 1) % thankYouLanguages.length;
            thankYouText.textContent = thankYouLanguages[index];

            // Fade back in
            thankYouText.classList.remove("opacity-0");

        }, 500);

    }, 2000);

}