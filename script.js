// Ustal urządzenie i szerokość układu lokalnie w przeglądarce.
// Informacja nie jest wysyłana na serwer ani zapisywana poza stroną.
const mobileViewport = window.matchMedia("(max-width: 760px)");
const userAgentIsMobile = navigator.userAgentData?.mobile;

function updateDisplayMode() {
  const isMobileDevice = userAgentIsMobile === true || mobileViewport.matches;
  document.documentElement.dataset.device = isMobileDevice ? "mobile" : "pc";
  document.documentElement.dataset.layout = mobileViewport.matches ? "mobile" : "pc";
}

updateDisplayMode();
if (typeof mobileViewport.addEventListener === "function") {
  mobileViewport.addEventListener("change", updateDisplayMode);
} else {
  mobileViewport.addListener(updateDisplayMode);
}
window.addEventListener("orientationchange", updateDisplayMode);

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Otwórz menu" : "Zamknij menu");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Otwórz menu");
      primaryNav.classList.remove("is-open");
    });
  });
}

const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const lightbox = document.querySelector("#lightbox");
const lightboxMedia = document.querySelector("#lightbox-media");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");

function sizeLightboxImage() {
  if (!lightboxImage.naturalWidth || !lightboxImage.naturalHeight) return;
  const aspect = lightboxImage.naturalWidth / lightboxImage.naturalHeight;
  const maxWidth = window.innerWidth * 0.9;
  const maxHeight = window.innerHeight * 0.78;
  const width = Math.min(maxWidth, maxHeight * aspect);
  const height = width / aspect;
  lightboxMedia.style.width = width + "px";
  lightboxMedia.style.height = height + "px";
}

document.querySelectorAll(".project-photo").forEach((button) => {
  button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.image;
    lightboxImage.alt = button.querySelector("img").alt;
    lightboxCaption.textContent = button.dataset.caption;
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
      document.body.classList.add("dialog-open");
      if (lightboxImage.complete) sizeLightboxImage();
      else lightboxImage.addEventListener("load", sizeLightboxImage, { once: true });
    }
  });
});

lightboxImage.addEventListener("load", sizeLightboxImage);
window.addEventListener("resize", sizeLightboxImage);
lightboxClose.addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => document.body.classList.remove("dialog-open"));

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
