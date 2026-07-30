import { GALLERY_DATA } from "./gallery-data.js";

export function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  // Pages without a gallery (index/about/contact) don't render the
  // lightbox markup at all. Bail out instead of calling
  // addEventListener on null, which previously threw and silently
  // skipped the rest of this feature on those pages.
  if (!lightbox || !lightboxImage || !closeBtn || !prevBtn || !nextBtn) return;

  let currentImages = [];
  let currentFolder = "";
  let currentIndex = 0;
  let isOpen = false;

  function showImage(index) {
    currentIndex = index;
    lightboxImage.classList.add("opacity-0");

    setTimeout(() => {
      lightboxImage.src = `images/${currentFolder}/${currentImages[currentIndex]}`;
      lightboxImage.alt = `${currentFolder} film photograph ${currentIndex + 1}`;
      lightboxImage.onload = () => lightboxImage.classList.remove("opacity-0");
    }, 120);
  }

  function openLightbox(folder, images, index) {
    currentFolder = folder;
    currentImages = images;
    isOpen = true;

    document.body.style.overflow = "hidden";
    showImage(index);

    requestAnimationFrame(() => {
      lightbox.classList.remove("opacity-0", "invisible");
    });
  }

  function closeLightbox() {
    isOpen = false;
    lightboxImage.classList.add("opacity-0");
    lightbox.classList.add("opacity-0");

    setTimeout(() => {
      lightbox.classList.add("invisible");
      document.body.style.overflow = "";
    }, 300);
  }

  function nextImage() {
    showImage((currentIndex + 1) % currentImages.length);
  }

  function prevImage() {
    showImage((currentIndex - 1 + currentImages.length) % currentImages.length);
  }

  // Open the lightbox when any rendered gallery thumbnail is clicked.
  document.addEventListener("click", (event) => {
    if (!event.target.classList.contains("gallery-image")) return;

    const { folder, image } = event.target.dataset;
    const images = GALLERY_DATA[folder] ?? [];
    const index = images.indexOf(image);

    openLightbox(folder, images, index);
  });

  nextBtn.addEventListener("click", nextImage);
  prevBtn.addEventListener("click", prevImage);
  closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!isOpen) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") nextImage();
    if (event.key === "ArrowLeft") prevImage();
  });
}
