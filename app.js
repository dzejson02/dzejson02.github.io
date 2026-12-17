(() => {
  "use strict";

  const profile = window.PROFILE || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const isPlaceholder = (value) => !value || /^\[.*\]$/.test(String(value).trim());

  const setText = (selector, value) => {
    const node = $(selector);
    if (node && !isPlaceholder(value)) node.textContent = value;
  };

  setText("[data-name]", profile.name);
  setText("[data-age]", profile.age);
  setText("[data-bio]", profile.bio);

  const location = $("[data-location]");
  if (location) {
    if (!profile.location || /^\[.*\]$/.test(String(profile.location).trim())) {
      location.hidden = true;
    } else {
      location.textContent = profile.location;
    }
  }

  const tags = $("#tags");
  if (tags) {
    tags.innerHTML = (profile.tags || [])
      .filter((tag) => !isPlaceholder(tag))
      .map((tag) => `<span>${String(tag).replace(/[<>"&]/g, "")}</span>`)
      .join("");
  }

  const instagram = $("#instagram-link");
  if (instagram && isPlaceholder(profile.instagramUrl)) {
    instagram.classList.add("is-placeholder");
    instagram.removeAttribute("target");
  } else if (instagram) {
    instagram.href = profile.instagramUrl;
  }

  const slides = $("#slides");
  const dots = $("#carousel-dots");
  const photos = (profile.photos || []).filter((photo) => photo.src && !isPlaceholder(photo.src));
  let current = 0;

  if (slides) {
    slides.innerHTML = photos.map((photo, index) => `
      <figure class="slide${index === 0 ? " is-active" : ""}" aria-hidden="${index === 0 ? "false" : "true"}">
        <img src="${photo.src.replace(/[<>"']/g, "")}" alt="${photo.alt || `Zdjęcie Julki ${index + 1}`}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
      </figure>
    `).join("");
  }

  if (dots) {
    dots.innerHTML = photos.map((_, index) =>
      `<button type="button" class="${index === 0 ? "is-active" : ""}" aria-label="Przejdź do zdjęcia ${index + 1}" aria-current="${index === 0 ? "true" : "false"}"></button>`
    ).join("");
  }

  const showSlide = (next) => {
    if (!photos.length) return;
    current = (next + photos.length) % photos.length;
    slides?.querySelectorAll(".slide").forEach((slide, index) => {
      slide.classList.toggle("is-active", index === current);
      slide.setAttribute("aria-hidden", index === current ? "false" : "true");
    });
    dots?.querySelectorAll("button").forEach((dot, index) => {
      dot.classList.toggle("is-active", index === current);
      dot.setAttribute("aria-current", index === current ? "true" : "false");
    });
  };

  $(".carousel-prev")?.addEventListener("click", () => showSlide(current - 1));
  $(".carousel-next")?.addEventListener("click", () => showSlide(current + 1));
  dots?.querySelectorAll("button").forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));

  const carousel = $(".carousel");
  let touchStart = 0;
  carousel?.addEventListener("touchstart", (event) => {
    touchStart = event.changedTouches[0].screenX;
  }, { passive: true });
  carousel?.addEventListener("touchend", (event) => {
    const distance = event.changedTouches[0].screenX - touchStart;
    if (Math.abs(distance) > 45) showSlide(current + (distance < 0 ? 1 : -1));
  }, { passive: true });
})();
