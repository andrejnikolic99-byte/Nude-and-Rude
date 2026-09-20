/* DOM references*/

const announcementTrack = document.querySelector(
  ".announcement-bar__track"
);

const announcementList = document.querySelector(
  ".announcement-bar__list"
);

const productAnnouncementTracks = document.querySelectorAll(
  ".product-announcement__track"
);

const languageSelector = document.querySelector(".language-selector");
const languageButton = document.querySelector("#language-button");
const languageMenu = document.querySelector("#language-menu");
const desktopLanguageSlot = document.querySelector(
  "#desktop-language-slot"
);
const mobileLanguageSlot = document.querySelector(
  "#mobile-language-slot"
);
const mobileNavigationMedia = window.matchMedia(
  "(max-width: 47.999rem)"
);

const mainNavigation = document.querySelector(".main-navigation");
const navigationMenu = document.querySelector(".main-navigation__menu");
const shopMenu = document.querySelector("#shop-menu");
const shopMenuBackdrop = document.querySelector("#shop-menu-backdrop");
const mobileMenuButton = document.querySelector("#mobile-menu-button");
const navigationDropdownButtons = document.querySelectorAll(
  "[data-navigation-dropdown]"
);

const searchButton = document.querySelector("#search-button");
const allProductsSearchButton = document.querySelector(
  "#all-products-search-button"
);
const searchPanel = document.querySelector("#search-panel");
const searchInput = document.querySelector("#site-search");
const searchCloseButton = document.querySelector("#search-close-button");
const searchForm = document.querySelector(".search-form");
const searchResultsSection = document.querySelector(
  "#search-results-section"
);
const searchProductsGrid = document.querySelector(
  "#search-products-grid"
);

const cartCountElement = document.querySelector("#cart-count");
const productsCarouselTrack = document.querySelector(
  "#products-carousel-track"
);
const carouselArrowButtons = document.querySelectorAll(
  "[data-carousel-direction]"
);
const carouselPageButtons = document.querySelectorAll(
  "[data-carousel-page]"
);

const pageFiveCarouselPages = document.querySelectorAll(
  ".page-five-carousel__page"
);
const pageFiveCarouselDots = document.querySelectorAll(
  "[data-page-five-page]"
);
const pageFiveCarouselArrows = document.querySelectorAll(
  "[data-page-five-direction]"
);

const reviewsCarouselViewport = document.querySelector(
  "#reviews-carousel-viewport"
);
const reviewsCarouselTrack = document.querySelector(
  ".reviews-carousel__track"
);
const reviewsCarouselArrowButtons = document.querySelectorAll(
  "[data-reviews-direction]"
);
const reviewsCarouselDots = document.querySelectorAll(
  "[data-reviews-page]"
);
const reviewVideoPlayButtons = document.querySelectorAll(
  "[data-review-video-play]"
);
const reviewVideos = document.querySelectorAll(
  ".review-video-card__media"
);



/* State*/

let cartCount = 0;
let currentCarouselPage = 0;
let currentPageFiveCarouselPage = 0;
let currentReviewsPage = 0;
let shopMenuCloseTimer;

const products = [
  {
    name: "Self Tanning Mousse",
    price: "2 699 RSD",
    oldPrice: "3 299 RSD",
    image: "assets/images/Produkt-1.png",
    hoverImage: "assets/images/produkt-1-hover.png",
    badge: "Akcija",
    url: "#",
  },
  {
    name: "Tanning Essentials Set",
    price: "6 999 RSD",
    image: "assets/images/Produkt-2.png",
    hoverImage: "assets/images/produkt-1-hover.png",
    url: "#",
  },
  {
    name: "Face Tan Water",
    price: "2 699 RSD",
    image: "assets/images/Produkt-3.png",
    hoverImage: "assets/images/produkt-1-hover.png",
    url: "#",
  },
  {
    name: "Tanning Essentials Set",
    price: "6 999 RSD",
    image: "assets/images/Produkt-4.png",
    hoverImage: "assets/images/produkt-1-hover.png",
    url: "#",
  },
];


