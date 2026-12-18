(function () {
  "use strict";

  /* ===== RÉGLAGE : adresse qui reçoit les préinscriptions =====
     GitHub Pages ne peut pas enregistrer un formulaire tout seul.
     Crée un formulaire gratuit chez Formspree (ou Brevo, Mailchimp...),
     puis colle ici l'adresse fournie, par exemple : "https://formspree.io/f/xxxxxxxx"
     Tant que ce champ est vide, le site prévient la visiteuse que
     la préinscription n'est pas encore active. */
  var FORM_ENDPOINT = "https://e2e63281.sibforms.com/serve/MUIFAOl5t8fFUEwX6CRnhhellXdQQqMfDyAg_aedOzR67ZVDh882_TQmaNQioPLOJk5jznN7S-7gv30q5cTl860_YWU7nSmGpmMKDkPZFTWUfuWRxyXS6M7G9X4qzQpDpC6sOTtRsH59FJuXU4d814yTiAUgsaZl1PbAcB8hjHqIA0fgqp0pCBg5Iu0pJ-rNBHGhFeMaBuJT3FCd9A==";

  /* --- Menu mobile --- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  function closeProducts() {
    if (links) { links.classList.remove("open"); }
    if (toggle) { toggle.setAttribute("aria-expanded", "false"); }
  }
  if (toggle && links) {
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = !links.classList.contains("open");
      closePanels(null);
      links.classList.toggle("open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
    });
    links.addEventListener("click", function (e) { e.stopPropagation(); });
  }


  /* --- Loupe recherche, compte client, menu déroulant (main-nav) --- */
  var panelBtns = document.querySelectorAll("[data-nav-panel-btn]");
  function closePanels(exceptId) {
    panelBtns.forEach(function (b) {
      var id = b.getAttribute("data-nav-panel-btn");
      var panel = document.getElementById(id);
      if (panel && id !== exceptId) { panel.hidden = true; b.setAttribute("aria-expanded", "false"); }
    });
  }
  panelBtns.forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute("data-nav-panel-btn"));
    if (!panel) { return; }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = panel.hidden;
      closeProducts();
      closePanels(panel.id);
      panel.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) {
        var input = panel.querySelector("input[type='search']");
        if (input) { input.focus(); }
      }
    });
    panel.addEventListener("click", function (e) { e.stopPropagation(); });
  });
  document.addEventListener("click", function () { closeProducts(); closePanels(null); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeProducts(); closePanels(null); }
  });
  var searchInput = document.getElementById("nav-search-input");
  if (searchInput) {
    var items = document.querySelectorAll(".nav-search-results li");
    var empty = document.querySelector(".nav-search-empty");
    function norm(t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
    searchInput.addEventListener("input", function () {
      var q = norm(searchInput.value.trim());
      var visible = 0;
      items.forEach(function (li) {
        var show = !q || norm(li.getAttribute("data-search") + " " + li.textContent).indexOf(q) !== -1;
        li.hidden = !show;
        if (show) { visible += 1; }
      });
      if (empty) { empty.hidden = visible !== 0; }
    });
    var searchForm = document.querySelector(".nav-search-form");
    if (searchForm) {
      searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var first = document.querySelector(".nav-search-results li:not([hidden]) a");
        if (first) { window.location.href = first.getAttribute("href"); }
      });
    }
  }

  /* --- Recherche du blog : filtre les cartes articles et témoignages --- */
  var blogSearchForm = document.getElementById("blog-search-form");
  var blogSearchInput = document.getElementById("blog-search-input");
  if (blogSearchForm && blogSearchInput) {
    var blogCards = document.querySelectorAll(".tests-card");
    var blogSections = document.querySelectorAll(".tests-grid-section");
    var blogStatus = document.getElementById("blog-search-status");
    function blogNorm(t) { return (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
    function filterBlog() {
      var terms = blogNorm(blogSearchInput.value.trim()).split(/\s+/).filter(Boolean);
      var visible = 0;
      blogCards.forEach(function (card) {
        var img = card.querySelector("img");
        var haystack = blogNorm((card.getAttribute("data-blog-search") || "") + " " + card.textContent + " " + (img ? img.alt : ""));
        var show = terms.every(function (term) { return haystack.indexOf(term) !== -1; });
        card.hidden = !show;
        if (show) { visible += 1; }
      });
      blogSections.forEach(function (section) {
        var hasVisible = section.querySelector(".tests-card:not([hidden])");
        section.hidden = terms.length > 0 && !hasVisible;
      });
      if (blogStatus) {
        if (!terms.length) { blogStatus.textContent = ""; }
        else if (visible === 0) { blogStatus.textContent = "Aucun sujet trouvé. Essayez hormones, sucre, cuisses ou témoignage."; }
        else if (visible === 1) { blogStatus.textContent = "1 sujet trouvé."; }
        else { blogStatus.textContent = visible + " sujets trouvés."; }
      }
      return visible;
    }
    blogSearchInput.addEventListener("input", filterBlog);
    blogSearchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      filterBlog();
      var first = document.querySelector(".tests-card:not([hidden]) a[href]");
      if (first) { window.location.href = first.getAttribute("href"); }
      else { blogSearchInput.focus(); }
    });
  }


  /* --- Accueil : case Exprimez votre besoin, future IA Yumiane ---
     Pas de fausse IA : aucun envoi, aucun diagnostic, message de preparation
     et invitation a choisir un rayon. Le parametre rayon de la page Produits
     affiche le rayon choisi depuis les cartes de l accueil. */
  var besoinForm = document.getElementById("besoin-form");
  var besoinInput = document.getElementById("besoin-input");
  var besoinStatus = document.getElementById("besoin-status");
  if (besoinForm && besoinInput && besoinStatus) {
    besoinForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = besoinInput.value.trim();
      if (!value) {
        besoinStatus.setAttribute("data-state", "error");
        besoinStatus.textContent = "Écrivez votre besoin en quelques mots, par exemple le produit, l’app ou le soulagement que vous cherchez.";
        besoinInput.focus();
        return;
      }
      besoinStatus.setAttribute("data-state", "ok");
      besoinStatus.textContent = "Votre demande est prête : « " + value + " ». Notre IA Yumiane est en préparation, rien n’a été envoyé pour l’instant. Choisissez maintenant le rayon le plus proche ci-dessous, Yumiane trie, vous décidez.";
    });
  }
  var rayonStatus = document.getElementById("rayon-status");
  if (rayonStatus && window.URLSearchParams) {
    var rayonLabels = {
      "app-sante": "Applications",
      "beaute-bien-etre": "Beauté bien-être",
      "accessoires-therapeutiques-connectes": "Accessoires thérapeutiques et connectés",
      "hygiene-bien-etre": "Hygiène bien-être",
      "accessoires-electromenager-vie-facile": "Accessoires électroménager vie facile",
      "produits-menstruels": "Produits menstruels",
      "literie-mobilier-confort": "Literie, mobilier, de confort",
      "lingeries-vetements-confort": "Lingeries et vêtements de confort",
      "reeducation-perinee-electrostimulation": "Rééducation du périnée, électrostimulation",
      "sexostimulation-ethique": "Sexostimulation éthique thérapeutique",
      "sexostimulation-perinee": "Rééducation du périnée et sexostimulation éthique",
      "complements-alimentaires-sains": "Compléments alimentaires sains"
    };
    var rayonDescriptions = {
      "reeducation-perinee-electrostimulation": "Sous-rayon des accessoires thérapeutiques et connectés. Électrostimulation du périnée, notamment après un accouchement, hors excitation. Critères : usage prévu, notice, contre-indications indiquées, hygiène et accompagnement professionnel si besoin, sans promesse de résultat.",
      "sexostimulation-ethique": "Sous-rayon des accessoires thérapeutiques et connectés. Sextoys éthiques pour le plaisir et la reprise de la sexualité après un accouchement, y compris quand des douleurs pelviennes compliquent les rapports. Critères : matériaux sûrs, consentement, hygiène, confort, progressivité et arrêt si douleur, sans promesse médicale.",
      "sexostimulation-perinee": "Deux sous-rayons séparés des accessoires thérapeutiques et connectés : rééducation du périnée par électrostimulation, et sexostimulation éthique thérapeutique pour le plaisir.",
      "produits-menstruels": "Serviettes, tampons, culottes menstruelles, coupes, disques et protections lavables ou jetables, mais aussi protections connectées, chaleur et TENS pour les douleurs de règles, suivi du cycle, applications et accessoires de confort, réunis dans une seule catégorie. Critères : composition, absorption, confort, sécurité, entretien, prix, avis et vetos Yumiane, avec avis médical si la douleur persiste, sans diagnostic ni promesse. Les fiches vérifiées arrivent.",
      "complements-alimentaires-sains": "Collagène, vitamine D et autres compléments choisis pour des formules lisibles. Critères : composition, dosage, origine, transparence du fabricant, allégations autorisées seulement, interactions et contre-indications indiquées, avis professionnel en cas de traitement, de grossesse ou de doute, sans promesse santé."
    };
    var rayonHeaders = {
      "beaute-bien-etre": {
        title: "Beauté & bien-être",
        subtitle: "Soins, beauté et bien-être du quotidien, triés selon la composition, l’usage, les prix, les avis et les vetos Yumiane, pour choisir sans vous perdre dans les promesses."
      },
      "lingeries-vetements-confort": {
        title: "Mode & confort",
        subtitle: "Lingerie et vêtements de confort pensés pour les corps réels, triés selon la matière, le maintien, la douceur, les prix, les avis et les vetos Yumiane."
      },
      "accessoires-therapeutiques-connectes": {
        title: "Accessoires & connectés",
        subtitle: "Accessoires thérapeutiques et connectés, dont la rééducation du périnée et la sexostimulation éthique, triés selon l’usage prévu, la sécurité, l’hygiène, les prix, les avis et les vetos Yumiane."
      },
      "literie-mobilier-confort": {
        title: "Mobilier confort & intérieur",
        subtitle: "Literie, mobilier et intérieur pour mieux dormir, s’asseoir et vivre chez vous, triés selon le confort, les dimensions, l’entretien, les prix, les avis et les vetos Yumiane."
      },
      "accessoires-electromenager-vie-facile": {
        title: "Electroménager",
        subtitle: "Électroménager vie facile pour soulager les journées épuisantes, trié selon le gain de temps, le bruit, le poids, l’entretien, les prix, les avis et les vetos Yumiane."
      },
      "app-sante": {
        title: "Applications",
        subtitle: "Applications pour les femmes : santé, cycle, santé mentale, sexualité et détente, triées selon le besoin, les données personnelles, le prix, les avis et les vetos Yumiane, sans diagnostic posé ni promesse thérapeutique."
      },
      "hygiene-bien-etre": {
        title: "Hygiène bien-être",
        subtitle: "Hygiène et bien-être du quotidien, triés selon la composition, la douceur, l’usage, les prix, les avis et les vetos Yumiane."
      },
      "produits-menstruels": {
        title: "Produits menstruels",
        subtitle: "Serviettes, tampons, culottes menstruelles, coupes, disques, protections lavables ou jetables et connectées, chaleur et TENS pour les douleurs de règles, suivi du cycle, applications et accessoires de confort : une seule catégorie, triée selon la composition, l’absorption, le confort, la sécurité, l’entretien, les prix, les avis et les vetos Yumiane, avec avis médical si la douleur persiste, sans diagnostic ni promesse."
      },
      "reeducation-perinee-electrostimulation": {
        title: "Rééducation du périnée",
        subtitle: "Électrostimulation du périnée, notamment après un accouchement, triée selon l’usage prévu, la notice, les contre-indications indiquées, l’hygiène, les prix, les avis et les vetos Yumiane, sans promesse de résultat."
      },
      "sexostimulation-ethique": {
        title: "Sexostimulation éthique",
        subtitle: "Accessoires de sexostimulation éthique et thérapeutique, triés selon les matériaux sûrs, le consentement, l’hygiène, le confort, les prix, les avis et les vetos Yumiane, sans promesse médicale."
      },
      "sexostimulation-perinee": {
        title: "Accessoires & connectés",
        subtitle: "Deux sous-rayons séparés : rééducation du périnée par électrostimulation, et sexostimulation éthique thérapeutique, chacun avec ses critères, ses prix, ses avis et ses vetos Yumiane."
      },
      "complements-alimentaires-sains": {
        title: "Compléments alimentaires sains",
        subtitle: "Collagène, vitamine D et compléments lisibles, triés selon la composition, le dosage, l’origine, les allégations autorisées, les interactions, les prix, les avis et les vetos Yumiane, sans promesse santé."
      }
    };
    var rayon = new URLSearchParams(window.location.search).get("rayon");
    var produitsHeroTous = document.querySelector(".produits-hero--tous");
    if (rayon && produitsHeroTous) { produitsHeroTous.classList.remove("produits-hero--tous"); }
    var produitsHeroTitle = document.getElementById("produits-hero-title");
    var produitsHeroSubtitle = document.getElementById("produits-hero-subtitle");
    if (rayon === "produits-menstruels") {
      var produitsHeroMenstruels = document.querySelector(".produits-hero");
      if (produitsHeroMenstruels) { produitsHeroMenstruels.classList.add("produits-hero--menstruels"); }
    }
    if (rayon === "beaute-bien-etre") {
      var produitsHeroBeaute = document.querySelector(".produits-hero");
      if (produitsHeroBeaute) { produitsHeroBeaute.classList.add("produits-hero--beaute"); }
    }
    if (rayon === "lingeries-vetements-confort") {
      var produitsHero = document.querySelector(".produits-hero");
      if (produitsHero) { produitsHero.classList.add("produits-hero--mode"); }
    }
    if (rayon === "app-sante") {
      var produitsHeroApplications = document.querySelector(".produits-hero");
      if (produitsHeroApplications) { produitsHeroApplications.classList.add("produits-hero--applications"); }
    }
    if (rayon === "accessoires-therapeutiques-connectes") {
      var produitsHeroAccessoires = document.querySelector(".produits-hero");
      if (produitsHeroAccessoires) { produitsHeroAccessoires.classList.add("produits-hero--accessoires"); }
    }
    if (rayon === "literie-mobilier-confort") {
      var produitsHeroMobilier = document.querySelector(".produits-hero");
      if (produitsHeroMobilier) { produitsHeroMobilier.classList.add("produits-hero--mobilier"); }
    }
    if (rayon === "accessoires-electromenager-vie-facile") {
      var produitsHeroElectromenager = document.querySelector(".produits-hero");
      if (produitsHeroElectromenager) { produitsHeroElectromenager.classList.add("produits-hero--electromenager"); }
    }
    if (rayon && rayonHeaders[rayon] && produitsHeroTitle && produitsHeroSubtitle) {
      produitsHeroTitle.textContent = rayonHeaders[rayon].title;
      produitsHeroSubtitle.textContent = rayonHeaders[rayon].subtitle;
      document.title = rayonHeaders[rayon].title + " — Yumiane";
    }
    if (rayon && rayonLabels[rayon]) {
      rayonStatus.hidden = false;
      rayonStatus.textContent = "Rayon choisi : " + rayonLabels[rayon] + ". " + (rayonDescriptions[rayon] ? rayonDescriptions[rayon] + " " : "") + "Les fiches vérifiées de ce rayon arrivent dans Produits.";
    }
  }

  /* --- Formulaire de préinscription (page preinscription.html) --- */
  var form = document.getElementById("signup-form");
  if (!form) { return; }
  var email = document.getElementById("email");
  var emailError = document.getElementById("email-error");
  var choiceError = document.getElementById("choice-error");
  var status = document.getElementById("form-status");
  var btn = document.getElementById("submit-btn");
  var LABEL = "Valider ma préinscription gratuite";

  function setStatus(state, message) {
    status.setAttribute("data-state", state);
    status.textContent = message;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    emailError.textContent = "";
    choiceError.textContent = "";
    email.removeAttribute("aria-invalid");
    setStatus("idle", "");

    if (form.site_web.value) { return; } /* champ piège anti-robots */

    var value = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      emailError.textContent = "Saisissez une adresse e-mail valide, par exemple prenom@exemple.fr.";
      email.setAttribute("aria-invalid", "true");
      email.focus();
      return;
    }
    if (!form.precommande_app.checked && !form.newsletter.checked) {
      choiceError.textContent = "Cochez au moins une option pour valider votre préinscription.";
      return;
    }
    if (!form.age15.checked) {
      document.getElementById("age15-error").textContent = "Cochez la case 15 ans ou accord d’un parent pour continuer.";
      form.age15.focus();
      return;
    }
    if (!FORM_ENDPOINT) {
      setStatus("info", "Les préinscriptions ouvrent très bientôt. Revenez dans quelques jours : votre adresse n'a pas été enregistrée.");
      return;
    }

    var prenom = form.prenom.value.trim();
    btn.disabled = true;
    btn.textContent = "Envoi en cours…";
    var fd = new FormData(); fd.append("EMAIL", value); if (prenom) { fd.append("PRENOM", prenom); } fd.append("email_address_check", ""); fd.append("locale", "fr"); fetch(FORM_ENDPOINT, { method: "POST", mode: "no-cors", body: fd })
      .then(function (r) {
        form.reset();
        
        setStatus("ok", "Merci" + (prenom ? ", " + prenom : "") + " ! Vérifiez votre boîte e-mail pour confirmer votre préinscription, double opt-in. Nous vous écrirons dès le lancement.");
      })
      .catch(function () {
        setStatus("error", "La préinscription n'a pas pu être envoyée. Vérifiez votre connexion et réessayez dans un instant.");
      })
      .finally(function () { btn.disabled = false; btn.textContent = LABEL; });
  });
})();

