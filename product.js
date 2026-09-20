const announcementTrack = document.querySelector(
  ".announcement-bar__track"
);

const announcementList = document.querySelector(
  ".announcement-bar__list"
);

const languageSelector = document.querySelector(".language-selector");
const languageButton = document.querySelector("#language-button");
const languageMenu = document.querySelector("#language-menu");

const mainImage = document.querySelector("#product-gallery-main-image");

const thumbnailButtons = document.querySelectorAll(
  ".product-gallery__thumbnail"
);

function createAnnouncementLoop() {
  const firstCopy = announcementList.cloneNode(true);
  const secondCopy = announcementList.cloneNode(true);

  firstCopy.removeAttribute("aria-label");
  secondCopy.removeAttribute("aria-label");
  firstCopy.setAttribute("aria-hidden", "true");
  secondCopy.setAttribute("aria-hidden", "true");

  announcementTrack.append(firstCopy, secondCopy);
}

function toggleLanguageMenu() {
  const isOpen = languageButton.getAttribute("aria-expanded") === "true";

  languageButton.setAttribute("aria-expanded", String(!isOpen));
  languageMenu.hidden = isOpen;
}

function closeLanguageMenu() {
  languageButton.setAttribute("aria-expanded", "false");
  languageMenu.hidden = true;
}

function showGalleryImage(index) {
  const activeThumbnail = thumbnailButtons[index];

  mainImage.src = activeThumbnail.dataset.galleryImage;
  mainImage.alt = activeThumbnail.dataset.galleryAlt;

  thumbnailButtons.forEach((button) => {
    button.classList.remove("product-gallery__thumbnail--active");
  });

  activeThumbnail.classList.add("product-gallery__thumbnail--active");
}

languageButton.addEventListener("click", toggleLanguageMenu);

document.addEventListener("click", (event) => {
  if (!languageSelector.contains(event.target)) {
    closeLanguageMenu();
  }
});

thumbnailButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    showGalleryImage(index);
  });
});

createAnnouncementLoop();
