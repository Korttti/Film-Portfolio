import { GALLERY_DATA } from "./gallery-data.js";
import { debounce } from "./utils.js";

const GALLERIES = [
  { containerId: "kodak-gallery", folder: "Kodak" },
  { containerId: "canon-gallery", folder: "Canon" },
];

function layoutClassesFor(index, isMobile) {
  if (isMobile) {
    // 2 columns: every 5th image is a featured 2-col tile.
    return index % 5 === 0 ? "col-span-2 aspect-[4/3]" : "col-span-1 aspect-[4/3]";
  }
  // 4 columns: every 6th image is a featured 2x2 tile.
  return index % 6 === 0
    ? "md:col-span-2 md:row-span-2 aspect-[4/3]"
    : "md:col-span-1 md:row-span-1 aspect-[4/3]";
}

function renderGalleryItem(folder, image, index, isMobile) {
  const layoutClasses = layoutClassesFor(index, isMobile);

  return `
    <div class="${layoutClasses} overflow-hidden rounded-sm group relative w-full h-full">
      <img
        src="images/${folder}/${image}"
        data-folder="${folder}"
        data-image="${image}"
        alt="${folder} film photograph ${index + 1}"
        loading="lazy"
        class="gallery-image w-full h-full object-cover group-hover:scale-105 transition duration-500 cursor-pointer">
    </div>`;
}

function loadGallery(containerId, folder, images) {
  const gallery = document.getElementById(containerId);
  if (!gallery) return;

  const isMobile = window.innerWidth < 768;

  // Build the full markup as an array and join once, instead of
  // repeatedly appending to innerHTML inside the loop (which forces
  // the browser to re-parse the whole accumulated string every time).
  const itemsHtml = images
    .map((image, index) => renderGalleryItem(folder, image, index, isMobile))
    .join("");

  gallery.innerHTML = itemsHtml;
}

function loadAllGalleries() {
  for (const { containerId, folder } of GALLERIES) {
    loadGallery(containerId, folder, GALLERY_DATA[folder] ?? []);
  }
}

export function initGalleries() {
  const hasAnyGallery = GALLERIES.some(({ containerId }) => document.getElementById(containerId));
  if (!hasAnyGallery) return;

  loadAllGalleries();
  window.addEventListener("resize", debounce(loadAllGalleries, 200));
}
