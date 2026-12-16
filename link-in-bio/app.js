(function () {
  const cfg = window.BIO_CONFIG;
  if (!cfg) return;

  document.body.setAttribute("data-theme", cfg.theme || "cream");
  document.title = `${cfg.name} — Link & Katalog`;

  // Avatar
  const avatarEl = document.getElementById("avatar");
  if (cfg.avatarUrl) {
    const img = document.createElement("img");
    img.src = cfg.avatarUrl;
    img.alt = cfg.name;
    avatarEl.appendChild(img);
  } else {
    avatarEl.textContent = cfg.initials || cfg.name.slice(0, 2).toUpperCase();
  }

  // Profile text
  document.getElementById("profile-name").textContent = cfg.name;
  document.getElementById("profile-handle").textContent = cfg.handle;
  document.getElementById("profile-bio").textContent = cfg.bio;
  document.getElementById("footer-text").textContent = cfg.footerText;

  if (!cfg.verified) {
    document.getElementById("verified-badge").style.display = "none";
  }

  // Socials
  const socialRow = document.getElementById("social-row");
  cfg.socials.forEach((s) => {
    const a = document.createElement("a");
    a.className = "social-pill";
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = s.label;
    socialRow.appendChild(a);
  });

  // Links
  const linksList = document.getElementById("links-list");
  cfg.links.forEach((item) => {
    const a = document.createElement("a");
    a.className = `link-card${item.highlight ? " highlight" : ""}`;
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `
      <div>
        <div class="link-title"></div>
        <div class="link-sub"></div>
      </div>
      <span class="link-arrow" aria-hidden="true">→</span>
    `;
    a.querySelector(".link-title").textContent = item.title;
    a.querySelector(".link-sub").textContent = item.subtitle || "";
    linksList.appendChild(a);
  });

  // Products
  const productsList = document.getElementById("products-list");
  cfg.products.forEach((prod) => {
    const card = document.createElement("article");
    card.className = "product-card";
    const waText = encodeURIComponent(
      `Halo ${cfg.name}, saya ingin pesan *${prod.name}* (${prod.price}). Apakah masih tersedia?`
    );
    const waUrl = `https://wa.me/${cfg.whatsappNumber}?text=${waText}`;

    card.innerHTML = `
      <div class="product-top">
        <h3 class="product-name"></h3>
        <span class="product-badge"></span>
      </div>
      <div class="product-price"></div>
      <p class="product-desc"></p>
      <a class="btn-order" target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>
    `;
    card.querySelector(".product-name").textContent = prod.name;
    card.querySelector(".product-badge").textContent = prod.badge || "Ready";
    card.querySelector(".product-price").textContent = prod.price;
    card.querySelector(".product-desc").textContent = prod.desc;
    card.querySelector(".btn-order").href = waUrl;
    productsList.appendChild(card);
  });

  // Theme preview switcher
  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.body.setAttribute("data-theme", btn.getAttribute("data-set-theme"));
    });
  });
})();
