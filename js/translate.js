(function () {
    let currentLang = 'fr';

    // Créer le conteneur caché pour le widget Google Translate
    const container = document.createElement('div');
    container.id = 'google_translate_element';
    container.style.display = 'none';
    document.body.appendChild(container);

    // Synchroniser la langue si le cookie googtrans est déjà présent
    const match = document.cookie.match(/(?:^|;\s*)googtrans=\/fr\/([a-z-]+)/i);
    if (match && match[1]) {
        currentLang = match[1];
    }

    function updateButtonLabel() {
        const btn = document.getElementById('btn-translate-toggle');
        if (btn) {
            btn.textContent = (currentLang === 'fr') ? 'Anglais' : 'French';
        }
    }

    window.googleTranslateElementInit = function () {
        new google.translate.TranslateElement({
            pageLanguage: 'fr',
            includedLanguages: 'fr,en,es,de',
            autoDisplay: false
        }, 'google_translate_element');
    };

    window.setLanguage = function (lang) {
        currentLang = lang;
        updateButtonLabel();

        const select = document.querySelector('#google_translate_element select.goog-te-combo');
        if (select) {
            select.value = lang;
            select.dispatchEvent(new Event('change'));
            return;
        }

        const cookieValue = (lang === 'fr') ? '' : `/fr/${lang}`;
        document.cookie = `googtrans=${cookieValue}; path=/`;
        window.location.reload();
    };

    window.toggleLanguage = function () {
        const nextLang = (currentLang === 'fr') ? 'en' : 'fr';
        window.setLanguage(nextLang);
    };

    document.addEventListener('DOMContentLoaded', updateButtonLabel);

    const gtScript = document.createElement('script');
    gtScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(gtScript);
})();