/* =====================================================
   YENOU - MAIN JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE MENU
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");


if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

    });


    /*
     * Fermer le menu lorsqu'on clique
     * sur un lien
     */

    const navLinks = navMenu.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

        });

    });

}


/* =====================================================
   NAVBAR - ACTIVE LINK
===================================================== */

const links = document.querySelectorAll(".nav-link");


links.forEach(link => {

    link.addEventListener("click", function () {

        links.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* =====================================================
   NAVBAR : transparente en haut, blanche après défilement
===================================================== */

(function () {

    const header = document.querySelector(".site-header");

    if (!header) return;

    function update() {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    update();

    window.addEventListener("scroll", update, { passive: true });

})();


/* =====================================================
   MENU DÉROULANT SERVICES
===================================================== */

(function () {

    const menu = document.getElementById("servicesMenu");

    if (!menu) return;

    const toggle = menu.querySelector(".dropdown-toggle");

    toggle.addEventListener("click", (event) => {

        event.stopPropagation();

        const open = menu.classList.toggle("open");

        toggle.setAttribute("aria-expanded", open ? "true" : "false");

    });

    // Fermer en cliquant ailleurs
    document.addEventListener("click", (event) => {

        if (!menu.contains(event.target)) {
            menu.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
        }

    });

    // Fermer avec Échap
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            menu.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
        }

    });

    // Fermer le menu mobile après un clic sur un sous-lien
    menu.querySelectorAll(".dropdown-link").forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("open");

            if (navMenu) navMenu.classList.remove("active");

        });

    });

})();


/* =====================================================
   HERO : image de fond + libellés alignés dessus
   - image présente  -> classe "has-bg" (masque le décor de remplacement)
   - les libellés suivent l'image, même quand elle est recadrée
===================================================== */

(function () {

    const hero = document.querySelector(".hero[data-bg]");

    if (!hero) return;

    const tags = hero.querySelectorAll(".hero-tag");
    const probe = new Image();

    // Reproduit le calcul de "background-size: cover; background-position: center"
    function placeTags() {

        if (!probe.naturalWidth) return;

        const w = hero.clientWidth;
        const h = hero.clientHeight;

        const scale = Math.max(w / probe.naturalWidth, h / probe.naturalHeight);

        const imgW = probe.naturalWidth * scale;
        const imgH = probe.naturalHeight * scale;

        const offsetX = (w - imgW) / 2;
        const offsetY = (h - imgH) / 2;

        tags.forEach(tag => {

            const x = parseFloat(tag.dataset.x);
            const y = parseFloat(tag.dataset.y);

            tag.style.left = (offsetX + x * imgW) + "px";
            tag.style.top = (offsetY + y * imgH) + "px";

        });

    }

    probe.onload = () => {

        hero.classList.add("has-bg");

        placeTags();

        window.addEventListener("resize", placeTags);

    };

    probe.src = hero.dataset.bg;

})();


/* =====================================================
   ACTUALITÉS : DÉFILEMENT AUTOMATIQUE (carrousel)
   - l'article « À la une » défile parmi tous les articles
   - la liste de droite met en évidence l'article affiché
   - lit le contenu déjà présent dans le HTML (rien à recopier)
===================================================== */