/* --- Banalisation, section blanche : 3 textes et 3 images synchronises --- */
(function () {
  var section = document.querySelector("[data-banalisation-carousel]");
  if (!section) { return; }
  var copies = Array.prototype.slice.call(section.querySelectorAll("[data-banalisation-copy]"));
  var slides = Array.prototype.slice.call(section.querySelectorAll("[data-banalisation-slide]"));
  var dots = Array.prototype.slice.call(section.querySelectorAll("[data-banalisation-dot]"));
  var prev = section.querySelector("[data-banalisation-prev]");
  var next = section.querySelector("[data-banalisation-next]");
  var status = section.querySelector("[data-banalisation-status]");
  var total = Math.min(copies.length, slides.length);
  if (!total || !prev || !next) { return; }
  var index = 0;
  var timer = null;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(nextIndex) {
    index = (nextIndex + total) % total;
    copies.forEach(function (copy, i) {
      var active = i === index;
      copy.classList.toggle("is-active", active);
      copy.hidden = !active;
    });
    slides.forEach(function (slide, i) {
      var active = i === index;
      slide.classList.toggle("is-active", active);
      slide.hidden = !active;
    });
    dots.forEach(function (dot, i) {
      var active = i === index;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-current", active ? "true" : "false");
    });
    if (status) { status.textContent = (index + 1) + " / " + total; }
  }
  function stop() {
    if (timer) { window.clearInterval(timer); timer = null; }
  }
  function start() {
    stop();
    if (reduced) { return; }
    timer = window.setInterval(function () { show(index + 1); }, 5200);
  }
  prev.addEventListener("click", function () { show(index - 1); start(); });
  next.addEventListener("click", function () { show(index + 1); start(); });
  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () { show(i); start(); });
  });
  section.addEventListener("mouseenter", stop);
  section.addEventListener("mouseleave", start);
  section.addEventListener("focusin", stop);
  section.addEventListener("focusout", start);
  show(0);
  start();
})();