/*Functions*/

function createAnnouncementLoop() {
  const firstCopy = announcementList.cloneNode(true);
  const secondCopy = announcementList.cloneNode(true);

  firstCopy.removeAttribute("aria-label");
  secondCopy.removeAttribute("aria-label");

  firstCopy.setAttribute("aria-hidden", "true");
  secondCopy.setAttribute("aria-hidden", "true");

  announcementTrack.append(firstCopy, secondCopy);
}

function createProductAnnouncementLoop() {
  productAnnouncementTracks.forEach((track) => {
    const content = track.querySelector(
      ".product-announcement__content"
    );
    const firstCopy = content.cloneNode(true);
    const secondCopy = content.cloneNode(true);

    firstCopy.setAttribute("aria-hidden", "true");
    secondCopy.setAttribute("aria-hidden", "true");

    track.append(firstCopy, secondCopy);
  });
}

function toggleLanguageMenu() {
  const isOpen =
    languageButton.getAttribute("aria-expanded") === "true";

  languageButton.setAttribute("aria-expanded", String(!isOpen));
  languageMenu.hidden = isOpen;
}

function closeLanguageMenu() {
  languageButton.setAttribute("aria-expanded", "false");
  languageMenu.hidden = true;
}

function handleLanguageClick(event) {
  if (!languageSelector.contains(event.target)) {
    closeLanguageMenu();
  }
}

function handleLanguageKeydown(event) {
  if (event.key === "Escape") {
    closeLanguageMenu();
    closeNavigationDropdowns();
    closeMobileMenu();
    closeSearchPanel();
  }
}

function placeLanguageSelector() {
  const targetSlot = mobileNavigationMedia.matches
    ? mobileLanguageSlot
    : desktopLanguageSlot;

  closeLanguageMenu();
  targetSlot.append(languageSelector);
}

function closeMobileMenu() {
  mobileMenuButton.setAttribute("aria-expanded", "false");
  mobileMenuButton.setAttribute("aria-label", "Otvori glavni meni");
  navigationMenu.classList.remove("main-navigation__menu--open");
  closeNavigationDropdowns();
}

function toggleMobileMenu() {
  const isOpen = mobileMenuButton.getAttribute("aria-expanded") === "true";

  if (isOpen) {
    closeMobileMenu();
    return;
  }

  mobileMenuButton.setAttribute("aria-expanded", "true");
  mobileMenuButton.setAttribute("aria-label", "Zatvori glavni meni");
  navigationMenu.classList.add("main-navigation__menu--open");
  closeNavigationDropdowns();
  closeSearchPanel();
}

function handleMobileMenuClick(event) {
  if (!mainNavigation.contains(event.target)) {
    closeMobileMenu();
  }
}

function openShopMegaMenu() {
  window.clearTimeout(shopMenuCloseTimer);
  shopMenu.classList.remove("shop-mega-menu--closing");
  shopMenuBackdrop.classList.remove("shop-menu-backdrop--closing");
  shopMenu.hidden = false;
  shopMenuBackdrop.hidden = false;
}

function closeShopMegaMenu() {
  if (shopMenu.hidden) {
    shopMenuBackdrop.hidden = true;
    return;
  }

  shopMenu.classList.add("shop-mega-menu--closing");
  shopMenuBackdrop.classList.add("shop-menu-backdrop--closing");
  window.clearTimeout(shopMenuCloseTimer);

  shopMenuCloseTimer = window.setTimeout(() => {
    shopMenu.hidden = true;
    shopMenuBackdrop.hidden = true;
    shopMenu.classList.remove("shop-mega-menu--closing");
    shopMenuBackdrop.classList.remove("shop-menu-backdrop--closing");
  }, 200);
}

function closeNavigationDropdowns(exceptButton = null) {
  navigationDropdownButtons.forEach((button) => {
    if (button === exceptButton) {
      return;
    }

    const menuId = button.getAttribute("aria-controls");
    const menu = document.querySelector(`#${menuId}`);

    button.setAttribute("aria-expanded", "false");

    if (menuId !== "shop-menu") {
      menu.hidden = true;
    }
  });

  const keepsShopMenuOpen =
    exceptButton?.getAttribute("aria-controls") === "shop-menu";

  if (!keepsShopMenuOpen) {
    closeShopMegaMenu();
  }
}

