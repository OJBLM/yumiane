/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
    (function () {
      var QUESTIONS = [{"q": "À quel moment de la journée l'envie de sucré se fait-elle sentir le plus souvent ?", "a": [{"t": "En fin de journée, après un repas léger ou quand j'ai sauté un repas", "p": {"glycemie": 3, "fatigue_cycle": 1}}, {"t": "En fin de journée ou le soir quand la pression retombe ou que je stresse", "p": {"emotionnel": 3, "glycemie": 1}}, {"t": "Après une nuit courte ou pendant certaines phases de mon cycle", "p": {"fatigue_cycle": 3, "glycemie": 1}}, {"t": "Ponctuellement, sans horaire fixe ni urgence", "p": {"equilibre": 3}}]}, {"q": "Quand l'envie de sucre arrive, quel est ton état physique immédiat ?", "a": [{"t": "J'ai le ventre vide, un coup de barre ou la tête qui tourne un peu", "p": {"glycemie": 3}}, {"t": "Je suis tendue, agacée ou mentalement saturée, même sans vraie faim", "p": {"emotionnel": 3}}, {"t": "Je suis épuisée physiquement ou en période prémenstruelle", "p": {"fatigue_cycle": 3}}, {"t": "Je n'ai pas de gêne particulière, j'ai juste envie de quelque chose de bon", "p": {"equilibre": 3}}]}, {"q": "Que se passe-t-il 1 à 2 heures après avoir mangé du sucre ?", "a": [{"t": "Un nouveau coup de pompe ou une envie de re-manger sucré", "p": {"glycemie": 3}}, {"t": "L'émotion revient dès que la pause est finie, parfois avec un peu de culpabilité", "p": {"emotionnel": 2, "glycemie": 1}}, {"t": "Je reste fatiguée si le manque de sommeil ou le cycle est en cause", "p": {"fatigue_cycle": 2, "glycemie": 1}}, {"t": "Rien de particulier, je passe à autre chose naturellement", "p": {"equilibre": 3}}]}, {"q": "Quel rôle joue le sucre dans tes journées tendues ou chargées ?", "a": [{"t": "Il me sert de « coup de boost » rapide quand j'enchaîne sans vraie pause", "p": {"glycemie": 2, "emotionnel": 1}}, {"t": "Il me sert d'apaisement ou de récompense pour décompresser", "p": {"emotionnel": 3}}, {"t": "Quand je suis trop fatiguée, je pioche plus facilement dans le sucré pour tenir", "p": {"fatigue_cycle": 2, "emotionnel": 1}}, {"t": "Pas de rôle particulier, je gère autrement", "p": {"equilibre": 3}}]}, {"q": "Comment évoluent tes envies de sucre selon ton sommeil et ton cycle ?", "a": [{"t": "Elles sont surtout liées à la régularité de mes repas", "p": {"glycemie": 3}}, {"t": "Elles varient surtout selon mon niveau de stress ou d'énervement", "p": {"emotionnel": 3}}, {"t": "Elles explosent après une mauvaise nuit ou avant mes règles", "p": {"fatigue_cycle": 3}}, {"t": "Elles sont stables et prévisibles", "p": {"equilibre": 3}}]}, {"q": "As-tu déjà vécu des épisodes où tu manges du sucre (ou de la nourriture) en grande quantité sans réussir à t'arrêter ?", "a": [{"t": "Jamais, je m'arrête quand j'ai assez mangé", "p": {"equilibre": 2}}, {"t": "Rarement, juste quand j'ai trop faim ou que j'ai sauté un repas", "p": {"glycemie": 2, "tca": 1}}, {"t": "Parfois sous l'effet d'une grosse fatigue ou d'un stress ponctuel", "p": {"emotionnel": 2, "fatigue_cycle": 1, "tca": 2}}, {"t": "Oui, de façon répétée avec un sentiment de perte de contrôle ou de détresse", "p": {"tca": 5, "emotionnel": 2}}]}, {"q": "Quel est ton rapport à la restriction et à la culpabilité autour du sucre ?", "a": [{"t": "Je n'interdis pas le sucre, je fais juste attention à ne pas manger que ça", "p": {"equilibre": 2, "glycemie": 1}}, {"t": "Je peux me faire plaisir, mais je sens parfois que ça compense une émotion", "p": {"emotionnel": 2}}, {"t": "J'alterne entre moments où je me contrôle strictement et moments où je craque", "p": {"tca": 4, "glycemie": 1}}, {"t": "La nourriture, le sucre ou la peur de perdre le contrôle prennent beaucoup de place dans ma tête", "p": {"tca": 5, "emotionnel": 2}}]}, {"q": "Si tu devais résumer ce qui déclenche le plus souvent ton envie de sucre :", "a": [{"t": "Un manque de carburant ou des repas irréguliers", "p": {"glycemie": 3}}, {"t": "Un besoin de souffler ou d'apaiser une tension", "p": {"emotionnel": 3}}, {"t": "La fatigue, le sommeil ou le cycle hormonal", "p": {"fatigue_cycle": 3}}, {"t": "Une simple gourmandise occasionnelle", "p": {"equilibre": 3}}]}];
      var POIDS = { glycemie: 1.15, emotionnel: 1.10, fatigue_cycle: 1.15, equilibre: 1.00, tca: 1.25 };
      var LABELS = { glycemie: "Glycémie", emotionnel: "Émotionnel", fatigue_cycle: "Fatigue & Cycle", equilibre: "Équilibre" };
      var popup = document.getElementById("test-sucre-popup");
      var stepEl = popup.querySelector("[data-sucre-step]");
      var questionEl = popup.querySelector("[data-sucre-question]");
      var answersEl = popup.querySelector("[data-sucre-answers]");
      var resultEl = popup.querySelector("[data-sucre-result]");
      var index = 0;
      var scores = {};
      function reset() { scores = { glycemie: 0, emotionnel: 0, fatigue_cycle: 0, equilibre: 0, tca: 0 }; index = 0; }
      function render() {
        var item = QUESTIONS[index];
        stepEl.textContent = "Question " + (index + 1) + "/8";
        questionEl.textContent = item.q;
        answersEl.innerHTML = "";
        item.a.forEach(function (answer, i) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "test-popup__answer test-popup__answer--" + (i + 1);
          btn.textContent = answer.t;
          btn.addEventListener("click", function () {
            Object.keys(answer.p).forEach(function (axis) { scores[axis] += answer.p[axis]; });
            index += 1;
            if (index < QUESTIONS.length) { render(); } else { showResult(); }
          });
          answersEl.appendChild(btn);
        });
      }
      function showResult() {
        var weighted = {};
        Object.keys(scores).forEach(function (axis) { weighted[axis] = scores[axis] * POIDS[axis]; });
        var ranked = ["glycemie", "emotionnel", "fatigue_cycle", "equilibre"].sort(function (x, y) { return weighted[y] - weighted[x]; });
        var first = ranked[0], second = ranked[1];
        var mixte = (weighted[first] - weighted[second]) <= 1.2;
        var key;
        if (!mixte) { key = first; }
        else if (first === "equilibre" || second === "equilibre") { key = "equilibre_mixte"; }
        else {
          var pair = [first, second].sort().join("+");
          key = pair === "emotionnel+glycemie" ? "glycemie+emotionnel" : pair;
        }
        var all = window.MENO_SUCRE_RESULTS || {};
        var data = all[key];
        var blurred = popup.querySelector("[data-sucre-blurred]");
        blurred.classList.remove("is-clear");
        popup.querySelector("[data-sucre-wrap]").classList.remove("is-clear");
        popup.querySelector("[data-sucre-unlock]").hidden = false;
        blurred.innerHTML = "";
        function addProfile(profile) {
          if (!profile) return;
          var title = document.createElement("p");
          title.className = "test-popup__result-type";
          title.textContent = profile.name;
          blurred.appendChild(title);
          if (profile.summary) {
            var summary = document.createElement("p");
            summary.className = "test-popup__summary";
            summary.textContent = profile.summary;
            blurred.appendChild(summary);
          }
          profile.sections.forEach(function (section) {
            var heading = document.createElement("h4");
            heading.className = "test-popup__section-title";
            heading.textContent = section[0];
            var text = document.createElement("p");
            text.className = "test-popup__section-text";
            text.textContent = section[1];
            blurred.appendChild(heading);
            blurred.appendChild(text);
          });
        }
        addProfile(data);
        if ((scores.tca >= 6 || weighted.tca >= 7.5) && key !== "tca") {
          var introTca = document.createElement("p");
          introTca.className = "test-popup__summary";
          introTca.textContent = "En plus de votre profil, vos réponses montrent aussi un signal de perte de contrôle. Voici ce que ça veut dire, sans honte et sans diagnostic.";
          blurred.appendChild(introTca);
          addProfile(all.tca);
        }
        var note = document.createElement("p");
        note.className = "test-popup__result-note";
        note.textContent = "Ce profil est un repère pour mieux vous décrire, pas un diagnostic.";
        blurred.appendChild(note);
        stepEl.textContent = "Votre résultat";
        var cta = document.createElement("p");
        cta.style.cssText = "text-align:center;margin:1.4rem 0 0.4rem;";
        cta.innerHTML = '<a href="annuaire.html" style="display:inline-block;background:#111827;color:#FFE4F1;font-weight:800;padding:0.95rem 1.8rem;border-radius:999px;text-decoration:none;">Trouvez votre allié santé</a>';
        blurred.appendChild(cta);
        var blogLinkSucre = document.createElement("p");
        blogLinkSucre.className = "test-result__blog-link";
        blogLinkSucre.innerHTML = 'Pour aller plus loin, lisez le décryptage : <a href="blog-test-sucre.html">le rapport au sucre</a>';
        blurred.appendChild(blogLinkSucre);
        questionEl.textContent = "";
        answersEl.innerHTML = "";
        resultEl.hidden = false;
      }
      function openTest(event) {
        if (event) event.preventDefault();
        reset();
        resultEl.hidden = true;
        popup.hidden = false;
        document.body.style.overflow = "hidden";
        render();
      }
      function closeTest() { popup.hidden = true; document.body.style.overflow = ""; }
      document.querySelectorAll('a[href="#test-sucre"]').forEach(function (link) { link.addEventListener("click", openTest); });
      popup.querySelector("[data-sucre-close]").addEventListener("click", closeTest);
      popup.addEventListener("click", function (event) { if (event.target === popup) closeTest(); });
      popup.querySelector("[data-sucre-mail-btn]").addEventListener("click", function () {
        var mail = document.getElementById("test-sucre-mail").value.trim();
        if (!document.getElementById("test-sucre-age15").checked) {
          popup.querySelector("[data-sucre-mail-note]").textContent = "Cochez la case 15 ans ou accord d’un parent pour continuer.";
        } else if (mail.indexOf("@") > 0) {
          if (document.getElementById("test-sucre-newsletter").checked && window.menoBrevo) { window.menoBrevo(mail); }
          popup.querySelector("[data-sucre-blurred]").classList.add("is-clear");
          popup.querySelector("[data-sucre-wrap]").classList.add("is-clear");
          popup.querySelector("[data-sucre-unlock]").hidden = true;
        } else {
          popup.querySelector("[data-sucre-mail-note]").textContent = "Merci de saisir un e-mail valide.";
        }
      });
    })();
    