/* --- Compte Yumiane : popup, favoris, listes, donnees, marque --- */
(function () {
  "use strict";
  var ACCOUNT_KEY = "yumiane_account_v1";
  var SESSION_KEY = "yumiane_session_v1";
  var FAVORITES_KEY = "yumiane_favorites_v1";
  /* Catalogue de référence des favoris et des listes partagées.
     Sécurité XSS, 18 décembre 2026 : un lien de partage ne contient
     jamais de texte libre, seulement des identifiants présents ici.
     Tout identifiant inconnu est ignoré, et l'affichage se fait en
     textContent, jamais en innerHTML avec ces données. Quand une
     vraie fiche produit arrive, ajouter son identifiant stable ici
     et le même data-product-id sur sa carte. */
  var PRODUCT_CATALOG = {
    "produits-menstruels": { title: "Produits menstruels", url: "marketplace.html?rayon=produits-menstruels" },
    "bien-etre-solutions-tens": { title: "Bien-être & solutions TENS", url: "marketplace.html#produits-tens" },
    "selections-du-moment": { title: "Sélections du moment", url: "marketplace.html#selections" },
    "reeducation-perinee-electrostimulation": { title: "Rééducation périnée, électrostimulation", url: "marketplace.html?rayon=reeducation-perinee-electrostimulation" },
    "sexostimulation-ethique": { title: "Sexostimulation éthique thérapeutique", url: "marketplace.html?rayon=sexostimulation-ethique" },
    "complements-alimentaires-sains": { title: "Compléments alimentaires sains", url: "marketplace.html?rayon=complements-alimentaires-sains" }
  };
  var MAX_SHARED_PAYLOAD = 2000;
  var MAX_LISTS = 50;
  var MAX_ITEMS_PER_LIST = 100;
  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw || raw.length > 100000) { return fallback; }
      return JSON.parse(raw) || fallback;
    } catch (e) { return fallback; }
  }
  function write(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  function catalogId(value) {
    return (typeof value === "string" && /^[a-z0-9-]{1,80}$/.test(value) &&
      Object.prototype.hasOwnProperty.call(PRODUCT_CATALOG, value)) ? value : null;
  }
  function sanitizeItems(items) {
    var seen = {}, clean = [];
    if (!Array.isArray(items)) { return clean; }
    items.slice(0, MAX_ITEMS_PER_LIST).forEach(function (item) {
      var id = null;
      if (item && typeof item === "object") {
        id = catalogId(item.id);
        if (!id && typeof item.title === "string") {
          /* Anciens favoris locaux, titre et adresse : migration vers
             l'identifiant du catalogue, le reste est abandonné. */
          Object.keys(PRODUCT_CATALOG).forEach(function (key) {
            if (PRODUCT_CATALOG[key].title === item.title.trim()) { id = key; }
          });
        }
      } else {
        id = catalogId(item);
      }
      if (id && !seen[id]) { seen[id] = true; clean.push({ id: id }); }
    });
    return clean;
  }
  function favorites() {
    var data = read(FAVORITES_KEY, null);
    if (!data || !Array.isArray(data.lists) || !data.lists.length) {
      data = { lists: [{ id: "mes-favoris", name: "Mes favoris", items: [] }] };
    } else {
      data = { lists: data.lists.slice(0, MAX_LISTS).map(function (list, index) {
        var safeList = (list && typeof list === "object") ? list : {};
        var id = (typeof safeList.id === "string" && /^[a-z0-9-]{1,80}$/.test(safeList.id)) ? safeList.id : "liste-" + index;
        var name = (typeof safeList.name === "string" && safeList.name.trim()) ? safeList.name.trim().slice(0, 60) : "Mes favoris";
        return { id: id, name: name, items: sanitizeItems(safeList.items) };
      }) };
      if (!data.lists.length) { data.lists = [{ id: "mes-favoris", name: "Mes favoris", items: [] }]; }
    }
    write(FAVORITES_KEY, data);
    return data;
  }
  /* Mot de passe du compte local, 18 décembre 2026 : jamais gardé en
     clair, jamais en simple encodage, jamais en hachage rapide.
     Seule une empreinte PBKDF2-HMAC-SHA-256 calculée par WebCrypto
     est enregistrée sur l'appareil, avec un sel aléatoire propre à
     chaque compte et 600000 itérations. Anciens comptes : l'ancienne
     empreinte SHA-256 sans sel ne sert qu'une seule fois, à vérifier
     le mot de passe saisi à la connexion, puis elle est remplacée
     aussitôt par PBKDF2 et effacée. L'ancien repli fondé sur la seule
     longueur du mot de passe ne prouve rien : il est invalidé, la
     personne recrée son compte sur le même appareil et ses favoris,
     gardés à part, sont conservés. Sans WebCrypto, par exemple hors
     connexion sécurisée, on refuse plutôt que de retomber sur un
     procédé faible. Si un compte serveur arrive un jour, il reposera
     sur un service d'authentification éprouvé, pas sur un système
     maison, et les textes légaux seront mis à jour avant. */
  var PBKDF2_ITERATIONS = 600000;
  var PBKDF2_MAX_ITERATIONS = 2000000;
  function webCryptoAvailable() {
    return !!(window.crypto && crypto.subtle && crypto.getRandomValues && window.TextEncoder);
  }
  function bytesToHex(bytes) {
    return Array.prototype.map.call(bytes, function (b) { return b.toString(16).padStart(2, "0"); }).join("");
  }
  function hexToBytes(hex) {
    if (typeof hex !== "string" || !hex.length || hex.length % 2 || !/^[0-9a-f]+$/i.test(hex)) { return null; }
    var bytes = new Uint8Array(hex.length / 2);
    for (var i = 0; i < bytes.length; i++) { bytes[i] = parseInt(hex.substr(i * 2, 2), 16); }
    return bytes;
  }
  function constantTimeEqual(a, b) {
    if (!a || !b || a.length !== b.length) { return false; }
    var diff = 0;
    for (var i = 0; i < a.length; i++) { diff |= a[i] ^ b[i]; }
    return diff === 0;
  }
  function derivePbkdf2(password, saltBytes, iterations) {
    return crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]).then(function (key) {
      return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: saltBytes, iterations: iterations }, key, 256);
    }).then(function (bits) { return new Uint8Array(bits); });
  }
  function createPassVerifier(password) {
    var salt = new Uint8Array(32);
    crypto.getRandomValues(salt);
    return derivePbkdf2(password, salt, PBKDF2_ITERATIONS).then(function (hashBytes) {
      return { v: 2, algo: "PBKDF2-HMAC-SHA-256", iterations: PBKDF2_ITERATIONS, salt: bytesToHex(salt), hash: bytesToHex(hashBytes) };
    });
  }
  function validPassVerifier(verifier) {
    return !!(verifier && typeof verifier === "object" && verifier.v === 2 &&
      verifier.algo === "PBKDF2-HMAC-SHA-256" &&
      Number.isInteger(verifier.iterations) && verifier.iterations >= 1 &&
      verifier.iterations <= PBKDF2_MAX_ITERATIONS &&
      typeof verifier.salt === "string" && verifier.salt.length >= 32 && verifier.salt.length <= 128 &&
      hexToBytes(verifier.salt) &&
      typeof verifier.hash === "string" && verifier.hash.length === 64 && hexToBytes(verifier.hash));
  }
  function verifyPassword(account, password) {
    if (validPassVerifier(account.passVerifier)) {
      var verifier = account.passVerifier;
      return derivePbkdf2(password, hexToBytes(verifier.salt), verifier.iterations).then(function (hashBytes) {
        return { ok: constantTimeEqual(hashBytes, hexToBytes(verifier.hash)), needsUpgrade: verifier.iterations < PBKDF2_ITERATIONS };
      });
    }
    if (typeof account.passHash === "string" && /^[0-9a-f]{64}$/.test(account.passHash)) {
      /* Migration seulement : vérification unique de l'ancienne
         empreinte, immédiatement suivie d'un remplacement PBKDF2
         quand le mot de passe est le bon. */
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(password)).then(function (buf) {
        return { ok: constantTimeEqual(new Uint8Array(buf), hexToBytes(account.passHash)), needsUpgrade: true };
      });
    }
    if (typeof account.passHash === "string" && account.passHash.indexOf("local-") === 0) {
      return Promise.resolve({ ok: false, invalidLegacy: true });
    }
    return Promise.resolve({ ok: false, invalid: true });
  }
  var dialog = document.createElement("dialog");
  dialog.className = "auth-dialog";
  dialog.setAttribute("aria-labelledby", "auth-title");
  dialog.innerHTML =
    '<div class="auth-dialog__inner">' +
    '<button class="auth-dialog__close" type="button" aria-label="Fermer">×</button>' +
    '<p class="auth-dialog__kicker">Mon compte Yumiane</p><h2 id="auth-title">S’inscrire</h2>' +
    '<div class="auth-tabs" role="tablist"><button type="button" data-auth-tab="signup" aria-selected="true">S’inscrire</button><button type="button" data-auth-tab="login" aria-selected="false">Se connecter</button></div>' +
    '<form class="auth-form" id="auth-signup-form">' +
    '<label>Prénom <input name="name" autocomplete="given-name" required /></label>' +
    '<label>E-mail <input name="email" type="email" autocomplete="email" required /></label>' +
    '<label>Mot de passe <input name="password" type="password" autocomplete="new-password" minlength="8" required /></label>' +
    '<label class="account-check"><input type="checkbox" name="cgu" required /> <span>J’ai lu les <a href="cgu.html" target="_blank" rel="noopener">CGU</a> *</span></label>' +
    '<label class="account-check"><input type="checkbox" name="age15" required /> <span>J’ai 15 ans ou plus, ou j’ai l’accord d’un parent *</span></label>' +
    '<label class="account-check"><input type="checkbox" name="newsletter" /> <span>Je note sur cet appareil mon souhait de recevoir la newsletter Yumiane (préférence locale, sans envoi : l’inscription réelle se fait par le formulaire Brevo séparé, avec confirmation par e-mail).</span></label>' +
    '<label class="account-check"><input type="checkbox" name="productAlerts" /> <span>Je note sur cet appareil mon souhait d’alertes sur les produits référencés et mes favoris (préférence locale : les alertes par e-mail ne sont pas actives et aucun e-mail n’est envoyé).</span></label>' +
    '<p class="account-note">Compte uniquement sur cet appareil : le mot de passe sert seulement à l’ouvrir ici, il n’est jamais enregistré en clair, seule une empreinte renforcée (PBKDF2, sel aléatoire propre à votre compte, 600 000 itérations) est gardée sur cet appareil, il ne chiffre pas vos données et Yumiane ne peut pas le renvoyer. Les cases newsletter et alertes ci-dessus sont de simples préférences gardées sur cet appareil : elles ne sont transmises ni à Yumiane ni à Brevo et ne déclenchent aucun e-mail. Choisissez-en un que vous n’utilisez nulle part ailleurs. Aucune case pré-cochée. Droits RGPD : <a href="mailto:support@yumiane.com">support@yumiane.com</a>, <a href="confidentialite.html">confidentialité</a>.</p>' +
    '<button class="btn" type="submit">Créer mon compte</button></form>' +
    '<form class="auth-form" id="auth-login-form" hidden>' +
    '<label>E-mail <input name="email" type="email" autocomplete="email" required /></label>' +
    '<label>Mot de passe <input name="password" type="password" autocomplete="current-password" required /></label>' +
    '<button class="btn" type="submit">Se connecter</button></form>' +
    '<p id="auth-status" role="status" aria-live="polite"></p></div>';
  document.body.appendChild(dialog);
  function setTab(mode) {
    dialog.querySelectorAll("[data-auth-tab]").forEach(function (b) { b.setAttribute("aria-selected", String(b.getAttribute("data-auth-tab") === mode)); });
    dialog.querySelector("#auth-signup-form").hidden = mode !== "signup";
    dialog.querySelector("#auth-login-form").hidden = mode !== "login";
    dialog.querySelector("#auth-title").textContent = mode === "signup" ? "S’inscrire" : "Se connecter";
  }
  function openAuth(mode) { document.querySelectorAll(".nav-panel").forEach(function (panel) { panel.hidden = true; }); document.querySelectorAll("[data-nav-panel-btn]").forEach(function (btn) { btn.setAttribute("aria-expanded", "false"); }); var navLinks = document.getElementById("nav-links"); if (navLinks) { navLinks.classList.remove("open"); } var navToggle = document.querySelector(".nav-toggle"); if (navToggle) { navToggle.setAttribute("aria-expanded", "false"); } setTab(mode || "signup"); if (typeof dialog.showModal === "function") { dialog.showModal(); } else { dialog.setAttribute("open", ""); } }
  document.querySelectorAll("[data-auth-open]").forEach(function (btn) {
    btn.addEventListener("click", function () { openAuth(btn.getAttribute("data-auth-open")); });
  });
  dialog.querySelectorAll("[data-auth-tab]").forEach(function (btn) { btn.addEventListener("click", function () { setTab(btn.getAttribute("data-auth-tab")); }); });
  dialog.querySelector(".auth-dialog__close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) { dialog.close(); } });
  function authStatus(message) { dialog.querySelector("#auth-status").textContent = message; }
  dialog.querySelector("#auth-signup-form").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target;
    if (!webCryptoAvailable()) { authStatus("Votre navigateur ne permet pas de sécuriser le mot de passe sur cet appareil. Ouvrez Yumiane en connexion sécurisée (https), puis réessayez."); return; }
    var password = f.password.value;
    var name = f.name.value.trim();
    var email = f.email.value.trim().toLowerCase();
    var newsletter = f.newsletter.checked;
    var productAlerts = f.productAlerts.checked;
    var submitBtn = f.querySelector('[type="submit"]');
    f.password.value = "";
    if (submitBtn) { submitBtn.disabled = true; }
    authStatus("Sécurisation de votre mot de passe sur cet appareil, un instant...");
    createPassVerifier(password).then(function (passVerifier) {
      password = null;
      write(ACCOUNT_KEY, { name: name, email: email, passVerifier: passVerifier, newsletter: newsletter, productAlerts: productAlerts, createdAt: new Date().toISOString() });
      write(SESSION_KEY, { email: email });
      authStatus("Compte créé sur cet appareil. Bienvenue sur Yumiane."); renderAccount();
      setTimeout(function () { dialog.close(); }, 700);
    }).catch(function () {
      password = null;
      authStatus("La création du compte a échoué sur cet appareil. Réessayez dans un navigateur à jour, en connexion sécurisée.");
    }).then(function () { if (submitBtn) { submitBtn.disabled = false; } });
  });
  dialog.querySelector("#auth-login-form").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target; var account = read(ACCOUNT_KEY, null);
    if (!account) { authStatus("Aucun compte sur cet appareil. Créez d’abord votre compte."); setTab("signup"); return; }
    if (account.email !== f.email.value.trim().toLowerCase()) { authStatus("E-mail ou mot de passe incorrect."); return; }
    if (!webCryptoAvailable()) { authStatus("Votre navigateur ne permet pas de vérifier le mot de passe en sécurité sur cet appareil. Ouvrez Yumiane en connexion sécurisée (https), puis réessayez."); return; }
    var password = f.password.value;
    var submitBtn = f.querySelector('[type="submit"]');
    f.password.value = "";
    if (submitBtn) { submitBtn.disabled = true; }
    authStatus("Vérification de votre mot de passe sur cet appareil, un instant...");
    function finishLogin() {
      password = null;
      write(SESSION_KEY, { email: account.email }); authStatus("Vous êtes connectée."); renderAccount();
      setTimeout(function () { dialog.close(); }, 500);
    }
    verifyPassword(account, password).then(function (result) {
      if (result.invalidLegacy) {
        password = null;
        var signupForm = dialog.querySelector("#auth-signup-form");
        if (signupForm) {
          if (account.name) { signupForm.name.value = account.name; }
          if (account.email) { signupForm.email.value = account.email; }
        }
        setTab("signup");
        authStatus("Cet ancien compte utilisait une protection trop faible et ne peut plus être ouvert. Recréez votre compte sur cet appareil, avec le même e-mail si vous le souhaitez : vos favoris et vos listes, gardés à part, seront conservés.");
        return null;
      }
      if (!result.ok) { password = null; authStatus("E-mail ou mot de passe incorrect."); return null; }
      if (result.needsUpgrade || account.passHash) {
        /* Migration : nouvelle empreinte PBKDF2 avec sel neuf, puis
           effacement de toute ancienne empreinte du compte. */
        return createPassVerifier(password).then(function (passVerifier) {
          account.passVerifier = passVerifier;
          delete account.passHash;
          write(ACCOUNT_KEY, account);
          finishLogin();
        });
      }
      finishLogin();
      return null;
    }).catch(function () {
      password = null;
      authStatus("La vérification a échoué sur cet appareil. Réessayez dans un navigateur à jour, en connexion sécurisée.");
    }).then(function () { if (submitBtn) { submitBtn.disabled = false; } });
  });

  /* Favoris depuis les cartes produits */
  document.querySelectorAll(".mini-card").forEach(function (card) {
    var productId = catalogId(card.getAttribute("data-product-id"));
    if (!productId || card.querySelector(".favorite-add-btn")) { return; }
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "favorite-add-btn"; btn.textContent = "♡ Ajouter aux favoris";
    btn.addEventListener("click", function () {
      var data = favorites();
      var choices = data.lists.map(function (l, i) { return (i + 1) + ". " + l.name; }).join("\n");
      var answer = window.prompt("Dans quelle liste ?\n" + choices + "\n\nOu écrivez le nom d’une nouvelle liste.", "1");
      if (!answer) { return; }
      var list = data.lists[parseInt(answer, 10) - 1];
      if (!list) { list = { id: "liste-" + Date.now(), name: answer.trim().slice(0, 60), items: [] }; data.lists.push(list); }
      if (!list.items.some(function (i) { return i.id === productId; })) { list.items.push({ id: productId }); }
      write(FAVORITES_KEY, data); btn.textContent = "♥ Dans " + list.name;
    });
    card.appendChild(btn);
  });

  function shareList(list) {
    if (!list) { return; }
    /* Le lien ne contient que des identifiants du catalogue, aucun
       nom de liste, aucun titre, aucune adresse en texte libre.
       Ces identifiants sont placés après le signe # dans l'adresse :
       la partie après le # n'est jamais envoyée aux serveurs de
       GitHub, contrairement à un paramètre d'URL après le signe ?,
       qui partirait vers le serveur. Seule la personne qui possède
       le lien peut donc lire la liste, dans son navigateur. */
    var ids = sanitizeItems(list.items).map(function (item) { return item.id; });
    if (!ids.length) {
      window.alert("Cette liste ne contient encore aucun produit du catalogue Yumiane à partager.");
      return;
    }
    var payload = btoa(JSON.stringify({ v: 2, ids: ids }));
    if (payload.length > MAX_SHARED_PAYLOAD) {
      window.alert("Cette liste est trop longue pour être partagée par lien.");
      return;
    }
    var url = window.location.origin + window.location.pathname.replace(/[^/]*$/, "") + "mon-compte.html#liste-partagee=" + payload;
    if (navigator.share) { navigator.share({ title: "Liste Yumiane", text: "Ma liste Yumiane", url: url }); return; }
    if (navigator.clipboard) { navigator.clipboard.writeText(url); }
    window.prompt("Le lien contient les identifiants des produits de la liste : toute personne qui le possède peut la lire. Une liste peut en dire long sur votre santé, ne la partagez qu’avec des personnes de confiance. Copiez le lien :", url);
  }
  function renderFavorites() {
    var box = document.getElementById("favorite-lists"); if (!box) { return; }
    var data = favorites();
    /* Affichage construit en DOM et textContent uniquement : aucun
       nom de liste ni produit ne passe par innerHTML. */
    box.textContent = "";
    data.lists.forEach(function (list) {
      var article = document.createElement("article");
      article.className = "favorite-list";
      var heading = document.createElement("h3");
      heading.textContent = list.name;
      article.appendChild(heading);
      if (list.items.length) {
        var ul = document.createElement("ul");
        list.items.forEach(function (item, i) {
          var product = PRODUCT_CATALOG[item.id];
          if (!product) { return; }
          var li = document.createElement("li");
          var link = document.createElement("a");
          link.href = product.url;
          link.textContent = product.title;
          var remove = document.createElement("button");
          remove.className = "favorite-remove";
          remove.type = "button";
          remove.textContent = "Retirer";
          remove.setAttribute("data-remove-item", list.id + ":" + i);
          li.appendChild(link);
          li.appendChild(remove);
          ul.appendChild(li);
        });
        article.appendChild(ul);
      } else {
        var empty = document.createElement("p");
        empty.textContent = "Aucun favori pour l’instant. Ajoutez-en depuis la page Produits.";
        article.appendChild(empty);
      }
      var row = document.createElement("div");
      row.className = "links-row";
      [["data-share-list", "Partager la liste"], ["data-rename-list", "Renommer"], ["data-delete-list", "Supprimer la liste"]].forEach(function (action) {
        var button = document.createElement("button");
        button.className = "btn btn-secondary";
        button.type = "button";
        button.textContent = action[1];
        button.setAttribute(action[0], list.id);
        row.appendChild(button);
      });
      article.appendChild(row);
      box.appendChild(article);
    });
    box.querySelectorAll("[data-share-list]").forEach(function (b) { b.addEventListener("click", function () { shareList(favorites().lists.find(function (l) { return l.id === b.getAttribute("data-share-list"); })); }); });
    box.querySelectorAll("[data-rename-list]").forEach(function (b) { b.addEventListener("click", function () {
      var data2 = favorites(); var list = data2.lists.find(function (l) { return l.id === b.getAttribute("data-rename-list"); });
      var name = window.prompt("Nouveau nom de la liste :", list.name); if (name) { list.name = name.trim().slice(0, 60); write(FAVORITES_KEY, data2); renderFavorites(); }
    }); });
    box.querySelectorAll("[data-delete-list]").forEach(function (b) { b.addEventListener("click", function () {
      if (!window.confirm("Supprimer cette liste de favoris ?")) { return; }
      var data2 = favorites(); data2.lists = data2.lists.filter(function (l) { return l.id !== b.getAttribute("data-delete-list"); });
      if (!data2.lists.length) { data2.lists = [{ id: "mes-favoris", name: "Mes favoris", items: [] }]; }
      write(FAVORITES_KEY, data2); renderFavorites();
    }); });
    box.querySelectorAll("[data-remove-item]").forEach(function (b) { b.addEventListener("click", function () {
      var parts = b.getAttribute("data-remove-item").split(":"); var data2 = favorites();
      var list = data2.lists.find(function (l) { return l.id === parts[0]; }); if (list) { list.items.splice(Number(parts[1]), 1); }
      write(FAVORITES_KEY, data2); renderFavorites();
    }); });
  }
  function renderAccount() {
    var status = document.getElementById("account-session-status"); if (!status) { return; }
    var account = read(ACCOUNT_KEY, null); var session = read(SESSION_KEY, null);
    var logout = document.getElementById("account-logout");
    if (account && session && session.email === account.email) {
      status.textContent = "Connectée : " + account.name + " (" + account.email + "). Vos favoris et vos choix sont sur cet appareil.";
      if (logout) { logout.hidden = false; }
    } else {
      status.textContent = "Connectez-vous ou créez votre compte pour retrouver vos favoris sur cet appareil.";
      if (logout) { logout.hidden = true; }
    }
    var nl = document.getElementById("pref-newsletter"); var alerts = document.getElementById("pref-product-alerts");
    if (account && nl && alerts) { nl.checked = !!account.newsletter; alerts.checked = !!account.productAlerts; }
    renderFavorites();
  }
  var listForm = document.getElementById("favorite-list-form");
  if (listForm) { listForm.addEventListener("submit", function (e) {
    e.preventDefault(); var name = document.getElementById("favorite-list-name").value.trim(); if (!name) { return; }
    var data = favorites(); data.lists.push({ id: "liste-" + Date.now(), name: name.slice(0, 60), items: [] });
    write(FAVORITES_KEY, data); listForm.reset(); document.getElementById("favorites-status").textContent = "Liste créée : " + name; renderFavorites();
  }); }
  /* Refus de l'ancien format en paramètre d'URL : un paramètre
     nommé liste-partagee, placé après le signe ?, serait envoyé
     aux serveurs de GitHub, donc il n'est jamais importé. On le retire de l'adresse en gardant
     les autres paramètres éventuels. L'import se fait uniquement
     depuis le fragment après le #, qui n'est jamais envoyé aux
     serveurs de GitHub. */
  var cleanedSearch = window.location.search;
  try {
    var searchParams = new URLSearchParams(window.location.search);
    if (searchParams.has("liste-partagee")) {
      searchParams.delete("liste-partagee");
      var remainingSearch = searchParams.toString();
      cleanedSearch = remainingSearch ? "?" + remainingSearch : "";
      history.replaceState(null, "", window.location.pathname + cleanedSearch + window.location.hash);
    }
  } catch (e) {}
  if (window.location.hash.indexOf("#liste-partagee=") === 0) {
    try {
      var payloadShared = window.location.hash.slice(16);
      /* Longueur limitée avant décodage et JSON.parse en try/catch.
         Format accepté : {"v":2,"ids":[...]} avec des identifiants
         du catalogue seulement. L'ancien format en texte libre est
         refusé, il ne peut plus entrer dans le stockage local. */
      if (payloadShared.length <= MAX_SHARED_PAYLOAD && /^[A-Za-z0-9+/=]+$/.test(payloadShared)) {
        var decodedShared = atob(payloadShared);
        if (decodedShared.length <= MAX_SHARED_PAYLOAD) {
          var shared = JSON.parse(decodedShared);
          if (shared && shared.v === 2 && Array.isArray(shared.ids)) {
            var sharedItems = sanitizeItems(shared.ids.map(function (id) { return { id: id }; }));
            if (sharedItems.length) {
              var dataShared = favorites();
              dataShared.lists.push({ id: "partagee-" + Date.now(), name: "Liste partagée", items: sharedItems });
              write(FAVORITES_KEY, dataShared);
            }
          }
        }
      }
    } catch (e) {}
    history.replaceState(null, "", window.location.pathname + cleanedSearch);
  }
  var prefForm = document.getElementById("account-preferences-form");
  if (prefForm) { prefForm.addEventListener("submit", function (e) {
    e.preventDefault(); var account = read(ACCOUNT_KEY, null);
    if (!account) { document.getElementById("preferences-status").textContent = "Créez ou connectez votre compte avant d’enregistrer vos choix."; openAuth("signup"); return; }
    if ((document.getElementById("pref-newsletter").checked || document.getElementById("pref-product-alerts").checked) && !document.getElementById("pref-age15").checked) { document.getElementById("preferences-status").textContent = "Cochez la case 15 ans ou accord d’un parent pour enregistrer ces préférences d’envoi."; return; }
    account.newsletter = document.getElementById("pref-newsletter").checked;
    account.productAlerts = document.getElementById("pref-product-alerts").checked;
    write(ACCOUNT_KEY, account);
    document.getElementById("preferences-status").textContent = "Préférences locales enregistrées sur cet appareil. Newsletter souhaitée : " + (account.newsletter ? "oui" : "non") + ". Alertes produit souhaitées : " + (account.productAlerts ? "oui" : "non") + ". Aucun e-mail n’est envoyé et rien n’est transmis à Brevo par ces cases : l’inscription réelle à la newsletter se fait par le formulaire Brevo séparé, et les alertes par e-mail ne sont pas actives.";
  }); }
  var logoutBtn = document.getElementById("account-logout");
  if (logoutBtn) { logoutBtn.addEventListener("click", function () { localStorage.removeItem(SESSION_KEY); renderAccount(); }); }
  var exportBtn = document.getElementById("account-export");
  if (exportBtn) { exportBtn.addEventListener("click", function () {
    /* Export sans l'empreinte du mot de passe : elle ne sert qu'à
       ouvrir le compte sur cet appareil et n'a rien à faire dans un
       fichier que l'on peut partager ou perdre. */
    var accountExport = read(ACCOUNT_KEY, null);
    if (accountExport && typeof accountExport === "object") {
      var cleanAccount = {};
      Object.keys(accountExport).forEach(function (key) {
        if (key !== "passHash" && key !== "passVerifier") { cleanAccount[key] = accountExport[key]; }
      });
      accountExport = cleanAccount;
    }
    var blob = new Blob([JSON.stringify({ compte: accountExport, favoris: favorites() }, null, 2)], { type: "application/json" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "yumiane-mes-donnees.json"; a.click(); URL.revokeObjectURL(a.href);
  }); }
  var eraseBtn = document.getElementById("account-erase-data");
  if (eraseBtn) { eraseBtn.addEventListener("click", function () {
    if (!window.confirm("Effacer vos favoris, vos listes et vos choix sur cet appareil ?")) { return; }
    localStorage.removeItem(FAVORITES_KEY); var account = read(ACCOUNT_KEY, null);
    if (account) { account.newsletter = false; account.productAlerts = false; write(ACCOUNT_KEY, account); }
    document.getElementById("account-danger-status").textContent = "Données locales effacées : favoris, listes et préférences locales. Cela ne désinscrit pas d’une newsletter Brevo déjà confirmée par e-mail."; renderAccount();
  }); }
  var deleteBtn = document.getElementById("account-delete");
  if (deleteBtn) { deleteBtn.addEventListener("click", function () {
    if (!window.confirm("Supprimer définitivement votre compte Yumiane sur cet appareil, avec vos favoris et vos données locales ?")) { return; }
    localStorage.removeItem(ACCOUNT_KEY); localStorage.removeItem(SESSION_KEY); localStorage.removeItem(FAVORITES_KEY);
    document.getElementById("account-danger-status").textContent = "Compte supprimé sur cet appareil. Cela ne supprime pas une inscription Brevo déjà confirmée par e-mail : désinscrivez-vous par le lien présent dans chaque e-mail ou écrivez à support@yumiane.com.";
    renderAccount();
  }); }
  renderAccount();

  var brandForm = document.getElementById("brand-form");
  if (brandForm) { brandForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!brandForm.checkValidity()) { brandForm.reportValidity(); return; }
    var lines = ["Proposition de marque Yumiane", ""];
    new FormData(brandForm).forEach(function (value, key) { lines.push(key + " : " + value); });
    var subject = encodeURIComponent("Proposition de marque Yumiane : " + brandForm.marque.value);
    var body = encodeURIComponent(lines.join("\n"));
    document.getElementById("brand-form-status").textContent = "Votre dossier est prêt : vérifiez l’e-mail dans votre messagerie avant de l’envoyer à contact@yumiane.com.";
    window.location.href = "mailto:contact@yumiane.com?subject=" + subject + "&body=" + body;
  }); }
})();