function toggleNavigationDropdown(event) {
  const button = event.currentTarget;
  const menuId = button.getAttribute("aria-controls");
  const menu = document.querySelector(`#${menuId}`);
  const isOpen = button.getAttribute("aria-expanded") === "true";

  closeNavigationDropdowns(button);
  button.setAttribute("aria-expanded", String(!isOpen));

  if (menuId === "shop-menu") {
    if (isOpen) {
      closeShopMegaMenu();
    } else {
      openShopMegaMenu();
    }

    return;
  }

  menu.hidden = isOpen;
}

function handleNavigationClick(event) {
  if (!navigationMenu.contains(event.target)) {
    closeNavigationDropdowns();
  }
}

function finishClosingSearchPanel() {
  searchPanel.hidden = true;
  searchPanel.classList.remove("search-panel--closing");
  searchInput.value = "";
  clearSearchResults();
}

function openSearchPanel() {
  searchPanel.removeEventListener(
    "animationend",
    finishClosingSearchPanel
  );

  searchPanel.classList.remove("search-panel--closing");
  searchButton.setAttribute("aria-expanded", "true");
  searchPanel.hidden = false;
  closeMobileMenu();
  closeNavigationDropdowns();
  searchInput.focus();
}

function toggleSearchPanel() {
  const isOpen = searchButton.getAttribute("aria-expanded") === "true";

  if (isOpen) {
    closeSearchPanel();
    return;
  }

  openSearchPanel();
}

function closeSearchPanel() {
  const isClosing = searchPanel.classList.contains(
    "search-panel--closing"
  );

  if (searchPanel.hidden || isClosing) {
    return;
  }

  searchButton.setAttribute("aria-expanded", "false");
  searchPanel.classList.add("search-panel--closing");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    finishClosingSearchPanel();
    return;
  }

  searchPanel.addEventListener(
    "animationend",
    finishClosingSearchPanel,
    { once: true }
  );
}

function handleSearchClose() {
  if (!searchResultsSection.hidden) {
    clearSearchResults();
    return;
  }

  closeSearchPanel();
}

