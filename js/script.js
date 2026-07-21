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
            // Reset all tabs to inactive state
            tabs.forEach(t => {
                const activeClasses = t.dataset.active.split(" ");
                t.classList.remove(...activeClasses);
                t.classList.add("text-gray-400", "border-transparent");
            });

            // Apply specific active classes to clicked tab
            const currentActiveClasses = tab.dataset.active.split(" ");
            tab.classList.remove("text-gray-400", "border-transparent");
            tab.classList.add(...currentActiveClasses);

            // Hide all sections
            sections.forEach(section => section.classList.add("hidden"));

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



// =====================================
// HELLO LANGUAGES
// =====================================

const helloText = document.getElementById("hello-text");

if (helloText) {

    const helloLanguages = [
        "bonjour!",      // French
        "hello!",        // English
        "kumusta!",      // Filipino
        "こんにちは!",     // Japanese
        "안녕하세요!",      // Korean
        "你好!",          // Chinese (Mandarin)
        "¡hola!",        // Spanish
        "ciao!",         // Italian
        "hallo!",        // German
        "halo!",         // Indonesian / Malay
        "olá!",          // Portuguese
        "नमस्ते!",        // Hindi
        "مرحباً!",       // Arabic
        "jambo!",        // Swahili
        "привет!"        // Russian
    ];

    let index = 0;

    setInterval(() => {

        // Fade out
        helloText.classList.add("opacity-0");

        setTimeout(() => {

            index = (index + 1) % helloLanguages.length;
            helloText.textContent = helloLanguages[index];

            // Fade back in
            helloText.classList.remove("opacity-0");

        }, 500);

    }, 2000);

}



// =====================================
// ARCHIVE GALLERY
// =====================================

function loadGallery(containerId, folder, images) {

    const gallery = document.getElementById(containerId);

    if (!gallery) return;

    gallery.innerHTML = "";

    const isMobile = window.innerWidth < 768;

    images.forEach((image, index) => {

        let layoutClasses = "";

        if (isMobile) {
            // MOBILE (2 columns):
            // The featured 4:3 photo spans 2 columns, taking 1 row.
            // The small photos stay 1 column each.
            if (index % 5 === 0) {
                layoutClasses = "col-span-2 aspect-[4/3]";
            } else {
                layoutClasses = "col-span-1 aspect-[4/3]";
            }
        } else {
            // DESKTOP (4 columns):
            // The big feature spans 2 cols & 2 rows (forming a clean 4:3 block matching 4 small images).
            // Small images span 1 col & 1 row each.
            if (index % 6 === 0) {
                layoutClasses = "md:col-span-2 md:row-span-2 aspect-[4/3]";
            } else {
                layoutClasses = "md:col-span-1 md:row-span-1 aspect-[4/3]";
            }
        }

        gallery.innerHTML += `
            <div class="${layoutClasses} overflow-hidden rounded-sm group relative w-full h-full">

                <img
                    src="images/${folder}/${image}"
                    data-folder="${folder}"
                    data-image="${image}"
                    alt="${folder} Film Photograph"
                    loading="lazy"
                    class="gallery-image
                    w-full h-full object-cover
                    group-hover:scale-105
                    transition duration-500
                    cursor-pointer">

            </div>
        `;
    });
}



// =====================================
// KODAK FILES
// =====================================

const kodakImages = [];

for (let i = 1; i <= 59; i++) {
    kodakImages.push(`Roll ${i}.png`);
}



// =====================================
// CANON FILES
// =====================================

const canonImages = [];

for (let i = 1; i <= 59; i++) {
    canonImages.push(`Roll ${i}.png`);
}



// =====================================
// LOAD GALLERIES
// =====================================

loadGallery("kodak-gallery", "Kodak", kodakImages);
loadGallery("canon-gallery", "Canon", canonImages);



// =====================================
// RELOAD GALLERY ON RESIZE
// =====================================

window.addEventListener("resize", () => {
    loadGallery("kodak-gallery", "Kodak", kodakImages);
    loadGallery("canon-gallery", "Canon", canonImages);
});



// =====================================
// ENABLE LIGHTBOX
// =====================================

document.addEventListener("click", (e) => {

    if (!e.target.classList.contains("gallery-image"))
        return;

    const folder = e.target.dataset.folder;
    const image = e.target.dataset.image;

    const images =
        folder === "Kodak"
            ? kodakImages
            : canonImages;

    const index = images.indexOf(image);

    openLightbox(folder, images, index);

});



// =====================================
// LIGHTBOX
// =====================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");

const closeBtn = document.getElementById("lightbox-close");
const prevBtn = document.getElementById("lightbox-prev");
const nextBtn = document.getElementById("lightbox-next");

let currentImages = [];
let currentFolder = "";
let currentIndex = 0;

function showImage(index) {

    currentIndex = index;

    lightboxImage.classList.add("opacity-0");

    setTimeout(() => {

        lightboxImage.src =
            `images/${currentFolder}/${currentImages[currentIndex]}`;

        lightboxImage.onload = () => {
            lightboxImage.classList.remove("opacity-0");
        };

    }, 120);

}

function openLightbox(folder, images, index) {

    currentFolder = folder;
    currentImages = images;
    currentIndex = index;

    document.body.style.overflow = "hidden";

    showImage(index);

    requestAnimationFrame(() => {
        lightbox.classList.remove("opacity-0", "invisible");
    });

}

function closeLightbox() {

    lightboxImage.classList.add("opacity-0");
    lightbox.classList.add("opacity-0");

    setTimeout(() => {

        lightbox.classList.add("invisible");
        document.body.style.overflow = "";

    }, 300);

}

function nextImage() {

    currentIndex++;

    if (currentIndex >= currentImages.length)
        currentIndex = 0;

    showImage(currentIndex);

}

function prevImage() {

    currentIndex--;

    if (currentIndex < 0)
        currentIndex = currentImages.length - 1;

    showImage(currentIndex);

}

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", prevImage);

closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox)
        closeLightbox();

});

document.addEventListener("keydown", (e) => {

    if (lightbox.classList.contains("hidden"))
        return;

    if (e.key === "Escape")
        closeLightbox();

    if (e.key === "ArrowRight")
        nextImage();

    if (e.key === "ArrowLeft")
        prevImage();

});




