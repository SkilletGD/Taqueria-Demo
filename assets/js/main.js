/* ============================================================
   TAQUERÍA EL TIZÓN · LÓGICA DE LA PLANTILLA
   Renderiza el contenido desde config.js y maneja navegación,
   pestañas del menú, animaciones y enlaces de WhatsApp.
   No necesitas editar este archivo para personalizar un cliente.
   ============================================================ */

document.documentElement.classList.add("js");

(function () {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const esc = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const icon = (name, className = "icon") =>
    `<svg class="${className}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

  const waUrl = (message) =>
    `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(message || SITE.contact.defaultMessage)}`;

  const setText = (selector, value) => {
    const node = $(selector);
    if (node) node.textContent = value;
  };

  /* ----------------------------------------------------------
     Marca y héroe
     ---------------------------------------------------------- */
  function renderBrandAndHero() {
    $$(".brand-name").forEach((node) => (node.textContent = SITE.brand.name));
    $$(".brand-sub").forEach((node) => (node.textContent = SITE.brand.tagline));

    setText("#heroEyebrow", SITE.hero.eyebrow);
    $("#heroTitle").innerHTML = SITE.hero.titleHtml;
    setText("#heroSubtitle", SITE.hero.subtitle);

    const primary = $("#heroPrimary");
    primary.href = SITE.hero.primaryCta.href;
    $("span", primary).textContent = SITE.hero.primaryCta.label;

    const secondary = $("#heroSecondary");
    secondary.href = SITE.hero.secondaryCta.href;
    $("span", secondary).textContent = SITE.hero.secondaryCta.label;

    const heroImage = $("#heroImage");
    heroImage.src = SITE.hero.image.src;
    heroImage.alt = SITE.hero.image.alt;

    setText("#heroRating", SITE.hero.rating);
    setText("#heroReviewCount", SITE.hero.reviewCount);
    setText("#heroQuote", SITE.hero.quote);
    setText("#heroQuoteAuthor", SITE.hero.quoteAuthor);
    setText("#badgeCenter", SITE.hero.badge.center);
    setText("#badgeText", SITE.hero.badge.radiusLabel);
  }

  function renderMarquee() {
    const track = $("#marqueeTrack");
    const groupMarkup = SITE.marquee
      .map(
        (item) =>
          `<span class="marquee-item">${esc(item)} ${icon("flame", "marquee-flame")}</span>`
      )
      .join("");
    track.innerHTML = `<div class="marquee-group">${groupMarkup}</div><div class="marquee-group" aria-hidden="true">${groupMarkup}</div>`;
  }

  /* ----------------------------------------------------------
     Menú
     ---------------------------------------------------------- */
  function tagMarkup(tag) {
    return `<span class="tag tag--${esc(tag.type)}">${esc(tag.label)}</span>`;
  }

  function itemMarkup(item) {
    return `
      <article class="menu-item">
        <div class="menu-item-main">
          <div class="menu-item-title">
            <h3>${esc(item.name)}</h3>
            ${item.tags.length ? `<div class="tags">${item.tags.map(tagMarkup).join("")}</div>` : ""}
          </div>
          <p>${esc(item.description)}</p>
        </div>
        <span class="menu-price">$${esc(item.price)}</span>
      </article>`;
  }

  function renderMenu() {
    setText("#menuEyebrow", SITE.menu.eyebrow);
    $("#menuTitle").innerHTML = SITE.menu.titleHtml;
    setText("#menuIntro", SITE.menu.intro);
    setText("#menuNote", SITE.menu.note);
    setText("#menuOrderLabel", SITE.menu.orderLabel);
    $("#menuSideImg").src = SITE.menu.sideImage.src;
    $("#menuSideImg").alt = SITE.menu.sideImage.alt;

    const tabs = $("#menuTabs");
    const panels = $("#menuPanels");

    tabs.innerHTML = SITE.menu.categories
      .map(
        (category, index) => `
        <button class="menu-tab${index === 0 ? " is-active" : ""}" id="tab-${esc(category.id)}"
          type="button" role="tab" aria-selected="${index === 0}" aria-controls="panel-${esc(category.id)}"
          tabindex="${index === 0 ? "0" : "-1"}">
          <span>${esc(category.name)}</span>
          <span class="tab-count">${String(category.items.length).padStart(2, "0")}</span>
        </button>`
      )
      .join("");

    panels.innerHTML = SITE.menu.categories
      .map(
        (category, index) => `
        <div class="menu-panel${index === 0 ? " is-active" : ""}" id="panel-${esc(category.id)}"
          role="tabpanel" aria-labelledby="tab-${esc(category.id)}" ${index === 0 ? "" : "hidden"}>
          <p class="menu-category-desc">${esc(category.description)}</p>
          <div class="menu-items">
            ${category.items.map(itemMarkup).join("")}
          </div>
        </div>`
      )
      .join("");

    const tabButtons = $$(".menu-tab", tabs);

    function activate(button) {
      tabButtons.forEach((tab) => {
        const selected = tab === button;
        tab.classList.toggle("is-active", selected);
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
        document.getElementById(tab.getAttribute("aria-controls")).classList.toggle("is-active", selected);
      });
    }

    tabButtons.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        const last = tabButtons.length - 1;
        let next = null;
        if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
        if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = last;
        if (next === null) return;
        event.preventDefault();
        tabButtons[next].focus();
        activate(tabButtons[next]);
      });
    });
  }

  /* ----------------------------------------------------------
     Pilares, reseñas y evento
     ---------------------------------------------------------- */
  function renderPillars() {
    setText("#pillarsEyebrow", SITE.pillars.eyebrow);
    $("#pillarsTitle").innerHTML = SITE.pillars.titleHtml;
    setText("#pillarsIntro", SITE.pillars.intro);

    const mainImage = $("#pillarsMainImg");
    mainImage.src = SITE.pillars.images.main.src;
    mainImage.alt = SITE.pillars.images.main.alt;

    const insetImage = $("#pillarsInsetImg");
    insetImage.src = SITE.pillars.images.inset.src;
    insetImage.alt = SITE.pillars.images.inset.alt;

    $("#pillarsGrid").innerHTML = SITE.pillars.items
      .map(
        (item, index) => `
        <article class="pillar-card reveal">
          <span class="pillar-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <span class="pillar-icon">${icon(item.icon)}</span>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.text)}</p>
        </article>`
      )
      .join("");

    setText("#eventEyebrow", SITE.pillars.event.eyebrow);
    setText("#eventTitle", SITE.pillars.event.title);
    setText("#eventText", SITE.pillars.event.text);
    setText("#eventCtaLabel", SITE.pillars.event.ctaLabel);
    $("#eventCta").setAttribute("data-whatsapp-message", SITE.pillars.event.message);

    const eventImage = $("#eventImage");
    eventImage.src = SITE.pillars.event.image.src;
    eventImage.alt = SITE.pillars.event.image.alt;
  }

  function renderReviews() {
    setText("#reviewsEyebrow", SITE.reviews.eyebrow);
    $("#reviewsTitle").innerHTML = SITE.reviews.titleHtml;
    setText("#reviewsIntro", SITE.reviews.intro);
    setText("#reviewsScore", SITE.hero.rating);
    setText("#reviewsSummary", SITE.reviews.summary);

    $("#reviewsGrid").innerHTML = SITE.reviews.items
      .map(
        (review) => `
        <article class="review-card reveal">
          <span class="review-quote" aria-hidden="true">“</span>
          <div class="stars" aria-label="${review.rating} de 5 estrellas">
            ${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}
          </div>
          <blockquote>${esc(review.quote)}</blockquote>
          <footer class="review-author">
            <span class="review-avatar" aria-hidden="true">${esc(review.name.charAt(0))}</span>
            <div>
              <cite>${esc(review.name)}</cite>
              <span>${esc(review.meta)}</span>
            </div>
            <span class="google-badge" aria-label="Reseña de Google">G</span>
          </footer>
        </article>`
      )
      .join("");
  }

  /* ----------------------------------------------------------
     Ubicación, horarios y contacto
     ---------------------------------------------------------- */
  function renderLocation() {
    const info = SITE.locationSection;

    setText("#locationEyebrow", info.eyebrow);
    $("#locationTitle").innerHTML = info.titleHtml;
    setText("#locationIntro", info.intro);

    const mapsUrl = SITE.location.mapsUrl;
    const waLink = waUrl(info.whatsappMessage);

    setText("#addressLabel", info.addressLabel);
    setText("#addressLine1", SITE.location.address);
    setText("#addressLine2", `${SITE.location.neighborhood} · ${SITE.location.city}`);
    setText("#addressReference", SITE.location.reference);
    $("#addressMapLink").href = mapsUrl;

    setText("#hoursLabel", info.hoursLabel);
    setText("#paymentsLabel", info.paymentsLabel);
    setText("#parkingNote", SITE.location.parking);
    setText("#locationWhatsappLabel", info.whatsappCta);
    $("#locationWhatsappLabel").closest("a").href = waLink;

    setText("#phoneDisplay", SITE.contact.phoneDisplay);
    const phoneLink = $("#phoneLink");
    phoneLink.href = `tel:${SITE.contact.phone}`;
    $("span", phoneLink).textContent = SITE.contact.phoneDisplay;

    setText("#mapCardSub", `${SITE.location.neighborhood}`);
    setText("#mapNote", info.mapNote);
    setText("#mapCtaLabel", info.mapCta);
    $("#mapCta").href = mapsUrl;
    $("#mapFrame").src = SITE.location.mapEmbed;

    const todayIndex = (new Date().getDay() + 6) % 7;
    $("#hoursTable").innerHTML = SITE.hours
      .map(
        (row, index) => `
        <div class="hours-row${index === todayIndex ? " is-today" : ""}"${index === todayIndex ? ' aria-current="true"' : ""}>
          <span class="hours-day">${esc(row.day)}${index === todayIndex ? '<em>Hoy</em>' : ""}</span>
          <span class="hours-time">${esc(row.open)} – ${esc(row.close)}</span>
        </div>`
      )
      .join("");

    const paymentIcons = { cash: "cash", card: "card", transfer: "transfer" };
    $("#paymentList").innerHTML = SITE.payments
      .map(
        (method) => `
        <li>
          <span class="payment-icon">${icon(paymentIcons[method.icon] || "check")}</span>
          ${esc(method.label)}
        </li>`
      )
      .join("");
  }

  /* ----------------------------------------------------------
     Pie de página y WhatsApp
     ---------------------------------------------------------- */
  function renderFooter() {
    setText("#footerNote", SITE.brand.description);
    setText("#footerCopyright", SITE.footer.copyright);
    setText("#footerMade", SITE.footer.madeWith);

    $("#socialLinks").innerHTML = SITE.socials
      .map(
        (social) => `
        <a href="${esc(social.url)}" target="_blank" rel="noopener" aria-label="${esc(social.name)}">
          ${icon(social.icon)}
        </a>`
      )
      .join("");

    $("#footerHours").innerHTML = SITE.hoursSummary
      .map((line) => `<p>${esc(line)}</p>`)
      .join("");

    const footerAddress = $("#footerAddress");
    footerAddress.innerHTML = `
      <span>${esc(SITE.location.address)}</span>
      <span>${esc(SITE.location.neighborhood)}</span>
      <span>${esc(SITE.location.city)}</span>`;

    const footerPhone = $("#footerPhone");
    footerPhone.href = `tel:${SITE.contact.phone}`;
    $("span", footerPhone).textContent = SITE.contact.phoneDisplay;

    const footerEmail = $("#footerEmail");
    footerEmail.href = `mailto:${SITE.contact.email}`;
    $("span:last-child", footerEmail).textContent = SITE.contact.email;

    $$("[data-whatsapp]").forEach((link) => {
      const key = link.getAttribute("data-whatsapp");
      const messages = {
        general: SITE.contact.defaultMessage,
        order: SITE.menu.orderMessage,
        event: SITE.pillars.event.message,
        location: SITE.locationSection.whatsappMessage,
      };
      link.href = waUrl(messages[key] || SITE.contact.defaultMessage);
      link.target = "_blank";
      link.rel = "noopener";
    });

    $("#eventCta").href = waUrl(SITE.pillars.event.message);
  }

  /* ----------------------------------------------------------
     Navegación y detalles de interfaz
     ---------------------------------------------------------- */
  function setupHeader() {
    const header = $("#siteHeader");
    const toggle = $("#navToggle");
    const mobileNav = $("#mobileNav");

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const setMenuOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
      header.classList.toggle("is-menu-open", open);
      document.body.classList.toggle("menu-open", open);
      if (open) {
        mobileNav.hidden = false;
        requestAnimationFrame(() => mobileNav.classList.add("is-open"));
      } else {
        mobileNav.classList.remove("is-open");
        window.setTimeout(() => {
          if (toggle.getAttribute("aria-expanded") === "false") mobileNav.hidden = true;
        }, 220);
      }
    };

    toggle.addEventListener("click", () => {
      setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    $$("a", mobileNav).forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    const sections = ["inicio", "menu", "nosotros", "ubicacion"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = $$(".desktop-nav a");

    const markActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
      });
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) markActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.6] }
    );

    sections.forEach((section) => sectionObserver.observe(section));

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth > 900 && toggle.getAttribute("aria-expanded") === "true") {
          setMenuOpen(false);
        }
      },
      { passive: true }
    );
  }

  function setupReveal() {
    const elements = $$(".reveal");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    elements.forEach((element) => observer.observe(element));
  }

  /* ----------------------------------------------------------
     Arranque
     ---------------------------------------------------------- */
  renderBrandAndHero();
  renderMarquee();
  renderMenu();
  renderPillars();
  renderReviews();
  renderLocation();
  renderFooter();
  setupHeader();
  setupReveal();
})();
