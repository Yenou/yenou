/* =====================================================
   YENOU - PAGE BANNIÈRE (SPLASH)
   Radar animé + rotation automatique des 4 pôles
===================================================== */

(function () {

    const poles = [
        {
            name: "CYBERSÉCURITÉ & SOUVERAINETÉ",
            text: "Audits d'intrusion en profondeur (Pentests), architectures Zero-Trust, chiffrement de bout en bout et conformité RGPD stricte pour sanctuariser vos données stratégiques."
        },
        {
            name: "IA & AUTOMATISATION",
            text: "Agents cognitifs, pipelines RAG sur vos données privées et automatisation intelligente des processus pour décupler la productivité de vos équipes."
        },
        {
            name: "INFOGÉRANCE N1/N2",
            text: "Maintien en conditions opérationnelles, supervision proactive 24/7 et support de niveaux 1 et 2 pour garantir la disponibilité de votre système d'information."
        },
        {
            name: "APPLI & WEB",
            text: "Plateformes SaaS, applications mobiles critiques et sites haute performance conçus sur mesure, de la maquette jusqu'au déploiement."
        }
    ];


    const nodes = document.querySelectorAll(".node");
    const tabs = document.querySelectorAll(".tab");
    const sweep = document.getElementById("sweep");
    const bar = document.getElementById("cardBar");
    const nameEl = document.getElementById("poleName");
    const textEl = document.getElementById("poleText");
    const countEl = document.getElementById("poleCount");
    const radar = document.getElementById("radar");
    const card = document.getElementById("card");

    if (!nodes.length || !bar) return;


    const reduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let current = -1;
    let rotation = 0;
    let swapTimer = null;


    /* ---------- Sélection d'un pôle ---------- */

    function select(index) {

        // Balayage : tourne toujours dans le même sens (horaire)
        const target = index * 90;
        const delta = (target - (rotation % 360) + 360) % 360;

        if (current !== -1 && index !== current) {
            rotation += delta || 360;
        } else if (current === -1) {
            rotation = target;
        }

        sweep.style.transform = "rotate(" + rotation + "deg)";

        nodes.forEach((n, i) => n.classList.toggle("active", i === index));

        tabs.forEach((t, i) => {
            t.classList.toggle("active", i === index);
            t.setAttribute("aria-selected", i === index ? "true" : "false");
        });


        // Texte de la carte avec fondu
        nameEl.classList.add("swap");
        textEl.classList.add("swap");

        clearTimeout(swapTimer);

        swapTimer = setTimeout(() => {

            nameEl.textContent = poles[index].name;
            textEl.textContent = poles[index].text;
            countEl.textContent =
                String(index + 1).padStart(2, "0") + " / 04";

            nameEl.classList.remove("swap");
            textEl.classList.remove("swap");

        }, current === -1 ? 0 : 220);


        current = index;

        restartBar();

    }


    /* ---------- Barre de progression = minuterie ---------- */

    function restartBar() {

        if (reduceMotion) return;

        bar.classList.remove("run");

        // force le navigateur à relancer l'animation
        void bar.offsetWidth;

        bar.classList.add("run");

    }

    // Quand la barre est pleine -> pôle suivant
    bar.addEventListener("animationend", () => {
        select((current + 1) % poles.length);
    });


    /* ---------- Clics ---------- */

    nodes.forEach((node, i) => {
        node.addEventListener("click", () => select(i));
    });

    tabs.forEach((tab, i) => {
        tab.addEventListener("click", () => select(i));
    });


    /* ---------- Pause au survol ---------- */

    [radar, card].forEach(zone => {

        zone.addEventListener("mouseenter", () => bar.classList.add("paused"));
        zone.addEventListener("mouseleave", () => bar.classList.remove("paused"));

    });


    /* ---------- Démarrage ---------- */

    select(0);

})();