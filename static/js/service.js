/* =====================================================
   YENOU - PAGE SERVICE
===================================================== */

(function () {

    const reduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    /* =================================================
       APPARITION DES BLOCS AU DÉFILEMENT
       (les blocs restent visibles si le JS ne charge pas)
    ================================================= */

    const items = document.querySelectorAll(".svc-reveal");

    if (items.length && "IntersectionObserver" in window && !reduceMotion) {

        document.documentElement.classList.add("svc-js");

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            });

        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        // léger décalage entre les cartes d'une même rangée
        items.forEach((item, index) => {

            item.style.transitionDelay = (index % 5) * 80 + "ms";

            revealObserver.observe(item);

        });

    }


    /* =================================================
       COMPTEURS ANIMÉS (99,9 % / 100+ / 15+ / 48h)
    ================================================= */

    const counters = document.querySelectorAll("[data-count]");

    if (counters.length && !reduceMotion && "IntersectionObserver" in window) {

        const format = (value, decimals) =>
            value.toLocaleString("fr-FR", {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals
            });

        const animate = (el) => {

            const target = Number(el.dataset.count);
            const decimals = Number(el.dataset.decimals || 0);
            const duration = 1400;
            const start = performance.now();

            const tick = (now) => {

                const progress = Math.min((now - start) / duration, 1);

                // ralentit en fin de course
                const eased = 1 - Math.pow(1 - progress, 3);

                el.textContent = format(target * eased, decimals);

                if (progress < 1) requestAnimationFrame(tick);

            };

            requestAnimationFrame(tick);

        };

        const countObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                animate(entry.target);

                observer.unobserve(entry.target);

            });

        }, { threshold: 0.6 });

        counters.forEach(el => countObserver.observe(el));

    }


    /* =================================================
       LIENS DU MENU « NOS SERVICES »
       /service/#cyber, #ia, #apps, #infogerance, #conseil, #web
       -> fait défiler vers le bon pôle et le met en évidence
    ================================================= */

    const aliases = {
        infogerance: "pole-infra",
        cyber: "pole-cyber",
        apps: "pole-apps",
        ia: "pole-apps",
        web: "pole-apps",
        conseil: "pole-conseil"
    };

    let highlightTimer = null;

    function highlightFromHash() {

        const hash = window.location.hash.replace("#", "");

        if (!hash) return;

        const poleId = aliases[hash] || hash;
        const pole = document.getElementById(poleId);

        if (!pole || !pole.classList.contains("svc-pole")) return;

        // les cartes ciblées doivent être visibles immédiatement
        pole.classList.add("is-visible");

        document.querySelectorAll(".svc-pole.is-target")
            .forEach(el => el.classList.remove("is-target"));

        // relance l'animation de mise en évidence
        void pole.offsetWidth;

        pole.classList.add("is-target");

        clearTimeout(highlightTimer);

        highlightTimer = setTimeout(() => pole.classList.remove("is-target"), 2600);

    }

    highlightFromHash();

    window.addEventListener("hashchange", highlightFromHash);

    /* =================================================
       HERO : animation des orbites
       - en pause quand le hero n'est plus visible
       - désactivée si l'utilisateur préfère moins de mouvement
    ================================================= */

    const hero = document.querySelector(".svc-hero");
    const orbit = document.getElementById("svcOrbit");

    if (hero && orbit) {

        if (reduceMotion) {

            if (orbit.pauseAnimations) orbit.pauseAnimations();

            hero.classList.add("is-paused");

        } else if ("IntersectionObserver" in window) {

            new IntersectionObserver(entries => {

                const visible = entries[0].isIntersecting;

                hero.classList.toggle("is-paused", !visible);

                if (visible && orbit.unpauseAnimations) orbit.unpauseAnimations();
                if (!visible && orbit.pauseAnimations) orbit.pauseAnimations();

            }).observe(hero);

        }

    }


})();