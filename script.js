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
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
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
  document.addEventListener("click", function () { closePanels(null); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closePanels(null); }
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