/* ===== Pop-up cookies Yumiane : aucun traceur non essentiel avant choix =====
   Tout accepter, Tout refuser et Personnaliser au même niveau.
   Le choix est gardé 6 mois dans le stockage local, traceur strictement
   nécessaire. Choix assumé le 18 décembre 2026 : le bandeau est gardé
   pour l'avenir, car une mesure d'audience est prévue, alors qu'aucun
   outil non essentiel n'est installé à ce jour. Tout accepter ne
   déclenche donc rien aujourd'hui : il enregistre seulement l'accord.
   Le bandeau pilote vraiment les futurs outils, de deux façons.
   1. Tout futur outil s'enregistre avec
      window.YumianeCookies.register(categorie, fonction), categorie
      valant audience, affiliation ou tiers. La fonction ne s'exécute
      que si l'accord de cette catégorie est donné, jamais avant, et
      une seule fois. Si l'accord est retiré, l'outil déjà chargé ne
      peut pas être déchargé de la page, mais il reçoit l'événement
      yumiane:consent et doit cesser tout dépôt, et il ne se chargera
      plus aux visites suivantes.
   2. Tout contenu tiers en attente porte data-consent-category et
      data-consent-src : son adresse n'est posée qu'après accord de sa
      catégorie, et elle est retirée si l'accord est retiré.
   Quand un premier outil ou une nouvelle finalité arrivera, augmenter
   VERSION ci-dessous : l'ancien choix devient invalide et le
   consentement est redemandé avant tout chargement. */
