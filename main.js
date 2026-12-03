(() => {
    "use strict";

    // ── スクロール時のフェードイン表示 ──
    const revealEls = document.querySelectorAll(".reveal");
    if (revealEls.length > 0) {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reducedMotion && "IntersectionObserver" in window) {
            document.documentElement.classList.add("js-reveal");
            const observer = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.05, rootMargin: "0px 0px -16px 0px" }
            );
            revealEls.forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight * 0.95) {
                    el.classList.add("is-visible");
                } else {
                    observer.observe(el);
                }
            });
        }
    }

    // ── 多言語切り替え（JP / EN） ──
    const EN = {
        "hero.title": "Designing <span>intuitive &amp; gentle</span><br>experiences for everyone.",
        "hero.bio": "I am originally from Myanmar and currently living in Japan while studying Japanese and honing my skills to become a Web Designer. My goal is to use what I have learned to create websites that feel welcoming, easy to use, and kind to every viewer—especially clear, thoughtful designs that help people in need.",
        "hero.ctaWorks": "View Works ↓",
        "hero.ctaGraphic": "Brochure & Graphic →",

        "home.web.sub": "Landing Pages, E-Commerce, Booking & Portfolio Sites",
        "home.web.viewAll": "View all (6) →",
        "home.web.lumiere.title": "Lumière Café — LP",
        "home.web.lumiere.meta": "LP / Responsive Web Design",
        "home.web.komugi.meta": "Bakery Website / Hero Design",
        "home.web.auraLuxy.title": "Aura Luxy Skin — EC Site",
        "home.web.auraLuxy.meta": "E-Commerce / UI Design",

        "home.banner.sub": "Social Media, Web Hero & Promotional Banners",
        "home.banner.viewAll": "View all (3) →",
        "home.banner.lumiere.title": "Lumière Café — SNS Banner",
        "home.banner.lumiere.meta": "Instagram Post / 1080 × 1080 px",
        "home.banner.kaga.title": "Kaga Yui — Rental Banner",
        "home.banner.kaga.meta": "Promotional Banner / Japanese Aesthetic",
        "home.banner.pure.title": "Pure Skin — Web Banner",
        "home.banner.pure.meta": "Website Hero Banner",

        "home.graphic.sub": "Brochures, Brand Visuals & Salon Menus",
        "home.graphic.viewAll": "View all (3) →",
        "home.graphic.school.title": "Osaka Medical Secretary, Welfare & IT College — Brochure",
        "home.graphic.school.meta": "School Guide 2027 / Cover Design",
        "home.graphic.school.desc": "A welcoming school guide cover featuring refreshing blue tones and curved lines to express the joy of learning and excitement for the future.",
        "home.graphic.menu.title": "Aura Luxy Skin — Menu",
        "home.graphic.menu.meta": "Facial Salon Menu / A4 Print",
        "home.graphic.menu.desc": "An A4 salon menu styled in gold and white, cleanly organizing treatments, pricing, skincare options, and booking details on a single sheet.",
        "home.graphic.auraBrand.title": "AURA LUXE SKIN — Brand Graphics",
        "home.graphic.auraBrand.meta": "Brand Visual / Front & Back Set (3-Panel Layout)",
        "home.closingText": "Visit each category page for design concepts and full-size previews.",

        "common.viewDetails": "View Details",
        "common.frontBadge": "Front (1/2)",
        "common.backBadge": "Back (2/2)",
        "common.backTop": "← Back to Top",
        "common.zoomHint": "🔍 Enlarge",
        "common.previewBtn": "Enlarge Preview",
        "common.viewWeb": "View Web →",
        "common.viewBanner": "View Banner →",
        "common.viewGraphic": "View Graphic →",

        "tag.responsive": "Responsive",
        "tag.webDesign": "Web Design",
        "tag.heroView": "Hero View",
        "tag.bakery": "Bakery",
        "tag.uiDesign": "UI Design",
        "tag.mobileFirst": "Mobile-First",
        "tag.bookingUi": "Booking UI",
        "tag.portfolio": "Portfolio",
        "tag.heroBanner": "Hero Banner",
        "tag.promotion": "Promotion",
        "tag.japaneseStyle": "Japanese Style",
        "tag.brochure": "Brochure",
        "tag.schoolGuide": "School Guide",
        "tag.layout": "Layout Design",
        "tag.branding": "Branding",
        "tag.pairSet": "Front & Back Set",
        "tag.menuDesign": "Menu Design",
        "tag.salon": "Salon",

        "web.headerDesc": "UI and web design works across landing pages, e-commerce sites, booking flows, and portfolios.",
        "web.01.title": "Lumière Café — Corporate Website",
        "web.01.meta": "LP / Responsive Design",
        "web.01.desc": "An elegant landing page tailored to a café's brand image. Menu highlights, store details, and a reservation form are organized into a single responsive page for comfortable mobile browsing.",
        "web.02.title": "KOMUGI BIYORI — Bakery Website",
        "web.02.meta": "Corporate Site / Hero Design",
        "web.02.desc": "Website design for the freshly baked bread and sweets shop \"KOMUGI BIYORI.\" Warm sunlit wooden interior photography paired with crisp white typography creates an inviting hero view.",
        "web.03.title": "Aura Luxy Skin — E-Commerce Design",
        "web.03.meta": "EC Site / Product List & Detail Pages",
        "web.03.desc": "E-commerce UI design for a luxury skincare brand. Designed product filtering, ingredient breakdowns on product pages, and a smooth checkout flow prototyped in Figma.",
        "web.04.title": "Kimono Rental Kaga Yui — Booking Site",
        "web.04.meta": "Booking Site / Mobile-First",
        "web.04.desc": "A reservation-focused kimono rental website combining traditional Japanese aesthetics with modern UI to guide visitors smoothly from plan selection to booking confirmation.",
        "web.05.title": "Pure Skin — E-Commerce Site",
        "web.05.meta": "EC Site / Catalog & Filter UI",
        "web.05.desc": "Online store UI for a botanical skincare brand featuring a left-sidebar filter by category, skin type, ingredients, and price alongside a clean, easy-to-browse product grid.",
        "web.06.title": "MYAT THIN HTET — Portfolio Site",
        "web.06.meta": "Portfolio / Responsive Design",
        "web.06.desc": "A clean Graphic & Web Designer portfolio built with a fresh green and white palette, structured into four clear sections: About, Skill, Works, and Contact.",

        "banner.headerDesc": "Social media posts, website hero banners, and promotional campaign visuals.",
        "banner.01.title": "Lumière Café — Social Media Banner",
        "banner.01.meta": "Instagram Post  1080 × 1080 px",
        "banner.01.desc": "An Instagram promotional banner announcing the café's new Iced Café Latte, designed with refined brand colors and high readability.",
        "banner.02.title": "Pure Skin — Web Banner",
        "banner.02.meta": "Website Hero Banner",
        "banner.02.desc": "A homepage hero banner for a skincare brand highlighting its 100% naturally derived ingredients alongside clean, organic botanical visuals.",
        "banner.03.title": "Kimono Rental Kaga Yui — Banner",
        "banner.03.meta": "Flyer & Promotional Banner",
        "banner.03.desc": "A promotional banner for a kimono rental service blending traditional crimson-based Japanese styling with a modern layout.",

        "graphic.headerDesc": "Print and graphic design works including school brochures, brand visuals, and salon menus.",
        "graphic.01.title": "Osaka Medical Secretary, Welfare & IT College — Brochure",
        "graphic.01.meta": "School Guide Brochure / Web Design & IT Program",
        "graphic.01.desc": "Cover design for SCHOOL GUIDE 2027 themed around \"Learning that starts from what you love and connects to your future.\" Soft blue tones, gold curves, and campus photos convey warmth and excitement.",
        "graphic.02.title": "AURA LUXE SKIN — Brand Graphics",
        "graphic.02.meta": "Brand Visual  3-Panel Layout (Front & Back Set)",
        "graphic.02.desc": "A two-sided brand visual set for a skincare line. The front expresses natural beauty, while the back guides customers to a 10% OFF coupon and staff introductions using unified gold ribbon and botanical motifs.",
        "graphic.03.title": "Aura Luxy Skin — Menu Design",
        "graphic.03.meta": "Salon Menu / A4",
        "graphic.03.desc": "A facial salon menu card designed in gold and white with product photography, clearly organizing treatment courses, pricing, skincare add-ons, and reservation info on one A4 sheet."
    };

    const JA = {};
    const i18nNodes = Array.from(document.querySelectorAll("[data-i18n], [data-i18n-html]"));
    i18nNodes.forEach((el) => {
        const htmlKey = el.getAttribute("data-i18n-html");
        const textKey = el.getAttribute("data-i18n");
        if (htmlKey) JA[htmlKey] = el.innerHTML;
        if (textKey) JA[textKey] = el.textContent;
    });

    const langButtons = Array.from(document.querySelectorAll(".lang-switch__btn"));
    let currentLang = "ja";

    const LIGHTBOX_I18N = {
        ja: { prev: "前の作品", next: "次の作品", close: "閉じる" },
        en: { prev: "Previous work", next: "Next work", close: "Close" }
    };

    function getInitialLang() {
        const params = new URLSearchParams(window.location.search);
        const paramLang = params.get("lang");
        if (paramLang === "en" || paramLang === "ja") return paramLang;
        try {
            const saved = localStorage.getItem("portfolioLang");
            if (saved === "en" || saved === "ja") return saved;
        } catch (_) {
            // ignore storage access errors
        }
        return "ja";
    }

    let updateLightboxLang = null;

    function applyLanguage(lang) {
        currentLang = lang === "en" ? "en" : "ja";
        document.documentElement.lang = currentLang;

        const dict = currentLang === "en" ? EN : JA;
        i18nNodes.forEach((el) => {
            const htmlKey = el.getAttribute("data-i18n-html");
            const textKey = el.getAttribute("data-i18n");
            if (htmlKey && dict[htmlKey] !== undefined) {
                el.innerHTML = dict[htmlKey];
            } else if (textKey && dict[textKey] !== undefined) {
                el.textContent = dict[textKey];
            }
        });

        langButtons.forEach((btn) => {
            const active = btn.getAttribute("data-lang") === currentLang;
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-pressed", active ? "true" : "false");
        });

        try {
            localStorage.setItem("portfolioLang", currentLang);
        } catch (_) {
            // ignore storage access errors
        }

        if (typeof updateLightboxLang === "function") {
            updateLightboxLang(currentLang);
        }
    }

    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang");
            if (lang) applyLanguage(lang);
        });
    });

    applyLanguage(getInitialLang());

    // ── 詳細ページ用 ライトボックスモーダル ──
    const workCards = Array.from(document.querySelectorAll(".work-card"));
    if (workCards.length === 0) return;

    const items = [];
    const cardFirstIndex = new Map();

    workCards.forEach((card) => {
        const pairItems = Array.from(card.querySelectorAll(".work-pair-item"));

        if (pairItems.length > 0) {
            pairItems.forEach((trigger, idx) => {
                const img = trigger.querySelector("img");
                const itemIndex = items.length;
                if (idx === 0) cardFirstIndex.set(card, itemIndex);
                items.push({ card, trigger, img });
            });
        } else {
            const media = card.querySelector(".work-card__media");
            const img = media?.querySelector("img");
            const itemIndex = items.length;
            cardFirstIndex.set(card, itemIndex);
            items.push({ card, trigger: media, img });
        }
    });

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.innerHTML = `
        <div class="lightbox__dialog">
            <div class="lightbox__stage">
                <img src="" alt="">
            </div>
            <div class="lightbox__bar">
                <div>
                    <p class="lightbox__title"></p>
                    <p class="lightbox__meta"></p>
                </div>
                <div class="lightbox__controls">
                    <span class="lightbox__counter"></span>
                    <button type="button" class="lightbox__btn" data-action="prev" aria-label="前の作品">←</button>
                    <button type="button" class="lightbox__btn" data-action="next" aria-label="次の作品">→</button>
                    <button type="button" class="lightbox__btn" data-action="close" aria-label="閉じる">✕</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(lightbox);

    const modalImg = lightbox.querySelector(".lightbox__stage img");
    const modalTitle = lightbox.querySelector(".lightbox__title");
    const modalMeta = lightbox.querySelector(".lightbox__meta");
    const modalCounter = lightbox.querySelector(".lightbox__counter");
    const prevBtn = lightbox.querySelector('[data-action="prev"]');
    const nextBtn = lightbox.querySelector('[data-action="next"]');
    const closeBtn = lightbox.querySelector('[data-action="close"]');

    let currentIndex = 0;
    let lastTrigger = null;

    if (items.length <= 1) {
        prevBtn.hidden = true;
        nextBtn.hidden = true;
    }

    function renderItem(index) {
        currentIndex = (index + items.length) % items.length;
        const item = items[currentIndex];
        const title = item.card.querySelector(".work-card__title")?.textContent?.trim() || "";
        const baseMeta = item.card.querySelector(".work-card__meta")?.textContent?.trim() || "";
        const badgeText = item.trigger?.querySelector(".work-pair-item__badge")?.textContent?.trim() || "";

        modalImg.src = item.img?.getAttribute("src") || "";
        modalImg.alt = item.img?.getAttribute("alt") || title;
        modalTitle.textContent = title;
        modalMeta.textContent = badgeText ? `${baseMeta} — ${badgeText}` : baseMeta;
        modalCounter.textContent = `${currentIndex + 1} / ${items.length}`;
    }

    updateLightboxLang = (lang) => {
        const labels = LIGHTBOX_I18N[lang] || LIGHTBOX_I18N.ja;
        prevBtn.setAttribute("aria-label", labels.prev);
        nextBtn.setAttribute("aria-label", labels.next);
        closeBtn.setAttribute("aria-label", labels.close);
        if (lightbox.classList.contains("is-open")) {
            renderItem(currentIndex);
        }
    };
    updateLightboxLang(currentLang);

    function openLightbox(index, triggerEl) {
        lastTrigger = triggerEl || document.activeElement;
        renderItem(index);
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastTrigger && typeof lastTrigger.focus === "function") {
            lastTrigger.focus();
        }
    }

    items.forEach((item, index) => {
        if (item.trigger) {
            item.trigger.addEventListener("click", () => openLightbox(index, item.trigger));
            item.trigger.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(index, item.trigger);
                }
            });
        }
    });

    workCards.forEach((card) => {
        const previewBtn = card.querySelector(".work-card__preview-btn");
        if (previewBtn && cardFirstIndex.has(card)) {
            previewBtn.addEventListener("click", () => openLightbox(cardFirstIndex.get(card), previewBtn));
        }
    });

    prevBtn.addEventListener("click", () => renderItem(currentIndex - 1));
    nextBtn.addEventListener("click", () => renderItem(currentIndex + 1));
    closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft" && items.length > 1) renderItem(currentIndex - 1);
        if (e.key === "ArrowRight" && items.length > 1) renderItem(currentIndex + 1);
    });
})();
