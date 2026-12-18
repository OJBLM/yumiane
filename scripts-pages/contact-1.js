/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
    (function () {
      var form = document.getElementById("contact-form");
      var status = document.getElementById("contact-status");
      if (!form) return;
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        var data = new FormData(form);
        var prenom = String(data.get("prenom") || "").trim();
        var email = String(data.get("email") || "").trim();
        var sujet = String(data.get("sujet") || "").trim();
        var message = String(data.get("message") || "").trim();
        var publication = data.get("consentement_publication") ? "oui, Yumiane peut me recontacter au sujet d’une éventuelle publication, sans rien publier sans mon accord écrit, explicite et distinct" : "non";
        var subject = "Yumiane, " + sujet;
        var body = [
          "Prénom : " + prenom,
          "Adresse e-mail : " + email,
          "Sujet : " + sujet,
          "",
          "Message :",
          message,
          "",
          "Consentement traitement : je consens expressément à ce que Yumiane lise mon message, y compris les informations de santé qu’il peut contenir, uniquement pour traiter ma demande et me répondre.",
          "Accord pour être recontactée au sujet d’une publication : " + publication + ".",
          "CGU : j’ai lu les CGU de Yumiane."
        ].join("\n");
        status.textContent = "Votre messagerie va s’ouvrir avec le message préparé. Vérifiez-le, puis cliquez sur Envoyer dans votre messagerie.";
        window.location.href = "mailto:contact@yumiane.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      });
    })();
  