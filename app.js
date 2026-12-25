(function () {
  const { WOODS, PIECES, UI } = window.VIVAR_DATA;

  const page = document.body.dataset.page || "home";

  const state = {
    lang: localStorage.getItem("vivar_lang") === "sq" ? "sq" : "en",
    filter: "all",
    activePieceId: null,
    activeWoodId: null,
    lastFocused: null
  };

  const t = (key) => UI[state.lang][key] || UI.en[key] || key;
  const formatEur = (n) => `€${n.toLocaleString("en-US")}`;
  const getWood = (id) => WOODS.find((w) => w.id === id) || WOODS[0];

  function renderFeaturedPreview() {
    const grid = document.getElementById("featured-grid");
    if (!grid) return;

    const preview = PIECES.slice(0, 3);
    grid.innerHTML = preview
      .map((item) => {
        const wood = getWood(item.defaultWood);
        return `
          <a href="collection.html#${item.id}" class="featured-card">
            <div class="piece-media">
              <img src="${item.image}" alt="${item.title[state.lang]}" loading="lazy" />
            </div>
            <div class="piece-top">
              <h3 class="piece-title">${item.title[state.lang]}</h3>
              <span class="piece-price">${formatEur(item.price)}</span>
            </div>
            <p class="piece-desc">${item.short[state.lang]}</p>
            <div class="piece-foot">
              <span>${wood.name[state.lang]}</span>
              <span class="piece-action">${t("card.details")}</span>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function renderCollection() {
    const grid = document.getElementById("collection-grid");
    if (!grid) return;

    const items =
      state.filter === "all"
        ? PIECES
        : PIECES.filter((p) => p.category === state.filter);

    const countEl = document.getElementById("collection-count");
    if (countEl) {
      countEl.textContent = `${items.length} ${items.length === 1 ? t("count.singular") : t("count.plural")}`;
    }

    grid.innerHTML = items
      .map((item) => {
        const wood = getWood(item.defaultWood);
        const isFeatured = item.featured && state.filter === "all";
        return `
          <button type="button" class="piece-card ${isFeatured ? "is-featured" : ""}" data-id="${item.id}">
            <div class="piece-media">
              <img src="${item.image}" alt="${item.title[state.lang]}" loading="lazy" />
            </div>
            <div class="piece-body">
              <div class="piece-top">
                <h3 class="piece-title">${item.title[state.lang]}</h3>
                <span class="piece-price">${formatEur(item.price)}</span>
              </div>
              <p class="piece-desc">${isFeatured ? item.desc[state.lang] : item.short[state.lang]}</p>
              <div class="piece-foot">
                <span>${wood.name[state.lang]} · ${item.size}</span>
                <span class="piece-action">${t("card.details")}</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll(".piece-card").forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.id, card));
    });
  }

  function renderMaterials() {
    const grid = document.getElementById("materials-grid");
    if (!grid) return;

    grid.innerHTML = WOODS.map(
      (wood) => `
      <article class="material-card">
        <div class="material-head">
          <span class="material-swatch" style="background:${wood.swatch}" aria-hidden="true"></span>
          <h3>${wood.name[state.lang]}</h3>
        </div>
        <p class="material-origin">${wood.origin[state.lang]}</p>
        <p>${wood.desc[state.lang]}</p>
        <p class="material-use"><strong>${t("materials.useLabel")}</strong> ${wood.use[state.lang]}</p>
      </article>
    `
    ).join("");
  }

  function fillModal(pieceId, woodId) {
    const item = PIECES.find((p) => p.id === pieceId);
    if (!item) return;

    const baseWood = getWood(item.defaultWood);
    const chosenWood = getWood(woodId);
    const adjusted = Math.max(item.price - baseWood.delta + chosenWood.delta, 390);

    document.getElementById("modal-img").src = item.image;
    document.getElementById("modal-img").alt = item.title[state.lang];
    document.getElementById("modal-cat").textContent = t(`filter.${item.category}`);
    document.getElementById("modal-title").textContent = item.title[state.lang];
    document.getElementById("modal-price").textContent = formatEur(adjusted);
    document.getElementById("modal-desc").textContent = item.desc[state.lang];

    const finishesEl = document.getElementById("modal-finishes");
    finishesEl.innerHTML = WOODS.map(
      (w) => `
      <button
        type="button"
        role="radio"
        aria-checked="${w.id === chosenWood.id}"
        class="finish-btn ${w.id === chosenWood.id ? "is-active" : ""}"
        data-wood="${w.id}"
      >
        <span class="finish-dot" style="background:${w.swatch}" aria-hidden="true"></span>
        <span>${w.name[state.lang]}</span>
      </button>
    `
    ).join("");

    finishesEl.querySelectorAll(".finish-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeWoodId = btn.dataset.wood;
        fillModal(pieceId, state.activeWoodId);
      });
    });

    document.getElementById("modal-specs").innerHTML = `
      <div><dt>${t("modal.size")}</dt><dd>${item.size}</dd></div>
      <div><dt>${t("modal.lead")}</dt><dd>${item.lead[state.lang]}</dd></div>
      <div><dt>${t("modal.joinery")}</dt><dd>${item.joinery[state.lang]}</dd></div>
      <div><dt>${t("modal.finish")}</dt><dd>${t("modal.finishVal")}</dd></div>
    `;

    const subject = encodeURIComponent(`${item.title[state.lang]} — ${chosenWood.name[state.lang]}`);
    document.getElementById("modal-email").href = `mailto:studio@vivartirana.al?subject=${subject}`;
  }

  function openModal(pieceId, trigger) {
    const modal = document.getElementById("piece-modal");
    const item = PIECES.find((p) => p.id === pieceId);
    if (!modal || !item) return;

    state.activePieceId = item.id;
    state.activeWoodId = item.defaultWood;
    state.lastFocused = trigger || null;

    fillModal(item.id, state.activeWoodId);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    const modal = document.getElementById("piece-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.activePieceId = null;
    document.body.classList.remove("modal-open");
    if (state.lastFocused) state.lastFocused.focus();
  }

  function applyLang() {
    document.documentElement.lang = state.lang;
    if (page === "collection") {
      document.title =
        state.lang === "sq"
          ? "Koleksioni — Vivar · Tiranë"
          : "Collection — Vivar · Tirana";
    } else {
      document.title =
        state.lang === "sq"
          ? "Vivar — Mobilje Druri me Dorë · Tiranë"
          : "Vivar — Handcrafted Wood Furniture · Tirana";
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val.includes("<br")) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderFeaturedPreview();
    renderCollection();
    renderMaterials();

    if (state.activePieceId) {
      fillModal(state.activePieceId, state.activeWoodId);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Filter tabs (collection page)
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.filter = tab.dataset.filter;
        document.querySelectorAll(".filter-tab").forEach((el) => {
          const active = el === tab;
          el.classList.toggle("is-active", active);
          el.setAttribute("aria-selected", String(active));
        });
        renderCollection();
      });
    });

    // Language switchers
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lang === state.lang) return;
        state.lang = btn.dataset.lang;
        localStorage.setItem("vivar_lang", state.lang);
        applyLang();
      });
    });

    // Mobile nav
    const menuBtn = document.getElementById("menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const open = menuBtn.getAttribute("aria-expanded") !== "true";
        menuBtn.setAttribute("aria-expanded", String(open));
        mobileNav.hidden = !open;
      });
      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menuBtn.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        });
      });
    }

    // Modal (collection page)
    const modal = document.getElementById("piece-modal");
    if (modal) {
      document.getElementById("modal-close").addEventListener("click", closeModal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
      });
    }

    applyLang();

    // Open a piece modal directly when arriving from home preview (e.g. collection.html#dajti-table)
    if (page === "collection" && window.location.hash) {
      const targetId = window.location.hash.slice(1);
      if (PIECES.some((p) => p.id === targetId)) {
        openModal(targetId);
      }
    }
  });
})();
