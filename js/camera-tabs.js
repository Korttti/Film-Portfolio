export function initCameraTabs() {
  const tabs = document.querySelectorAll(".camera-tab");
  const sections = document.querySelectorAll(".camera-section");

  if (tabs.length === 0 || sections.length === 0) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove(...t.dataset.active.split(" "));
        t.classList.add("text-gray-400", "border-transparent");
        t.setAttribute("aria-selected", "false");
      });

      tab.classList.remove("text-gray-400", "border-transparent");
      tab.classList.add(...tab.dataset.active.split(" "));
      tab.setAttribute("aria-selected", "true");

      sections.forEach((section) => section.classList.add("hidden"));

      const activeSection = document.getElementById(tab.dataset.camera);
      if (activeSection) activeSection.classList.remove("hidden");
    });
  });
}
