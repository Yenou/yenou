/* =====================================================
   YENOU - PAGE À PROPOS
===================================================== */

(function () {

    const reduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    /* =================================================
       APPARITION DES BLOCS AU DÉFILEMENT
       (les blocs restent visibles si le JS ne charge pas)
    ================================================= */

    const items = document.querySelectorAll(".ap-reveal");

    if (items.length && "IntersectionObserver" in window && !reduceMotion) {

        document.documentElement.classList.add("ap-js");

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            });

        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        // léger décalage entre les cartes d'une même rangée
        items.forEach((item, index) => {

            item.style.transitionDelay = (index % 4) * 80 + "ms";

            revealObserver.observe(item);

        });

    }


    /* =================================================
       COMPTEURS ANIMÉS (4 / 48h / 360°)
    ================================================= */

    const counters = document.querySelectorAll("[data-count]");

    if (counters.length && !reduceMotion && "IntersectionObserver" in window) {

        const animate = (el) => {

            const target = Number(el.dataset.count);
            const duration = 1400;
            const start = performance.now();

            const tick = (now) => {

                const progress = Math.min((now - start) / duration, 1);

                // ralentit en fin de course
                const eased = 1 - Math.pow(1 - progress, 3);

                el.textContent = Math.round(target * eased);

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
       HERO : animation en pause quand il n'est plus visible
    ================================================= */

    const hero = document.querySelector(".ap-hero");

    if (hero && "IntersectionObserver" in window && !reduceMotion) {

        new IntersectionObserver(entries => {

            hero.classList.toggle("is-paused", !entries[0].isIntersecting);

        }).observe(hero);

    }

})();