function normalizeSearchText(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function clearSearchResults() {
  searchProductsGrid.replaceChildren();
  searchResultsSection.hidden = true;
}

function createSearchProductCard(product) {
  const article = document.createElement("article");
  const link = document.createElement("a");
  const image = document.createElement("img");
  const hoverImage = document.createElement("img");
  const rating = document.createElement("p");
  const stars = document.createElement("span");
  const reviews = document.createElement("span");
  const title = document.createElement("h3");
  const prices = document.createElement("div");
  const price = document.createElement("span");
  const button = document.createElement("button");

  article.className = "product-card";
  link.className = "product-card__image-link";
  link.href = product.url;

  image.className = "product-card__image";
  image.src = product.image;
  image.alt = product.name;

  hoverImage.className = "product-card__image product-card__image--hover";
  hoverImage.src = product.hoverImage;
  hoverImage.alt = "";

  rating.className = "product-card__rating";
  stars.className = "product-card__stars";
  stars.textContent = "★★★★★";
  reviews.className = "product-card__reviews";
  reviews.textContent = "4.5/5.0 (135 ocena)";

  title.className = "product-card__title";
  title.textContent = product.name;

  prices.className = "product-card__prices";
  price.className = "product-card__price";
  price.textContent = product.price;

  button.className = "product-card__button";
  button.type = "button";
  button.dataset.addToCart = "";
  button.textContent = "Dodaj u korpu";

  link.append(image, hoverImage);

  if (product.badge) {
    const badge = document.createElement("span");

    badge.className = "product-card__badge";
    badge.textContent = product.badge;
    link.append(badge);
  }

  rating.append(stars, reviews);
  prices.append(price);

  if (product.oldPrice) {
    const oldPrice = document.createElement("del");

    oldPrice.className = "product-card__old-price";
    oldPrice.textContent = product.oldPrice;
    prices.append(oldPrice);
  }

  article.append(link, rating, title, prices, button);

  return article;
}

function renderSearchResults(matchingProducts) {
  searchProductsGrid.replaceChildren();
  searchResultsSection.hidden = false;

  if (matchingProducts.length === 0) {
    const emptyMessage = document.createElement("p");

    emptyMessage.className = "search-products__empty";
    emptyMessage.textContent = "Nema pronađenih proizvoda.";
    searchProductsGrid.append(emptyMessage);

    return;
  }

  matchingProducts.forEach((product) => {
    searchProductsGrid.append(createSearchProductCard(product));
  });
}

function handleSearchInput() {
  const query = normalizeSearchText(searchInput.value.trim());

  if (query === "") {
    renderSearchResults(products);
    return;
  }

  const matchingProducts = products
    .filter((product) => {
      return normalizeSearchText(product.name).includes(query);
    })
    .slice(0, 6);

  renderSearchResults(matchingProducts);
}

function handleSearchFocus() {
  handleSearchInput();
}

function handleSearchSubmit(event) {
  event.preventDefault();
}

function renderCartCount() {
  cartCountElement.textContent = String(cartCount);
}

function updateCarouselDots() {
  carouselPageButtons.forEach((button) => {
    const page = Number(button.dataset.carouselPage);
    const isActive = page === currentCarouselPage;

    button.classList.toggle("products-section__dot--active", isActive);
    button.setAttribute("aria-current", String(isActive));
  });
}

function animateProductsCarousel(direction) {
  const animationClass =
    direction === "next"
      ? "products-section__grid--moving-next"
      : "products-section__grid--moving-previous";

  productsCarouselTrack.classList.remove(
    "products-section__grid--moving-next",
    "products-section__grid--moving-previous"
  );

  requestAnimationFrame(() => {
    productsCarouselTrack.classList.add(animationClass);
  });
}

function moveProductsCarousel(direction) {
  const productCards = productsCarouselTrack.children;

  if (direction === "next") {
    productsCarouselTrack.append(productCards[0]);
    currentCarouselPage = (currentCarouselPage + 1) % productCards.length;
  } else {
    productsCarouselTrack.prepend(productCards[productCards.length - 1]);
    currentCarouselPage =
      (currentCarouselPage - 1 + productCards.length) % productCards.length;
  }

  updateCarouselDots();
  animateProductsCarousel(direction);
}

function showProductsCarouselPage(event) {
  const targetPage = Number(event.currentTarget.dataset.carouselPage);

  while (currentCarouselPage !== targetPage) {
    moveProductsCarousel("next");
  }
}

function renderPageFiveCarousel() {
  pageFiveCarouselPages.forEach((page, index) => {
    page.classList.toggle(
      "page-five-carousel__page--active",
      index === currentPageFiveCarouselPage
    );
  });

  pageFiveCarouselDots.forEach((dot, index) => {
    const isActive = index === currentPageFiveCarouselPage;
    dot.classList.toggle("page-five-carousel__dot--active", isActive);
    dot.setAttribute("aria-current", String(isActive));
  });
}

function movePageFiveCarousel(direction) {
  const totalPages = pageFiveCarouselPages.length;

  currentPageFiveCarouselPage =
    direction === "next"
      ? (currentPageFiveCarouselPage + 1) % totalPages
      : (currentPageFiveCarouselPage - 1 + totalPages) % totalPages;

  renderPageFiveCarousel();
}

function getReviewsScrollDistance() {
  const firstReviewCard = reviewsCarouselTrack.firstElementChild;
  const trackGap = Number.parseFloat(
    window.getComputedStyle(reviewsCarouselTrack).gap
  );

  return firstReviewCard.getBoundingClientRect().width + trackGap;
}

function updateReviewsDots() {
  reviewsCarouselDots.forEach((dot) => {
    const dotPage = Number(dot.dataset.reviewsPage);
    const isActive = dotPage === currentReviewsPage;

    dot.classList.toggle(
      "reviews-carousel__dot--active",
      isActive
    );

    dot.setAttribute("aria-current", String(isActive));
  });
}

function showReviewsPage(page) {
  const TotalReviewPages = reviewsCarouselDots.length;

  currentReviewsPage = 
    (page + TotalReviewPages) % TotalReviewPages;
  ;

  reviewsCarouselViewport.scrollTo({
    left: currentReviewsPage * getReviewsScrollDistance(),
    behavior: "smooth",
  });

  updateReviewsDots();
}

function moveReviewsCarousel(direction) {
  const pageChange = direction === "next" ? 1 : -1;

  showReviewsPage(currentReviewsPage + pageChange);
}

function handleReviewsDotClick(event) {
  const selectedPage = Number(
    event.currentTarget.dataset.reviewsPage
  );

  showReviewsPage(selectedPage);
}

function playReviewVideo(event) {
  const videoCard = event.currentTarget.closest(
    ".reviews-carousel__card--video"
  );
  const reviewVideo = videoCard.querySelector("video");

  if (reviewVideo.paused) {
    reviewVideo.play();
    videoCard.classList.add("is-playing");
  } else {
    reviewVideo.pause();
    videoCard.classList.remove("is-playing");
  }
}

function handleAddToCart(event) {
  const addToCartButton = event.target.closest("[data-add-to-cart]");

  if (!addToCartButton) {
    return;
  }

  const requestedQuantity = Number(addToCartButton.dataset.quantity ?? 1);
  const quantity = requestedQuantity > 0 ? requestedQuantity : 1;

  cartCount += quantity;
  renderCartCount();
}


/* =========================
   4. Event listeners
   ========================= */

languageButton.addEventListener("click", toggleLanguageMenu);
mobileMenuButton.addEventListener("click", toggleMobileMenu);
mobileNavigationMedia.addEventListener("change", placeLanguageSelector);

navigationDropdownButtons.forEach((button) => {
  button.addEventListener("click", toggleNavigationDropdown);
});

shopMenuBackdrop.addEventListener("click", () => closeNavigationDropdowns());

searchButton.addEventListener("click", toggleSearchPanel);
allProductsSearchButton.addEventListener("click", openSearchPanel);
searchCloseButton.addEventListener("click", handleSearchClose);
searchInput.addEventListener("input", handleSearchInput);
searchInput.addEventListener("focus", handleSearchFocus);
searchForm.addEventListener("submit", handleSearchSubmit);

carouselArrowButtons.forEach((button) => {
  button.addEventListener("click", () => {
    moveProductsCarousel(button.dataset.carouselDirection);
  });
});

carouselPageButtons.forEach((button) => {
  button.addEventListener("click", showProductsCarouselPage);
});

pageFiveCarouselArrows.forEach((button) => {
  button.addEventListener("click", () => {
    movePageFiveCarousel(button.dataset.pageFiveDirection);
  });
});

pageFiveCarouselDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    currentPageFiveCarouselPage = Number(dot.dataset.pageFivePage);
    renderPageFiveCarousel();
  });
});

reviewsCarouselArrowButtons.forEach((button) => {
  button.addEventListener("click", () => {
    moveReviewsCarousel(button.dataset.reviewsDirection);
  });
});

reviewsCarouselDots.forEach((dot) => {
  dot.addEventListener("click", handleReviewsDotClick);
});

reviewVideoPlayButtons.forEach((button) => {
  button.addEventListener("click", playReviewVideo);
});

reviewVideos.forEach((video) => {
  video.addEventListener("click", playReviewVideo);
});

document.addEventListener("click", handleLanguageClick);
document.addEventListener("click", handleNavigationClick);
document.addEventListener("click", handleMobileMenuClick);
document.addEventListener("click", handleAddToCart);
document.addEventListener("keydown", handleLanguageKeydown);


/* =========================
   5. Initialization
   ========================= */

createAnnouncementLoop();
createProductAnnouncementLoop();
placeLanguageSelector();
renderCartCount();
renderPageFiveCarousel();
