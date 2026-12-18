/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
    (function () {
      var root = document.getElementById("quiz-slides");
      if (!root) return;

      var track = root.querySelector(".ts-quiz-track");
      var slides = Array.prototype.slice.call(root.querySelectorAll("[data-quiz-card]"));
      var dots = Array.prototype.slice.call(root.querySelectorAll(".ts-quiz-dot"));
      var prevBtn = root.querySelector("[data-prev]");
      var nextBtn = root.querySelector("[data-next]");
      var viewport = root.querySelector(".ts-quiz-viewport");
      var controls = root.querySelector(".ts-quiz-controls");
      var resultBox = root.querySelector("[data-quiz-result]");
      var resultTitle = root.querySelector("[data-result-title]");
      var resultImages = root.querySelector("[data-result-images]");
      var resultTexts = root.querySelector("[data-result-texts]");
      var restartBtn = root.querySelector("[data-restart]");
      var startBtn = document.getElementById("quiz-start");
      var current = 0;
      var answers = slides.map(function () { return null; });

      var RESULTS = {
        A: {
          name: "La fonceuse",
          img: "https://raw.githubusercontent.com/OJBLM/meno-site-vitrine/main/type_a.jpg",
          alt: "Type A : Fonceuse, sous pression, électrique",
          text: "Fonceuse, sous pression, électrique. Un corps qui ne dort pas assez et serre les dents sur ses douleurs produit exactement ça : de l'électricité. Votre guide complet vous aide à écouter vos signaux avant qu'ils ne crient."
        },
        B: {
          name: "La sereine",
          img: "https://raw.githubusercontent.com/OJBLM/meno-site-vitrine/main/type_b.jpg",
          alt: "Type B : Détendue, équilibrée, sereine",
          text: "Détendue, équilibrée, sereine. Votre sérénité n'est pas qu'un trait de caractère : c'est un corps qu'on entend. Votre guide complet vous aide à protéger cet équilibre et à repérer tôt ce qui le fait bouger."
        },
        C: {
          name: "Le masque",
          img: "https://raw.githubusercontent.com/OJBLM/meno-site-vitrine/main/type_c.jpg",
          alt: "Type C : Perfectionniste, masque social, épuisement caché",
          text: "Perfectionniste, sourire en place, épuisement caché. Tenir le masque devient souvent la seule façon de continuer quand le corps souffre en silence. Votre guide complet vous donne des mots pour ce que vous portez sans le montrer."
        },
        D: {
          name: "La submergée",
          img: "https://raw.githubusercontent.com/OJBLM/meno-site-vitrine/main/type_d.jpg",
          alt: "Type D : Submergée, en retrait, brouillard mental",
          text: "Submergée, en retrait, brouillard mental. Ce retrait n'est pas un abandon, c'est une protection quand tout est trop. Votre guide complet vient vers vous doucement, à votre rythme, sans rien à prouver."
        }
      };

      
      
      var PURE = {
        A: { name: "Le Moteur en Surchauffe", hook: "Vous êtes une femme d'action, rapide et efficace, qui avance à l'énergie pure… mais votre corps fonctionne trop souvent en surrégime jusqu'au coup de frein brutal.", reflex: "Ne laissez jamais votre carburant tomber à zéro : un vrai petit-déjeuner riche en protéines pour calmer le pic de cortisol matinal, et du mouvement qui décharge la tension sans vider vos réserves nerveuses." },
        B: { name: "L'Équilibre Ancré", hook: "Vous avez une écoute naturelle de vos besoins et une belle capacité d'adaptation : vous savez avancer sans vous faire la guerre ni épuiser vos réserves.", reflex: "Restez attentive aux signaux discrets lors des périodes de transition : votre capacité à relativiser est un atout, mais ne minimisez pas un symptôme inhabituel qui mériterait un bilan préventif." },
        C: { name: "L'Éponge Silencieuse", hook: "Vous êtes le pilier fiable et bienveillant sur lequel tout le monde s'appuie, mais vous portez une charge mentale et émotionnelle lourde en silence.", reflex: "Autorisez-vous à déposer le masque au moins une fois par jour : un sas de décompression rien que pour vous : écriture libre, respiration lente ou simple moment seule." },
        D: { name: "Le Terrain Hypersensible", hook: "Votre corps et vos émotions fonctionnent comme un radar ultra-sensible : lorsque la douleur, la fatigue ou le stress s'installent, tout votre quotidien devient lourd.", reflex: "Cessez de lutter contre votre sensibilité et travaillez avec elle en douceur : repas simples, chauds et à index glycémique bas, et des pratiques douces chaque jour, sans jamais forcer sur un corps douloureux." }
      };

      var MIXED = {
        "AC": {
          name: "La Locomotrice Dévouée",
          hook: "Vous avancez à cent à l'heure, mais presque toujours pour les autres. Votre super-pouvoir d'efficacité cache une fatigue nerveuse que personne ne soupçonne.",
          reflex: "Distinguez l'urgence réelle de l'urgence émotionnelle : avant d'accepter une tâche, imposez-vous une pause de 3 minutes et un vrai repas à heure fixe."
        },
        "AD": {
          name: "L'Énergie en Dent de Scie",
          hook: "Tout ou rien. Dès que vous sentez un regain d'énergie, vous foncez pour rattraper le retard… avant de payer le contrecoup physique et émotionnel dès le lendemain.",
          reflex: "Appliquez la règle des 70 % : lors d'une journée avec de l'élan, arrêtez-vous avant d'avoir épuisé toute votre batterie et gardez 30 % de réserve."
        },
        "CD": {
          name: "La Sensible Retenue",
          hook: "Vous ressentez tout avec une grande intensité : les douleurs, la fatigue, les remarques : mais vous gardez tout derrière un sourire pour ne peser sur personne.",
          reflex: "Libérez la soupape sans culpabilité : chaque jour, un espace où vous n'avez plus à faire bonne figure : écriture libre, respiration lente ou isolement assumé."
        },
        "B": {
          name: "L'Équilibre en Vigilance",
          hook: "Vous avez une boussole intérieure précieuse qui vous aide à garder le cap, mais votre rythme de vie actuel tire parfois sur la corde.",
          reflex: "Utilisez vos variations corporelles comme un tableau de bord préventif : dès que votre part A, C ou D prend le contrôle, revenez à vos fondamentaux : sommeil régulier, assiette simple, temps calme non négociable."
        }
      };

      function computeScores(list) {
        var scores = { A: 0, B: 0, C: 0, D: 0 };
        var weighted = { A: 0, B: 0, C: 0, D: 0 };
        list.forEach(function (a, i) {
          if (!a || !scores.hasOwnProperty(a)) return;
          var w = (i === 5 || i === 6 || i === 7 || i === 9) ? 2 : 1;
          scores[a] += w;
          if (w === 2) weighted[a] += w;
        });
        return { scores: scores, weighted: weighted };
      }

      function computeResult(list) {
        var r = computeScores(list);
        var order = ["A", "B", "C", "D"].slice().sort(function (x, y) {
          if (r.scores[y] !== r.scores[x]) return r.scores[y] - r.scores[x];
          if (r.weighted[y] !== r.weighted[x]) return r.weighted[y] - r.weighted[x];
          return ["A", "B", "C", "D"].indexOf(x) - ["A", "B", "C", "D"].indexOf(y);
        });
        var first = order[0], second = order[1];
        if (r.scores[first] >= 8 && (r.scores[first] - r.scores[second]) >= 3) {
          return { pure: true, types: [first], scores: r.scores };
        }
        return { pure: false, types: [first, second].sort(), scores: r.scores };
      }

      function computeWinners(list) {
        var scores = { A: 0, B: 0, C: 0, D: 0 };
        list.forEach(function (a) { if (a && scores.hasOwnProperty(a)) scores[a] += 1; });
        var max = Math.max(scores.A, scores.B, scores.C, scores.D);
        return ["A", "B", "C", "D"].filter(function (t) { return scores[t] === max; });
      }

      function goToSlide(index) {
        current = Math.max(0, Math.min(index, slides.length - 1));
        if (track) track.style.transform = "translateX(-" + (current * 100) + "%)";
        dots.forEach(function (dot, i) { dot.classList.toggle("is-active", i === current); });
      }

      function burstConfetti() {
        var box = root.querySelector(".ts-quiz-box");
        if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        var colors = ["#FF2E88", "#FF407F", "#FFE4F1", "#1F2937", "#FFE4F1"];
        for (var i = 0; i < 28; i++) {
          var piece = document.createElement("span");
          piece.className = "ts-confetti";
          piece.style.background = colors[i % colors.length];
          piece.style.left = (45 + Math.random() * 10) + "%";
          piece.style.setProperty("--x", ((Math.random() - 0.5) * 320) + "px");
          piece.style.setProperty("--y", (-80 - Math.random() * 180) + "px");
          piece.style.setProperty("--r", ((Math.random() - 0.5) * 540) + "deg");
          piece.style.animationDelay = (Math.random() * 0.12) + "s";
          box.appendChild(piece);
          setTimeout(function (el) { el.remove(); }, 1600, piece);
        }
      }


      var SLIDES_A = [
        "<h4>Une femme d’action</h4><p>Rapide et efficace, qui avance à l’énergie pure, mais votre corps fonctionne trop souvent en surrégime jusqu’au coup de frein brutal.</p><div class='emoji'>💪</div>",
        "<h4>Votre fonctionnement au quotidien</h4><p>🔥 Votre moteur tourne en mode Type A quasi permanent.</p><p>⚡ Vous aimez que les choses avancent vite, vous attaquez les tâches d’un bloc.</p><p>😠 Vous supportez mal l’inaction ou la lenteur.</p><p>Quand l’énergie est là, rien ne vous arrête. Dès que le corps demande une pause, vous le vivez comme une frustration, ce qui vous pousse à tirer encore un peu plus sur la corde.</p>",
        "<h4>Ce qui se passe dans votre corps et vos hormones</h4><div class='emoji'>🧠</div><ul><li>Ce rythme maintient votre système nerveux sympathique, l’accélérateur biologique, en hyperactivité.</li><li>Vos glandes surrénales libèrent régulièrement de l’adrénaline et du cortisol pour soutenir la cadence.</li><li>Sur le plan féminin, cet excès de cortisol peut freiner la production de progestérone en seconde partie de cycle, favorisant :</li></ul><p><strong>SYNDROME PRÉMENSTRUEL IRRITABLE · NUITS HACHÉES · TENSIONS MUSCULAIRES · COUPURE NETTE DU DÉSIR QUAND LA PRESSION MONTE</strong></p>",
        "<h4>Les signaux de votre corps</h4><p><strong>Vous reconnaissez-vous ?</strong></p><ol><li>Irritabilité et impatience qui montent en seconde partie de cycle</li><li>Nuits hachées, réveils en pleine nuit, esprit qui ne décroche pas</li><li>Tensions dans la mâchoire, les épaules, le dos</li><li>Le crash brutal après des jours à tenir à pleine vitesse</li><li>Le désir qui se coupe net dès que la pression mentale monte</li></ol><div class='emoji'>🔥</div>",
        "<h4>Les phrases pour la consultation</h4><p><strong>Dire les choses, sans s’excuser</strong></p><p>« Je tiens à pleine vitesse, puis je m’effondre d’un coup. Ce n’est pas de la fatigue ordinaire, et ça revient à chaque cycle. »</p><p>« Voici mes signaux datés sur trois mois : sommeil, irritabilité, tensions. Je voudrais qu’on regarde le rythme ensemble. »</p><p>« Quand je dis que je suis épuisée, ce n’est pas que je ne sais pas me reposer : mon corps ne redescend pas. »</p><p>Préparer ses phrases, c’est déjà être crue plus tôt.</p>",
        "<h4>Votre premier réflexe clé</h4><p><strong>Ne laissez jamais votre carburant tomber à zéro</strong></p><p>🥗 Commencez la journée par un vrai petit-déjeuner riche en protéines, pour calmer le pic de cortisol matinal.</p><p>🧘‍♀️ Remplacez les séances de sport épuisantes par du mouvement qui décharge la tension sans vider vos réserves nerveuses.</p>",
        "<h4>Être crue aux urgences</h4><p class='big'>62 % / 49 %</p><p>à douleur thoracique identique, les hommes classés en urgence vitale contre les femmes (France, Suisse, Belgique, Monaco, 2024)</p><p class='big'>+30 minutes</p><p>de retard moyen de prise en charge de l’infarctus chez les femmes en France (Académie nationale de médecine, 2025)</p><p class='big'>7 à 10 ans</p><p>de délai de diagnostic de l’endométriose en France (Santé.fr, cohorte ComPaRe-Inserm)</p>",
        "<h4>Canaliser votre énergie, sans brûler</h4><p>Votre énergie est une force, à condition de ne pas brûler votre moteur de l’intérieur. Les conseils classiques pour « booster » votre vitalité ne font souvent qu’accentuer votre surchauffe hormonale.</p><div class='emoji'>⚡ 💪 🔥</div>"
      ];
      function buildSlides(winners) {
        var box = root.querySelector("[data-quiz-slides]");
        if (!box) return;
        box.innerHTML = "";
        if (!(winners.length === 1 && winners[0] === "A")) { box.hidden = true; return; }
        SLIDES_A.forEach(function (html, n) {
          var d = document.createElement("div");
          d.className = "qslide" + (n === 0 ? " active" : "");
          d.innerHTML = html;
          box.appendChild(d);
        });
        var nav = document.createElement("div");
        nav.className = "qnav";
        nav.innerHTML = "<button type='button' data-qprev>Précédent</button><span data-qcount>1 / " + SLIDES_A.length + "</span><button type='button' data-qnext>Suivant</button>";
        box.appendChild(nav);
        var i = 0, items = box.querySelectorAll(".qslide"), count = nav.querySelector("[data-qcount]");
        function show(n) { i = Math.max(0, Math.min(items.length - 1, n)); items.forEach(function (el, k) { el.classList.toggle("active", k === i); }); count.textContent = (i + 1) + " / " + items.length; }
        nav.querySelector("[data-qprev]").onclick = function () { show(i - 1); };
        nav.querySelector("[data-qnext]").onclick = function () { show(i + 1); };
        box.hidden = false;
      }
      var gateForm = root.querySelector("[data-gate-form]");
      if (gateForm) gateForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var gate = root.querySelector("[data-quiz-gate]");
        var content = root.querySelector("[data-result-content]");
        if (gate) gate.hidden = true;
        if (content) content.hidden = false;
        root.scrollIntoView({ behavior: "smooth", block: "center" });
      });

        function showResult() {
          var res = computeResult(answers);
          var winners = res.types;
          resultImages.textContent = "";
          resultTexts.textContent = "";
          var visual = null;
          if (res.pure) {
            var t0 = winners[0];
            resultTitle.textContent = "Vous êtes plutôt Type " + t0 + " : " + PURE[t0].name;
            visual = { src: RESULTS[t0].img, alt: RESULTS[t0].alt };
            var h0 = document.createElement("h4");
            h0.textContent = PURE[t0].name;
            var p0 = document.createElement("p");
            p0.textContent = PURE[t0].hook;
            var hr0 = document.createElement("h4");
            hr0.textContent = "Votre premier réflexe clé";
            var pr0 = document.createElement("p");
            pr0.textContent = PURE[t0].reflex;
            resultTexts.appendChild(h0);
            resultTexts.appendChild(p0);
            resultTexts.appendChild(hr0);
            resultTexts.appendChild(pr0);
          } else {
            var key = winners.join("");
            var mix = (key.indexOf("B") !== -1) ? MIXED.B : MIXED[key];
            resultTitle.textContent = "Votre profil mixte : Types " + winners[0] + " et " + winners[1] + " : " + mix.name;
            visual = { src: "https://raw.githubusercontent.com/OJBLM/meno-site-vitrine/main/type_miste_2-maximum.png", alt: "Profil mixte : deux types de femmes" };
            var hm = document.createElement("h4");
            hm.textContent = mix.name;
            var pm = document.createElement("p");
            pm.textContent = mix.hook;
            var hr = document.createElement("h4");
            hr.textContent = "Votre premier réflexe clé";
            var pr = document.createElement("p");
            pr.textContent = mix.reflex;
            resultTexts.appendChild(hm);
            resultTexts.appendChild(pm);
            resultTexts.appendChild(hr);
            resultTexts.appendChild(pr);
          }
          var link = document.createElement("a");
          link.className = "quiz-result-visual";
          link.href = "./application.html";
          link.setAttribute("aria-label", "Découvrir l'application Meno mon cycle");
          var img = document.createElement("img");
          img.src = visual.src;
          img.alt = visual.alt;
          img.loading = "lazy";
          link.appendChild(img);
          resultImages.appendChild(link);
          var guideLink = root.querySelector("[data-guide-link]");
          if (guideLink) {
              if (winners.length === 1 && winners[0] === "A") {
                guideLink.href = "./preinscription.html?source=quiz&type=A";
              } else {
                guideLink.href = "./preinscription.html?source=quiz&type=" + winners.join("-");
              }
              guideLink.textContent = "Yumiane est là pour vous écouter et vous aider";
            }
        if (viewport) viewport.hidden = true;
        if (controls) controls.hidden = true;
        if (resultBox) resultBox.hidden = false;
        var gate = root.querySelector("[data-quiz-gate]");
        var content = root.querySelector("[data-result-content]");
        if (gate) gate.hidden = false;
        if (content) content.hidden = true;
        buildSlides(winners);
        burstConfetti();
        root.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      slides.forEach(function (card, idx) {
        var options = Array.prototype.slice.call(card.querySelectorAll("[data-type]"));
        var validate = card.querySelector("[data-validate]");
        var feedback = card.querySelector("[data-feedback]");
        options.forEach(function (option) {
          option.addEventListener("click", function () {
            answers[idx] = option.getAttribute("data-type");
            options.forEach(function (item) {
              var on = item === option;
              item.classList.toggle("is-selected", on);
              item.setAttribute("aria-pressed", on ? "true" : "false");
            });
            if (feedback) feedback.textContent = "";
          });
        });
        if (validate) validate.addEventListener("click", function () {
          if (!answers[idx]) {
            if (feedback) feedback.textContent = "Choisissez la réponse qui vous ressemble le plus, puis validez.";
            return;
          }
          if (idx < slides.length - 1) {
            if (feedback) feedback.textContent = "C'est noté.";
            setTimeout(function () { goToSlide(idx + 1); }, 400);
            return;
          }
          var missing = answers.indexOf(null);
          if (missing !== -1) {
            goToSlide(missing);
            var mf = slides[missing].querySelector("[data-feedback]");
            if (mf) mf.textContent = "Il manque votre réponse à cette question pour calculer votre type.";
            return;
          }
          showResult();
        });
      });

      if (restartBtn) restartBtn.addEventListener("click", function () {
        answers = slides.map(function () { return null; });
        slides.forEach(function (card) {
          card.querySelectorAll("[data-type]").forEach(function (item) {
            item.classList.remove("is-selected");
            item.setAttribute("aria-pressed", "false");
          });
          var f = card.querySelector("[data-feedback]");
          if (f) f.textContent = "";
        });
        if (resultBox) resultBox.hidden = true;
        if (viewport) viewport.hidden = false;
        if (controls) controls.hidden = false;
        goToSlide(0);
        root.scrollIntoView({ behavior: "smooth", block: "center" });
      });

      if (startBtn) startBtn.addEventListener("click", function (event) {
        event.preventDefault();
        goToSlide(0);
        root.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      if (prevBtn) prevBtn.addEventListener("click", function () { goToSlide(current - 1); });
      if (nextBtn) nextBtn.addEventListener("click", function () { goToSlide(current + 1); });
      dots.forEach(function (dot) {
        dot.addEventListener("click", function () { goToSlide(Number(dot.getAttribute("data-slide")) || 0); });
      });
      goToSlide(0);
    })();
  