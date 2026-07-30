export function initMobileMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const overlay = document.getElementById("overlay");

  if (!menuBtn || !mobileMenu || !overlay) return;

  const lines = menuBtn.querySelectorAll(".line");

  function setOpen(isOpen) {
    mobileMenu.classList.toggle("opacity-0", !isOpen);
    mobileMenu.classList.toggle("invisible", !isOpen);
    mobileMenu.classList.toggle("-translate-y-4", !isOpen);

    overlay.classList.toggle("opacity-0", !isOpen);
    overlay.classList.toggle("invisible", !isOpen);

    lines[0].classList.toggle("rotate-45", isOpen);
    lines[0].classList.toggle("translate-y-2", isOpen);
    lines[1].classList.toggle("opacity-0", isOpen);
    lines[2].classList.toggle("-rotate-45", isOpen);
    lines[2].classList.toggle("-translate-y-2", isOpen);

    menuBtn.setAttribute("aria-expanded", String(isOpen));
  }

  let isOpen = false;

  menuBtn.addEventListener("click", () => {
    isOpen = !isOpen;
    setOpen(isOpen);
  });

  overlay.addEventListener("click", () => {
    isOpen = false;
    setOpen(false);
  });

  // Reset on desktop so the menu doesn't stay "open" if the window
  // is resized past the lg breakpoint.
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && isOpen) {
      isOpen = false;
      setOpen(false);
    }
  });
}
