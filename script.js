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
