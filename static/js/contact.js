/* =====================================================
   YENOU - PAGE CONTACT (formulaire simple)
===================================================== */

(function () {

    const form = document.getElementById("contactForm");

    if (!form) return;

    const submit = document.getElementById("ctSubmit");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phonePattern = /^[+()\d][\d\s().+-]{5,}$/;


    /* ---------- Règles de validation ---------- */

    const rules = [
        { name: "message",      required: true,  text: "Veuillez saisir votre message." },
        { name: "prenom",       required: true,  text: "Veuillez saisir votre prénom." },
        { name: "nom",          required: true,  text: "Veuillez saisir votre nom." },
        { name: "email",        required: true,  text: "Veuillez saisir une adresse e-mail valide.", pattern: emailPattern },
        { name: "organisation", required: true,  text: "Veuillez indiquer votre organisation." },
        { name: "fonction",     required: true,  text: "Veuillez indiquer votre fonction." },
        { name: "ville",        required: true,  text: "Veuillez indiquer votre ville." },
        { name: "telephone",    required: false, text: "Numéro de téléphone invalide.", pattern: phonePattern }
    ];

    const consent = form.elements["consent_data"];


    /* ---------- Affichage des erreurs ---------- */

    function errorBox(field) {
        return field.closest(".ct-field").querySelector(".ct-error");
    }

    function showError(field, text) {

        field.classList.add("is-invalid");
        field.setAttribute("aria-invalid", "true");

        const box = errorBox(field);

        box.textContent = text;
        box.hidden = false;

    }

    function clearError(field) {

        field.classList.remove("is-invalid");
        field.removeAttribute("aria-invalid");

        const box = errorBox(field);

        box.hidden = true;

    }

    function check(rule) {

        const field = form.elements[rule.name];
        const value = field.value.trim();

        if (!value) {

            if (rule.required) {
                showError(field, rule.text);
                return false;
            }

            clearError(field);
            return true;

        }

        if (rule.pattern && !rule.pattern.test(value)) {
            showError(field, rule.text);
            return false;
        }

        clearError(field);
        return true;

    }

    function checkConsent() {

        const wrapper = consent.closest(".ct-field");
        const box = wrapper.querySelector(".ct-error");

        if (!consent.checked) {

            wrapper.classList.add("has-error");
            box.textContent = "Cette case est obligatoire pour envoyer votre demande.";
            box.hidden = false;

            return false;

        }

        wrapper.classList.remove("has-error");
        box.hidden = true;

        return true;

    }


    /* ---------- Correction en direct ---------- */

    rules.forEach(rule => {

        const field = form.elements[rule.name];

        // vérifie quand on quitte le champ, puis en direct une fois en erreur
        field.addEventListener("blur", () => {
            if (field.value.trim()) check(rule);
        });

        field.addEventListener("input", () => {
            if (field.classList.contains("is-invalid")) check(rule);
        });

    });

    consent.addEventListener("change", () => {
        if (consent.checked) checkConsent();
    });


    /* ---------- Envoi ---------- */

    form.addEventListener("submit", (event) => {

        let firstInvalid = null;

        rules.forEach(rule => {

            if (!check(rule) && !firstInvalid) {
                firstInvalid = form.elements[rule.name];
            }

        });

        if (!checkConsent() && !firstInvalid) {
            firstInvalid = consent;
        }

        if (firstInvalid) {

            event.preventDefault();

            firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
            firstInvalid.focus({ preventScroll: true });

            return;

        }

        // évite le double envoi
        submit.disabled = true;
        submit.textContent = "Envoi en cours…";

    });


    /* ---------- Message de succès / d'erreur renvoyé par Django ---------- */

    const message = document.querySelector(".ct-messages");

    if (message) {
        message.scrollIntoView({ behavior: "smooth", block: "center" });
    }

})();