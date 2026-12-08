(() => {
  "use strict";
  const profile = window.PROFILE || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const isPlaceholder = (value) => !value || /^\[.*\]$/.test(String(value).trim());
  const setText = (selector, value, fallback) => {
    const node = $(selector);
    if (node) node.textContent = isPlaceholder(value) ? fallback : value;
  };
  const photoMarkup = (src, alt, label, index, className = "") => {
    const safeSrc = escapeHTML(src);
    const safeAlt = escapeHTML(alt || label);
    const content = !isPlaceholder(src)
      ? `<img src="${safeSrc}" alt="${safeAlt}" loading="lazy">`
      : `<span class="photo-placeholder"><span class="placeholder-icon" aria-hidden="true">＋</span>${escapeHTML(label)}</span>`;
    return `<div class="photo-slot ${className}" role="${!isPlaceholder(src) ? "img" : "img"}" aria-label="${safeAlt}"><span class="photo-index">${escapeHTML(index)} / ${escapeHTML(label)}</span>${content}</div>`;
  };

  setText("[data-name]", profile.name, "[ imię lub pseudonim ]");
  setText("[data-age]", profile.age, "[ wiek ]");
  setText("[data-location]", profile.location, "[ miasto ]");
  setText("[data-tagline]", profile.tagline, "[ Twoje krótkie hasło ]");
  setText("[data-bio]", profile.bio, "[ Napisz kilka zdań o sobie. ]");
  setText("[data-weekend]", profile.weekend, "[ Opisz swój idealny wolny dzień. ]");
  setText("[data-looking]", profile.lookingFor, "[ Opowiedz, jakiej relacji szukasz. ]");

  const heroPhoto = $("[data-photo='portrait']");
  if (heroPhoto && !isPlaceholder(profile.heroPhoto)) {
    const img = document.createElement("img");
    img.src = profile.heroPhoto;
    img.alt = profile.heroPhotoAlt || `Portret: ${profile.name || "ja"}`;
    img.fetchPriority = "high";
    heroPhoto.prepend(img);
  }

  const details = $("#detail-strip");
  if (details) details.innerHTML = (profile.details || []).map((item) => `<div class="detail-item"><b>${escapeHTML(item.value)}</b><span>${escapeHTML(item.label)}</span></div>`).join("");

  const interests = $("#interest-grid");
  if (interests) interests.innerHTML = (profile.interests || []).map((item, index) => `<article class="interest-card"><div class="interest-image photo-slot" role="img" aria-label="${escapeHTML(item.photoAlt || item.title)}">${!isPlaceholder(item.photo) ? `<img src="${escapeHTML(item.photo)}" alt="${escapeHTML(item.photoAlt || item.title)}" loading="lazy">` : `<span class="photo-index">0${index + 1} / ZAINTERESOWANIA</span><span class="photo-placeholder"><span class="placeholder-icon" aria-hidden="true">＋</span>${escapeHTML(item.photoAlt || "Dodaj własne zdjęcie")}</span>`}</div><span class="card-number">0${index + 1}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p></article>`).join("");

  const everyday = $("#weekend-notes");
  if (everyday) everyday.innerHTML = (profile.everyday || []).map((text, index) => `<div class="weekend-note"><span>0${index + 1} / MAŁA RZECZ</span><p>${escapeHTML(text)}</p></div>`).join("");

  const values = $("#values-list");
  if (values) values.innerHTML = (profile.values || []).map((item, index) => `<article class="value-item"><span class="value-symbol" aria-hidden="true">✳ 0${index + 1}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p></article>`).join("");

  const gallery = $("#gallery-grid");
  if (gallery) gallery.innerHTML = (profile.gallery || []).map((item, index) => {
    const label = item.label || `ZDJĘCIE ${index + 1}`;
    const image = !isPlaceholder(item.photo)
      ? `<img src="${escapeHTML(item.photo)}" alt="${escapeHTML(item.photoAlt || label)}" loading="lazy">`
      : `<span class="photo-placeholder"><span class="placeholder-icon" aria-hidden="true">＋</span>${escapeHTML(item.photoAlt || "Dodaj własne zdjęcie")}</span>`;
    return `<div class="gallery-slot photo-slot" role="img" aria-label="${escapeHTML(item.photoAlt || label)}"><span class="photo-index">0${index + 1} / ${escapeHTML(label)}</span>${image}</div>`;
  }).join("");

  const questions = profile.questions || [];
  let lastQuestion = -1;
  const questionText = $("#question-text");
  const questionNumber = $("#question-number");
  const questionButton = $("#random-question");
  if (questionButton && questions.length) questionButton.addEventListener("click", () => {
    let next = Math.floor(Math.random() * questions.length);
    if (questions.length > 1) while (next === lastQuestion) next = Math.floor(Math.random() * questions.length);
    lastQuestion = next;
    questionText.textContent = questions[next];
    questionNumber.textContent = String(next + 1).padStart(2, "0");
  });

  const contactLink = $("[data-contact-link]");
  if (contactLink && !isPlaceholder(profile.contactEmail)) contactLink.href = `mailto:${profile.contactEmail}`;
  const socials = $("#social-links");
  if (socials) socials.innerHTML = (profile.socials || []).filter((item) => !isPlaceholder(item.url)).map((item) => `<a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.label)} ↗</a>`).join("");
})();
