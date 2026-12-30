// IMPORTANT: Replace this placeholder with your real WhatsApp number.
// Use country code and digits only, e.g. 91XXXXXXXXXX for India.
const BIZNANBAN_WHATSAPP = "918344392017";

// Sticky header shadow
const header = document.querySelector("#site-header");
if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  }, { passive: true });
}

// Mobile menu toggle
const menuButton = document.querySelector(".menu-btn");
const menu = document.querySelector(".nav-menu");
if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

// Current year
const yearEl = document.querySelector("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Smooth service / package / category selection
function setService(value) {
  const select = document.querySelector("#service-choice");
  if (select) {
    const option = [...select.options].find(o => o.value === value);
    if (option) select.value = option.value;
  }
  const contact = document.querySelector("#contact");
  if (contact) contact.scrollIntoView({ behavior: "smooth" });
}

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(b => b.classList.remove("selected"));
    button.classList.add("selected");
    const category = document.querySelector("#business-category");
    if (category) category.value = button.dataset.category;
    const contact = document.querySelector("#contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll(".service-select").forEach(button => {
  button.addEventListener("click", () => setService(button.dataset.service));
});

document.querySelectorAll(".package-select").forEach(button => {
  button.addEventListener("click", () => setService(button.dataset.package));
});

// Enquiry form -> WhatsApp
const form = document.querySelector("#enquiry-form");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const business = String(data.get("business") || "").trim();
    const category = String(data.get("category") || "Not selected");
    const service = String(data.get("service") || "Please guide me");
    const phone = String(data.get("phone") || "Not provided").trim();
    const message = String(data.get("message") || "No additional details").trim();
    const body = [
      "Hello BizNanban! I would like to enquire about your services.",
      "",
      "Name: " + name,
      "Business: " + business,
      "Category: " + category,
      "Interested in: " + service,
      "Phone: " + phone,
      "Requirements: " + message
    ].join("\n");
    const url = "https://wa.me/" + BIZNANBAN_WHATSAPP + "?text=" + encodeURIComponent(body);
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

// Keep all WhatsApp links in sync
function updateWhatsAppLinks() {
  const url = "https://wa.me/" + BIZNANBAN_WHATSAPP;
  ["direct-whatsapp", "floating-whatsapp", "header-whatsapp", "mobile-bar-whatsapp"].forEach(id => {
    const link = document.getElementById(id);
    if (link) link.href = url;
  });
}
updateWhatsAppLinks();

// Sample designs lightbox preview
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxBackdrop = document.getElementById("lightbox-backdrop");

function openLightbox(poster) {
  const img = poster.querySelector("img");
  const title = poster.querySelector("h3");
  if (!img || !lightbox) return;
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = title ? title.textContent : img.alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".poster").forEach(poster => {
  poster.addEventListener("click", () => openLightbox(poster));
  poster.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(poster);
    }
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && lightbox && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});

// Language switcher (English / Tamil)
let currentLanguage = "en";
const languageButtons = [
  document.querySelector("#language-toggle"),
  document.querySelector("#language-toggle-mobile")
].filter(Boolean);

function applyLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-en][data-ta]").forEach(el => {
    el.textContent = lang === "en" ? el.dataset.en : el.dataset.ta;
  });
  document.querySelectorAll("[data-en-html][data-ta-html]").forEach(el => {
    el.innerHTML = lang === "en" ? el.dataset.enHtml : el.dataset.taHtml;
  });
  document.querySelectorAll("[data-en-placeholder][data-ta-placeholder]").forEach(el => {
    el.placeholder = lang === "en" ? el.dataset.enPlaceholder : el.dataset.taPlaceholder;
  });
  document.querySelectorAll("[data-en-aria][data-ta-aria]").forEach(el => {
    el.setAttribute("aria-label", lang === "en" ? el.dataset.enAria : el.dataset.taAria);
  });
  languageButtons.forEach(btn => {
    btn.textContent = lang === "en" ? "தமிழ்" : "English";
    btn.setAttribute("aria-label", lang === "en" ? "Switch to Tamil" : "Switch to English");
  });
}

languageButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    applyLanguage(currentLanguage === "en" ? "ta" : "en");
  });
});