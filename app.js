(function () {
  const { WOODS, PROJECTS, CONTACT, UI } = window.VIVAR_DATA;
  const CATEGORIES = ["kitchen", "bedroom", "living", "commercial", "business"];
  // Emrat e kategorive në adresë, p.sh. collection.html#kuzhina
  const SLUGS = {
    kitchen: "kuzhina",
    bedroom: "dhoma-gjumi",
    living: "dhoma-ndenjeje",
    commercial: "ambiente-komerciale",
    business: "biznese"
  };

  const page = document.body.dataset.page || "home";
  const $ = (id) => document.getElementById(id);

  // Shqipja është gjuha kryesore; anglishtja vetëm kur e zgjedh vizitori
  function savedLang() {
    try {
      return localStorage.getItem("vivar_lang") === "en" ? "en" : "sq";
    } catch {
      return "sq";
    }
  }

  const state = { lang: savedLang(), filter: "all", slide: 0 };

  const t = (key) => UI[state.lang][key] || UI.sq[key] || key;
  const countText = (n) => `${n} ${t(n === 1 ? "count.singular" : "count.plural")}`;
  const sampleTag = (item) => (item.sample ? `<span class="sample-tag">${t("sample")}</span>` : "");
  const inCategory = (cat) => PROJECTS.filter((p) => cat === "all" || p.category === cat);

  function renderCategories() {
    const grid = $("category-grid");
    if (!grid) return;
    grid.innerHTML = CATEGORIES.map((cat) => {
      const items = inCategory(cat);
      if (!items.length) return "";
      return `
        <a href="collection.html#${SLUGS[cat]}" class="category-card">
          ${sampleTag(items[0])}
          <span class="category-photo"><img src="${items[0].images[0]}" alt="" loading="lazy" /></span>
          <div class="category-label">
            <h3>${t(`filter.${cat}`)}</h3>
            <span>${countText(items.length)}</span>
          </div>
        </a>`;
    }).join("");
  }

  const listBlock = (item, key) => {
    const list = item[key]?.[state.lang] || [];
    return list.length ? `<h3>${t(`view.${key}`)}</h3><p>${list.join(", ")}</p>` : "";
  };

  function renderCollection() {
    const grid = $("collection-grid");
    if (!grid) return;
    const items = inCategory(state.filter);
    $("collection-count").textContent = countText(items.length);
    grid.innerHTML = items
      .map(
        (item) => `
        <article class="work">
          <div class="work-info">
            ${sampleTag(item)}
            <p>${t(`filter.${item.category}`)}</p>
            <h2>${item.title[state.lang]}</h2>
            ${listBlock(item, "furniture")}
            ${listBlock(item, "materials")}
            <button type="button" class="text-link" data-id="${item.id}" data-photo="0">${t("view.photos")} (${item.images.length})</button>
          </div>
          <div class="work-photos">
            ${item.images
              .slice(0, 3)
              .map(
                (src, i) => `
            <button type="button" data-id="${item.id}" data-photo="${i}" aria-label="${t("view.zoom")} ${i + 1}: ${item.title[state.lang]}">
              <img src="${src}" alt="" loading="lazy" />
            </button>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");
    // Fotot e një rreshti kanë të njëjtën lartësi dhe nuk priten
    grid.querySelectorAll(".work-photos img").forEach((img) => {
      const fit = () => img.naturalWidth && img.parentElement.style.setProperty("--ar", img.naturalWidth / img.naturalHeight);
      img.addEventListener("load", fit);
      fit();
    });
  }

  // Kategoritë pa punime fshihen vetë dhe shfaqen kur shtohet punimi i parë
  function hideEmptyFilters() {
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.hidden = !inCategory(tab.dataset.filter).length;
    });
  }

  function setFilter(filter) {
    state.filter = filter;
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    renderCollection();
  }

  function renderMaterials() {
    const grid = $("materials-grid");
    if (!grid) return;
    grid.innerHTML = WOODS.map(
      (wood) => `
      <article class="material-card">
        <span class="material-swatch" style="background:${wood.swatch}" aria-hidden="true"></span>
        <div class="material-body">
          <h3>${wood.name[state.lang]}</h3>
          <p>${wood.desc[state.lang]}</p>
          <p class="material-use"><strong>${t("materials.useLabel")}</strong> ${wood.use[state.lang]}</p>
        </div>
      </article>`
    ).join("");
  }

  /* ---------- Pamja e zmadhuar ---------- */
  // Çdo foto e kategorisë së zgjedhur, me radhë
  const slides = () =>
    inCategory(state.filter).flatMap((item) => item.images.map((src) => ({ item, src })));

  function fillViewer() {
    const all = slides();
    const { item, src } = all[state.slide];
    const location = item.location?.[state.lang] || "";
    $("viewer-img").src = src;
    $("viewer-img").alt = item.title[state.lang];
    $("viewer-cat").textContent = t(`filter.${item.category}`) + (item.sample ? ` · ${t("sample")}` : "");
    $("viewer-title").textContent = item.title[state.lang];
    const desc = item.desc?.[state.lang] || "";
    $("viewer-desc").textContent = desc;
    $("viewer-desc").hidden = !desc;
    $("viewer-location").textContent = location;
    $("viewer-location-row").hidden = !location;
    ["furniture", "materials", "details"].forEach((key) => {
      const list = item[key]?.[state.lang] || [];
      $(`viewer-${key}`).replaceChildren(
        ...list.map((text) => {
          const li = document.createElement("li");
          li.textContent = text;
          return li;
        })
      );
      $(`viewer-${key}-row`).hidden = !list.length;
    });
    $("viewer-count").textContent = `${state.slide + 1} / ${all.length}`;
    $("viewer-prev").hidden = $("viewer-next").hidden = all.length < 2;
  }

  function moveSlide(step) {
    const n = slides().length;
    state.slide = (state.slide + step + n) % n;
    fillViewer();
  }

  function setZoom(on) {
    $("viewer").classList.toggle("is-zoomed", on);
    $("viewer-zoom").setAttribute("aria-label", t(on ? "view.unzoom" : "view.zoom"));
  }

  function openViewer(id, photo = 0) {
    state.slide = slides().findIndex((s) => s.item.id === id) + photo;
    fillViewer();
    setZoom(false);
    $("viewer").showModal();
    $("viewer").scrollTop = 0;
    $("viewer-close").focus();
  }

  function setupViewer() {
    const viewer = $("viewer");
    if (!viewer) return;
    $("collection-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-photo]");
      if (btn) openViewer(btn.dataset.id, Number(btn.dataset.photo));
    });
    $("viewer-close").addEventListener("click", () => viewer.close());
    $("viewer-prev").addEventListener("click", () => moveSlide(-1));
    $("viewer-next").addEventListener("click", () => moveSlide(1));
    $("viewer-zoom").addEventListener("click", () => setZoom(!viewer.classList.contains("is-zoomed")));
    viewer.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") moveSlide(-1);
      if (e.key === "ArrowRight") moveSlide(1);
    });
    // Rrëshqitje me gisht në celular
    let startX = 0;
    $("viewer-zoom").addEventListener("touchstart", (e) => (startX = e.changedTouches[0].clientX), { passive: true });
    $("viewer-zoom").addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50 && slides().length > 1) {
        e.preventDefault();
        moveSlide(dx > 0 ? -1 : 1);
      }
    });
  }

  /* ---------- Gjuha ---------- */
  function applyLang() {
    const sq = state.lang === "sq";
    document.documentElement.lang = state.lang;
    if (page === "collection") {
      document.title = sq ? "Koleksioni — Vivar Mobileri · Tiranë" : "Our work — Vivar Mobileri · Tirana";
    } else {
      document.title = sq ? "Vivar Mobileri — Mobilje me porosi · Tiranë" : "Vivar Mobileri — Custom furniture · Tirana";
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val.includes("<")) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderCategories();
    renderCollection();
    renderMaterials();

    if ($("viewer")) {
      $("viewer-close").setAttribute("aria-label", t("view.close"));
      $("viewer-prev").setAttribute("aria-label", t("view.prev"));
      $("viewer-next").setAttribute("aria-label", t("view.next"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lang === state.lang) return;
        state.lang = btn.dataset.lang;
        try {
          localStorage.setItem("vivar_lang", state.lang);
        } catch {
          /* gjuha vlen vetëm për këtë faqe */
        }
        applyLang();
      });
    });

    const range = $("compare-range");
    if (range) {
      const wipe = () => $("compare").style.setProperty("--p", range.value / 100);
      range.addEventListener("input", wipe);
      wipe();
    }

    if (CONTACT.email) {
      document.querySelectorAll(".email-link").forEach((a) => {
        a.href = `mailto:${CONTACT.email}`;
        a.textContent = CONTACT.email;
      });
      document.querySelectorAll(".email-row").forEach((row) => (row.hidden = false));
    }

    // Menyja: transparente mbi foton, e mbushur pas saj ose kur hapet në celular
    const header = $("site-header");
    const hero = document.querySelector(".hero");
    const menuBtn = $("menu-btn");
    const mobileNav = $("mobile-nav");
    const paintHeader = () => {
      if (!hero) return;
      const over = hero.getBoundingClientRect().bottom > header.offsetHeight + 40 && window.scrollY < 80;
      header.classList.toggle("is-over", over && mobileNav.hidden);
    };
    const setMenu = (open) => {
      menuBtn.setAttribute("aria-expanded", String(open));
      mobileNav.hidden = !open;
      paintHeader();
    };
    menuBtn.addEventListener("click", () => setMenu(mobileNav.hidden));
    mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
    window.addEventListener("scroll", paintHeader, { passive: true });
    paintHeader();

    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        setFilter(tab.dataset.filter);
        history.replaceState(null, "", tab.dataset.filter === "all" ? "#collection" : `#${SLUGS[tab.dataset.filter]}`);
      });
    });

    hideEmptyFilters();
    applyLang();
    setupViewer();

    if (page === "collection") {
      // collection.html#kuzhina hap kategorinë, collection.html#dajti hap punimin
      const openHash = () => {
        const hash = location.hash.slice(1);
        const cat = CATEGORIES.find((c) => SLUGS[c] === hash);
        if (cat && inCategory(cat).length) setFilter(cat);
        else if (PROJECTS.some((p) => p.id === hash) && !$("viewer").open) openViewer(hash);
      };
      window.addEventListener("hashchange", openHash);
      openHash();
    }
  });
})();