(function () {
  "use strict";
  var KEY = "yumiane_cookie_consent_v1";
  var VERSION = 1;
  var MAX_AGE = 6 * 30 * 24 * 60 * 60 * 1000;

  function readChoice() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) { return null; }
      var data = JSON.parse(raw);
      if (!data || data.version !== VERSION || !data.date) { return null; }
      if (Date.now() - new Date(data.date).getTime() > MAX_AGE) { return null; }
      return data;
    } catch (e) { return null; }
  }
  function saveChoice(choices) {
    var data = {
      version: VERSION,
      date: new Date().toISOString(),
      essentiels: true,
      audience: !!choices.audience,
      affiliation: !!choices.affiliation,
      tiers: !!choices.tiers
    };
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    document.dispatchEvent(new CustomEvent("yumiane:consent", { detail: data }));
    applyConsent(data);
    return data;
  }

  /* Pilotage des futurs outils : rien ne se charge avant l'accord de
     sa catégorie, et le retrait bloque les chargements suivants. */
  var CATEGORIES = ["audience", "affiliation", "tiers"];
  var pendingTools = { audience: [], affiliation: [], tiers: [] };
  function hasConsent(category) {
    var choice = readChoice();
    return !!(choice && choice[category]);
  }
  function runTool(tool) {
    if (tool.done) { return; }
    tool.done = true;
    try { tool.load(); } catch (e) {}
  }
  function applyConsent(choice) {
    if (!choice) { return; }
    CATEGORIES.forEach(function (category) {
      if (choice[category]) {
        pendingTools[category].forEach(runTool);
      }
      document.querySelectorAll('[data-consent-category="' + category + '"][data-consent-src]').forEach(function (el) {
        if (choice[category]) {
          if (!el.getAttribute("src")) { el.setAttribute("src", el.getAttribute("data-consent-src")); }
        } else if (el.getAttribute("src")) {
          el.removeAttribute("src");
        }
      });
    });
  }
  function registerTool(category, load) {
    if (CATEGORIES.indexOf(category) === -1 || typeof load !== "function") { return; }
    var tool = { load: load, done: false };
    pendingTools[category].push(tool);
    if (hasConsent(category)) { runTool(tool); }
  }


  /* Styles du pop-up cookies, injectés par le script pour couvrir aussi
     les pages sans style.css, comme resultat-profil-a.html. */
  var style = document.createElement("style");
  style.textContent =
    ".cookie-overlay{position:fixed;inset:0;z-index:10000;background:rgba(17,24,39,.55);display:flex;align-items:center;justify-content:center;padding:1rem;overflow-y:auto}" +
    ".cookie-popup{background:#FFFFFF;color:#111827;border-radius:1.5rem;max-width:620px;width:100%;padding:clamp(1.4rem,4vw,2.2rem);box-shadow:0 24px 60px rgba(17,24,39,.35);font-family:Nunito,system-ui,sans-serif;max-height:calc(100vh - 2rem);overflow-y:auto}" +
    ".cookie-kicker{color:#D6006D;font-weight:900;text-transform:uppercase;letter-spacing:.08em;font-size:.8rem;margin:0 0 .4rem}" +
    ".cookie-popup h2{margin:0 0 .8rem;font-size:clamp(1.5rem,4vw,2rem);line-height:1.15;color:#111827}" +
    ".cookie-popup p{line-height:1.55;margin:.6rem 0}" +
    ".cookie-popup a{color:#D6006D;font-weight:800}" +
    ".cookie-settings{display:grid;gap:.7rem;margin:1rem 0}" +
    ".cookie-row{display:flex;justify-content:space-between;gap:1rem;align-items:flex-start;border:1px solid #E5E7EB;border-radius:1rem;padding:.9rem 1rem;background:#F8FAFC;cursor:pointer}" +
    ".cookie-row small{display:block;color:#64748B;line-height:1.45;margin-top:.25rem}" +
    ".cookie-row input{width:1.4rem;height:1.4rem;flex:0 0 auto;accent-color:#FF2E88;margin-top:.2rem}" +
    ".cookie-actions{display:grid;gap:.6rem;margin-top:1.1rem}" +
    ".cookie-btn{width:100%;padding:.95rem 1rem;border-radius:999px;border:2px solid #111827;background:#FFFFFF;color:#111827;font-weight:900;font-size:1rem;cursor:pointer;font-family:inherit}" +
    ".cookie-btn:hover,.cookie-btn:focus-visible{outline:3px solid #FFE4F1;outline-offset:2px}" +
    ".cookie-btn--accept{background:#FF2E88;border-color:#FF2E88;color:#FFFFFF}" +
    ".cookie-btn--accept:hover{background:#FF1577}" +
    ".cookie-note{color:#64748B;font-size:.88rem;text-align:center}" +
    ".footer-cookie-btn{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}" +
    "@media (min-width:640px){.cookie-actions{grid-template-columns:1fr 1fr 1fr}.cookie-btn--accept[data-cookie-action=save]{grid-column:1/-1}}";
  document.head.appendChild(style);

  var overlay = null;
  function close() {
    if (overlay) { overlay.remove(); overlay = null; }
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) {
    if (e.key === "Escape" && readChoice()) { close(); }
  }

  function open(personalize) {
    close();
    var current = readChoice() || { audience: false, affiliation: false, tiers: false };
    overlay = document.createElement("div");
    overlay.className = "cookie-overlay";
    overlay.innerHTML =
      '<div class="cookie-popup" role="dialog" aria-modal="true" aria-labelledby="cookie-title">' +
        '<p class="cookie-kicker">Yumiane trie, vous décidez</p>' +
        '<h2 id="cookie-title">Nous respectons votre vie privée</h2>' +
        '<p>Yumiane utilise des traceurs strictement nécessaires au fonctionnement du site, par exemple pour mémoriser ce choix, votre compte local et vos favoris. Les trois catégories ci-dessous sont prévues pour l’avenir : aujourd’hui, aucun outil de mesure d’audience, de publicité ou de contenu tiers n’est installé sur Yumiane, donc Tout accepter ne déclenche aucun outil pour le moment, il enregistre seulement votre accord. Quand un outil arrivera, il ne se chargera qu’avec l’accord de sa catégorie, et votre consentement vous sera redemandé avant son premier chargement.</p>' +
        '<p>Vous pouvez tout accepter, tout refuser ou personnaliser, avec la même simplicité. Refuser ne bloque pas le site. Détail dans la <a href="confidentialite.html">politique de confidentialité</a> et les <a href="cgu.html">CGU</a>.</p>' +
        '<div class="cookie-settings" hidden>' +
          '<label class="cookie-row"><span><strong>Strictement nécessaires</strong><small>Choix cookies, compte local, favoris, session de résultat. Toujours actifs, car le site ne peut pas fonctionner sans eux.</small></span><input type="checkbox" checked disabled aria-label="Strictement nécessaires, toujours actifs" /></label>' +
          '<label class="cookie-row"><span><strong>Mesure d’audience</strong><small>Comprendre quelles pages sont consultées pour améliorer Yumiane. Aucun outil installé à ce jour.</small></span><input type="checkbox" data-cookie-choice="audience" /></label>' +
          '<label class="cookie-row"><span><strong>Affiliation et publicité</strong><small>Attribuer un achat à un lien partenaire. Aucun cookie publicitaire déposé par Yumiane à ce jour.</small></span><input type="checkbox" data-cookie-choice="affiliation" /></label>' +
          '<label class="cookie-row"><span><strong>Contenus et réseaux tiers</strong><small>Vidéos, cartes ou boutons de partage tiers. Rien de ce type n’est chargé avant votre accord.</small></span><input type="checkbox" data-cookie-choice="tiers" /></label>' +
        '</div>' +
        '<div class="cookie-actions">' +
          '<button type="button" class="cookie-btn cookie-btn--accept" data-cookie-action="accept">Tout accepter</button>' +
          '<button type="button" class="cookie-btn" data-cookie-action="refuse">Tout refuser</button>' +
          '<button type="button" class="cookie-btn" data-cookie-action="personalize">Personnaliser</button>' +
          '<button type="button" class="cookie-btn cookie-btn--accept" data-cookie-action="save" hidden>Enregistrer mes choix</button>' +
        '</div>' +
        '<p class="cookie-note">Votre choix est gardé 6 mois sur cet appareil. Vous pourrez le changer à tout moment par le lien Cookies en bas de chaque page.</p>' +
      '</div>';
    document.body.appendChild(overlay);
    document.addEventListener("keydown", onKey);

    var settings = overlay.querySelector(".cookie-settings");
    var saveBtn = overlay.querySelector('[data-cookie-action="save"]');
    var personalizeBtn = overlay.querySelector('[data-cookie-action="personalize"]');
    ["audience", "affiliation", "tiers"].forEach(function (name) {
      overlay.querySelector('[data-cookie-choice="' + name + '"]').checked = !!current[name];
    });
    function showSettings() {
      settings.hidden = false;
      saveBtn.hidden = false;
      personalizeBtn.hidden = true;
    }
    if (personalize) { showSettings(); }

    overlay.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cookie-action]");
      if (!btn) { return; }
      var action = btn.getAttribute("data-cookie-action");
      if (action === "accept") { saveChoice({ audience: true, affiliation: true, tiers: true }); close(); }
      if (action === "refuse") { saveChoice({ audience: false, affiliation: false, tiers: false }); close(); }
      if (action === "personalize") { showSettings(); }
      if (action === "save") {
        saveChoice({
          audience: overlay.querySelector('[data-cookie-choice="audience"]').checked,
          affiliation: overlay.querySelector('[data-cookie-choice="affiliation"]').checked,
          tiers: overlay.querySelector('[data-cookie-choice="tiers"]').checked
        });
        close();
      }
    });
    var first = overlay.querySelector('[data-cookie-action="accept"]');
    if (first) { first.focus(); }
  }

  window.YumianeCookies = {
    get: readChoice,
    has: hasConsent,
    register: registerTool,
    open: function () { open(true); },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} open(false); }
  };

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-cookie-settings]");
    if (trigger) { e.preventDefault(); open(true); }
  });

  var existingChoice = readChoice();
  if (existingChoice) { applyConsent(existingChoice); } else { open(false); }
})();

/* Liens affiliés : mention et attributs imposés (point 6, transparence).
   Tout lien marqué data-affiliate ou class="lien-affilie" reçoit
   rel="sponsored nofollow noopener" et la mention visible « Lien affilié ». */
(function () {
  function markAffiliateLinks(scope) {
    (scope || document).querySelectorAll('a[data-affiliate], a.lien-affilie').forEach(function (a) {
      a.setAttribute('rel', 'sponsored nofollow noopener');
      if (!a.getAttribute('target')) a.setAttribute('target', '_blank');
      if (!a.querySelector('.lien-affilie__mention')) {
        var tag = document.createElement('span');
        tag.className = 'lien-affilie__mention';
        tag.textContent = ' Lien affilié';
        a.appendChild(tag);
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { markAffiliateLinks(document); });
  } else { markAffiliateLinks(document); }
})();
