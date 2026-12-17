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
      <figure class="slide${index === 0 ? " is-active is-entering" : ""}" aria-hidden="${index === 0 ? "false" : "true"}">
        <img src="${photo.src.replace(/[<>"']/g, "")}" alt="${photo.alt || `Zdjęcie Julki ${index + 1}`}" draggable="false" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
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
      slide.classList.remove("is-entering", "is-reverse");
      slide.classList.toggle("is-active", index === current);
      slide.setAttribute("aria-hidden", index === current ? "false" : "true");
      if (index === current) {
        void slide.offsetWidth;
        slide.classList.add("is-entering");
        slide.classList.toggle("is-reverse", next < current);
      }
    });
    dots?.querySelectorAll("button").forEach((dot, index) => {
      dot.classList.toggle("is-active", index === current);
      dot.setAttribute("aria-current", index === current ? "true" : "false");
    });
    const padded = String(current + 1).padStart(2, "0");
    const total = String(photos.length).padStart(2, "0");
    const counter = $("#photo-counter");
    const storyNumber = $("#story-number");
    const caption = $("#story-caption");
    if (counter) counter.textContent = `${padded} / ${total}`;
    if (storyNumber) storyNumber.textContent = padded;
    if (caption) {
      caption.classList.remove("is-entering");
      void caption.offsetWidth;
      caption.textContent = photos[current].caption || photos[current].alt || "";
      caption.classList.add("is-entering");
    }
  };

  $(".story-hit-prev")?.addEventListener("click", () => showSlide(current - 1));
  $(".story-hit-next")?.addEventListener("click", () => showSlide(current + 1));
  dots?.querySelectorAll("button").forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));

  const story = $("#story");
  let touchStart = 0;
  let touchY = 0;
  story?.addEventListener("touchstart", (event) => {
    touchStart = event.changedTouches[0].screenX;
    touchY = event.changedTouches[0].screenY;
  }, { passive: true });
  story?.addEventListener("touchend", (event) => {
    const distance = event.changedTouches[0].screenX - touchStart;
    const distanceY = event.changedTouches[0].screenY - touchY;
    if (Math.abs(distance) > 45 && Math.abs(distance) > Math.abs(distanceY)) {
      showSlide(current + (distance < 0 ? 1 : -1));
    }
  }, { passive: true });

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showSlide(current - 1);
    if (event.key === "ArrowRight") showSlide(current + 1);
  });

  showSlide(0);
})();