(function () {

    const featured = document.querySelector(".news-featured");
    const list = document.querySelector(".news-list");

    if (!featured || !list) return;

    const imgBox = featured.querySelector(".news-featured-img");
    const body = featured.querySelector(".news-featured-body");
    const flag = featured.querySelector(".news-flag");
    const firstImg = imgBox && imgBox.querySelector("img");

    if (!imgBox || !body || !firstImg) return;

    const metaEl = body.querySelector(".news-meta");
    const titleEl = body.querySelector("h3");
    const excerptEl = body.querySelector(".news-excerpt");
    const moreEl = body.querySelector(".news-more");
    const items = [...list.querySelectorAll(".news-item")];

    const reduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // image affichée si un fichier est introuvable (récupérée sur l'attribut onerror)
    const fallbackMatch = (firstImg.getAttribute("onerror") || "").match(/src='([^']+)'/);
    const fallback = fallbackMatch ? fallbackMatch[1] : "";


    /* ---------- 1. On lit tous les articles dans la page ---------- */

    const slides = [{
        src: firstImg.currentSrc || firstImg.src,
        alt: firstImg.alt,
        meta: metaEl ? metaEl.innerHTML : "",
        title: titleEl ? titleEl.textContent : "",
        excerpt: excerptEl ? excerptEl.textContent : "",
        href: moreEl ? moreEl.getAttribute("href") : "#"
    }];

    items.forEach(item => {

        const img = item.querySelector(".news-thumb img");
        const meta = item.querySelector(".news-meta");
        const title = item.querySelector("h4");
        const excerpt = item.querySelector(".news-excerpt");
        const link = item.querySelector("a");

        slides.push({
            src: img ? (img.currentSrc || img.src) : fallback,
            alt: img ? img.alt : "",
            meta: meta ? meta.innerHTML : "",
            title: title ? title.textContent : "",
            excerpt: excerpt ? excerpt.textContent : "",
            href: link ? link.getAttribute("href") : (moreEl ? moreEl.getAttribute("href") : "#")
        });

    });

    const total = slides.length;

    if (total < 2) return;


    /* ---------- 2. On construit le carrousel autour de l'image ---------- */

    const slidesBox = document.createElement("div");
    slidesBox.className = "news-slides";

    const slideImgs = slides.map((slide, index) => {

        const img = document.createElement("img");

        img.className = "news-slide-img" + (index === 0 ? " is-active" : "");
        img.src = slide.src;
        img.alt = index === 0 ? slide.alt : "";
        img.loading = index === 0 ? "eager" : "lazy";

        if (fallback) {
            img.onerror = () => { img.onerror = null; img.src = fallback; };
        }

        slidesBox.appendChild(img);

        return img;

    });

    imgBox.insertBefore(slidesBox, imgBox.firstChild);

    firstImg.remove();


    // flèches
    const arrowSvg = (d) =>
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';

    const prev = document.createElement("button");
    prev.type = "button";
    prev.className = "news-arrow news-arrow-prev";
    prev.setAttribute("aria-label", "Actualité précédente");
    prev.innerHTML = arrowSvg("M15 18l-6-6 6-6");

    const next = document.createElement("button");
    next.type = "button";
    next.className = "news-arrow news-arrow-next";
    next.setAttribute("aria-label", "Actualité suivante");
    next.innerHTML = arrowSvg("M9 6l6 6-6 6");

    // points
    const dotsBox = document.createElement("div");
    dotsBox.className = "news-dots";

    const dots = slides.map((slide, index) => {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "news-dot" + (index === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", "Actualité " + (index + 1) + " sur " + total);

        dotsBox.appendChild(dot);

        return dot;

    });

    // barre de progression (sert de minuterie)
    const progress = document.createElement("div");
    progress.className = "news-progress";
    progress.innerHTML = "<span></span>";

    const bar = progress.firstElementChild;

    imgBox.append(prev, next, dotsBox, progress);


    /* ---------- 3. Affichage d'un article ---------- */

    let current = 0;
    let swapTimer = null;

    function restartBar() {

        if (reduceMotion) return;

        bar.classList.remove("run");

        void bar.offsetWidth;

        bar.classList.add("run");

    }

    function go(index) {

        index = (index + total) % total;

        if (index === current) {
            restartBar();
            return;
        }

        current = index;

        const slide = slides[index];

        slideImgs.forEach((img, i) => img.classList.toggle("is-active", i === index));
        dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));

        // la liste de droite met en évidence l'article affiché (index 0 = « À la une »)
        items.forEach((item, i) => item.classList.toggle("is-active", i === index - 1));

        if (flag) flag.classList.toggle("is-hidden", index !== 0);

        // texte : fondu sortant, changement, fondu entrant
        body.classList.add("is-swapping");

        clearTimeout(swapTimer);

        swapTimer = setTimeout(() => {

            if (metaEl) metaEl.innerHTML = slide.meta;
            if (titleEl) titleEl.textContent = slide.title;
            if (excerptEl) excerptEl.textContent = slide.excerpt;
            if (moreEl) moreEl.setAttribute("href", slide.href || "#");

            body.classList.remove("is-swapping");

        }, 250);

        restartBar();

    }


    /* ---------- 4. Défilement automatique ---------- */

    // quand la barre est pleine : article suivant
    bar.addEventListener("animationend", () => go(current + 1));

    // pause au survol, ou quand la section n'est plus visible
    function pause(on) {
        progress.classList.toggle("is-paused", on);
    }

    [featured, list].forEach(zone => {
        zone.addEventListener("mouseenter", () => pause(true));
        zone.addEventListener("mouseleave", () => pause(false));
        zone.addEventListener("focusin", () => pause(true));
        zone.addEventListener("focusout", () => pause(false));
    });

    if ("IntersectionObserver" in window) {

        new IntersectionObserver(entries => {
            pause(!entries[0].isIntersecting);
        }, { threshold: 0.25 }).observe(featured);

    }

    document.addEventListener("visibilitychange", () => pause(document.hidden));


    /* ---------- 5. Commandes ---------- */

    prev.addEventListener("click", () => go(current - 1));
    next.addEventListener("click", () => go(current + 1));

    dots.forEach((dot, i) => dot.addEventListener("click", () => go(i)));

    items.forEach((item, i) => {

        item.setAttribute("tabindex", "0");
        item.setAttribute("role", "button");

        item.addEventListener("click", () => go(i + 1));

        item.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                go(i + 1);
            }

        });

    });

    // balayage tactile sur l'image
    let startX = null;

    imgBox.addEventListener("touchstart", (event) => {
        startX = event.touches[0].clientX;
    }, { passive: true });

    imgBox.addEventListener("touchend", (event) => {

        if (startX === null) return;

        const dx = event.changedTouches[0].clientX - startX;

        if (Math.abs(dx) > 45) go(current + (dx < 0 ? 1 : -1));

        startX = null;

    });

    restartBar();

})();


/* =====================================================
   CONSOLE
===================================================== */

console.log("YENOU Studio Digital — application chargée.");