/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
    (function () {
      var QUESTIONS = [{"q": "Quand votre logement est en désordre ou que des tâches ménagères s'accumulent :", "w": 1, "a": ["Vous attaquez tout d'un bloc à toute vitesse pour « liquider » la tâche, même si vous en ressortez vidée et tendue.", "Vous faites ce qui est utile maintenant, vous laissez le reste pour plus tard sans culpabilité et vous gardez votre espace vivable à votre rythme.", "Vous rangez et anticipez pour que tout soit nickel pour les autres, même quand vous n'en avez plus la force.", "La vue du bazar vous pèse lourdement, vous bloque ou vous donne envie de fermer la porte et de vous isoler."]}, {"q": "Face aux repas, aux courses et à l'assiette :", "w": 1, "a": ["Vous mangez vite, souvent debout ou sur le pouce, ou vous sautez des repas quand vous êtes lancée dans quelque chose.", "Vous mangez à votre faim des choses simples et variées, en écoutant ce qui vous fait du bien sans prise de tête.", "Vous cuisinez ou choisissez surtout ce qui plaît aux autres ou ce qui est pratique, en passant souvent après.", "Vous n'avez pas d'appétit, ou au contraire envie de manger de la comfort food mais sans cuisiner, en fait le réel dilemme pour vous est d'avoir la force et l'envie de cuisiner."]}, {"q": "Dans vos relations avec votre entourage :", "w": 1, "a": ["Vous menez souvent la danse, vous répondez cash, vous allez droit au but et vous supportez mal les lenteurs.", "Vous échangez facilement, vous savez garder une distance saine et vous choisissez les moments qui vous font du bien.", "Vous arrondissez les angles, vous écoutez beaucoup et vous cachez votre fatigue pour ne pas inquiéter ou déranger.", "Vous gardez beaucoup de choses pour vous, vous redoutez les malentendus ou les remarques et vous avez besoin de vous retirer."]}, {"q": "Face aux petites remarques ou réflexions qu'on vous adresse au quotidien (« Tu n'es plus comme avant », « Tu devrais nianiania », « Moi à ta place machin ») :", "w": 1, "a": ["Elles vous agacent ou vous piquent au vif ; vous avez envie de prouver que vous gérez très bien.", "Vous triez ce qui est juste et vous laissez glisser ce qui est à côté de la plaque.", "Vous souriez, vous minimisez ou vous vous excusez pour apaiser la situation.", "Elles résonnent longtemps en vous, parfois comme un jugement ou une incompréhension de ce que vous traversez."]}, {"q": "Quand vous avez une journée avec une vraie motivation et de l'élan :", "w": 1, "a": ["Vous en profitez à fond pour abattre un maximum de choses, quitte à tirer sur la corde dès le lendemain.", "Vous avancez avec entrain et fluidité, en gardant une marge pour respirer.", "Vous en profitez pour aider, organiser, arranger la vie des autres autour de vous.", "Vous sentez que l'élan est précieux mais fragile, et vous essayez d'en faire au maximum pendant que le corps le permet."]}, {"q": "Quand arrive une journée sans motivation, avec un corps lourd ou douloureux :", "w": 2, "a": ["Vous luttez contre vous-même, vous vous reprochez de ralentir et vous vous sentez frustrée de ne pas suivre votre rythme habituel.", "Vous levez le pied sans drame, vous adaptez la journée et vous savez que ça repartira.", "Vous vous sentez coupable de ne pas être disponible ou efficace comme d'habitude.", "Tout demande un effort immense ; les douleurs, la tête lourde ou le découragement prennent toute la place."]}, {"q": "Comment percevez-vous votre corps au fil des semaines ?", "w": 2, "a": ["Comme un moteur puissant mais parfois surchauffé, avec des tensions, des nuits hachées ou des coups de frein secs.", "Comme un repère assez fiable quand vous respectez son rythme de sommeil, de mouvement et de repos.", "Comme un corps qui encaisse les douleurs et les symptômes en silence jusqu'au jour où il tire la sonnette d'alarme.", "Comme un terrain sensible ou imprévisible, où douleurs, inflammations, ballonnements et baisses d'énergie changent la donne."]}, {"q": "Quelle phrase résume le mieux ce que vous vivez quand votre corps dicte le rythme ?", "w": 2, "a": ["« J'ai mille idées et une énergie qui part vite, mais quand le corps coupe, je le vis comme un frein brutal. »", "« J'essaie d'ajuster mon quotidien à ce que je peux faire aujourd'hui, sans me faire la guerre. »", "« Même quand je n'ai plus de batterie, je fais passer l'ambiance et les autres avant mon propre état. »", "« Quand la douleur ou l'épuisement s'installent, tout le quotidien devient plus lourd et le moral suit la pente. »"]}, {"q": "Comment vivez-vous vos hauts et vos bas émotionnels (énervement, tristesse, joie) ?", "w": 1, "a": ["Vos émotions partent vite et fort : l'énervement monte d'un coup, mais l'enthousiasme et la joie sont tout aussi intenses et rapides.", "Vous accueillez vos émotions quand elles passent (joie, agacement ou coup de mou) sans vous y noyer, et vous retrouvez vite votre équilibre.", "Vous gardez votre tristesse et votre énervement à l'intérieur pour ne pas peser sur les autres, et vous montrez surtout un visage calme ou souriant.", "Les montagnes russes émotionnelles vous épuisent : un rien peut faire basculer de la joie à la tristesse ou à l'irritabilité, surtout quand le corps est fatigué ou douloureux."]}, {"q": "Quel est votre rapport au désir sexuel au fil des semaines ?", "w": 2, "a": ["Un désir vif et spontané quand vous avez de l'énergie, mais qui peut couper net dès que vous êtes sous pression ou tendue.", "Un désir assez naturel et connecté à vos envies du moment, sans pression ni culpabilité quand il varie.", "Un désir souvent mis en veilleuse par fatigue mentale ou parce que vous faites passer le reste avant vous-même.", "Un désir en dents de scie, fortement influencé par la douleur, les tensions du corps, la fatigue ou le moral du moment."]}];
      var LETTERS = ["A", "B", "C", "D"];
      var popup = document.getElementById("test-popup");
      var stepEl = popup.querySelector("[data-test-step]");
      var questionEl = popup.querySelector("[data-test-question]");
      var answersEl = popup.querySelector("[data-test-answers]");
      var resultEl = popup.querySelector("[data-test-result]");
      var resultTypeEl = popup.querySelector("[data-test-result-type]");
      var index = 0;
      var scores = { A: 0, B: 0, C: 0, D: 0 };
      var somatic = { A: 0, B: 0, C: 0, D: 0 };
      function render() {
        var item = QUESTIONS[index];
        stepEl.textContent = "Question " + (index + 1) + "/10";
        questionEl.textContent = item.q;
        answersEl.innerHTML = "";
        item.a.forEach(function (text, i) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "test-popup__answer test-popup__answer--" + (i + 1);
          btn.textContent = text;
          btn.addEventListener("click", function () { answer(i); });
          answersEl.appendChild(btn);
        });
      }
      function answer(i) {
        var letter = LETTERS[i];
        var weight = QUESTIONS[index].w;
        scores[letter] += weight;
        if (weight === 2) somatic[letter] += weight;
        index += 1;
        if (index < QUESTIONS.length) { render(); } else { showResult(); }
      }
      function showResult() {
        var ranked = LETTERS.slice().sort(function (x, y) {
          if (scores[y] !== scores[x]) return scores[y] - scores[x];
          if (somatic[y] !== somatic[x]) return somatic[y] - somatic[x];
          return LETTERS.indexOf(x) - LETTERS.indexOf(y);
        });
        var first = ranked[0], second = ranked[1];
        var key, label;
        if (scores[first] >= 8 && scores[first] - scores[second] >= 3) {
          key = first;
          label = "Vous êtes le profil " + first + " pur.";
        } else {
          var pair = [first, second].sort().join("+");
          key = pair.indexOf("B") !== -1 ? "MIXTE_B" : pair;
          label = "Vous êtes un profil mixte " + (key === "MIXTE_B" ? "B, Équilibre en Vigilance" : pair) + ".";
        }
        var data = (window.MENO_TEST_RESULTS || {})[key];
        var blurred = popup.querySelector("[data-test-blurred]");
        blurred.classList.remove("is-clear"); popup.querySelector(".test-popup__blur-wrap").classList.remove("is-clear");
        popup.querySelector("[data-test-unlock]").hidden = false;
        if (data) {
          blurred.innerHTML = "";
          var title = document.createElement("p");
          title.className = "test-popup__result-type";
          title.textContent = data.name;
          blurred.appendChild(title);
          if (data.summary) {
            var summary = document.createElement("p");
            summary.className = "test-popup__summary";
            summary.textContent = data.summary;
            blurred.appendChild(summary);
          }
          data.sections.forEach(function (section) {
            var heading = document.createElement("h4");
            heading.className = "test-popup__section-title";
            heading.textContent = section[0];
            var text = document.createElement("p");
            text.className = "test-popup__section-text";
            text.textContent = section[1];
            blurred.appendChild(heading);
            blurred.appendChild(text);
          });
          var note = document.createElement("p");
          note.className = "test-popup__result-note";
          note.textContent = "Ce profil est un repère pour mieux vous décrire, pas un diagnostic.";
          blurred.appendChild(note);
        } else {
          var cta = document.createElement("p");
          cta.style.cssText = "text-align:center;margin:1.4rem 0 0.4rem;";
          cta.innerHTML = '<a href="application.html" style="display:inline-block;background:#111827;color:#FFE4F1;font-weight:800;padding:0.95rem 1.8rem;border-radius:999px;text-decoration:none;">Installez votre assistant à votre écoute</a>';
          blurred.appendChild(cta);
          var blogLink = document.createElement("p");
          blogLink.className = "test-result__blog-link";
          blogLink.innerHTML = 'Pour aller plus loin, lisez le décryptage : <a href="blog-types-de-femmes.html">les types de femmes A, B, C, D</a>';
          blurred.appendChild(blogLink);
          resultTypeEl.textContent = label;
        }
        stepEl.textContent = "Votre résultat";
        questionEl.textContent = "";
        answersEl.innerHTML = "";
        resultEl.hidden = false;
      }
      function openTest(event) {
        if (event) event.preventDefault();
        index = 0;
        scores = { A: 0, B: 0, C: 0, D: 0 };
        somatic = { A: 0, B: 0, C: 0, D: 0 };
        resultEl.hidden = true;
        popup.hidden = false;
        document.body.style.overflow = "hidden";
        render();
      }
      function closeTest() {
        popup.hidden = true;
        document.body.style.overflow = "";
      }
      document.querySelectorAll('a[href="#test-psycho-endocrinien"]').forEach(function (link) {
        link.addEventListener("click", openTest);
      });
      popup.querySelector("[data-test-close]").addEventListener("click", closeTest);
      popup.addEventListener("click", function (event) { if (event.target === popup) closeTest(); });
      document.addEventListener("keydown", function (event) { if (event.key === "Escape" && !popup.hidden) closeTest(); });
      popup.querySelector("[data-test-mail-btn]").addEventListener("click", function () {
        var mail = document.getElementById("test-popup-mail").value.trim();
        var note = popup.querySelector("[data-test-mail-note]");
        if (!document.getElementById("test-age15").checked) { note.textContent = "Cochez la case 15 ans ou accord d’un parent pour continuer."; } else if (mail.indexOf("@") > 0) { if (document.getElementById("test-newsletter").checked && window.menoBrevo) { window.menoBrevo(mail); } popup.querySelector("[data-test-blurred]").classList.add("is-clear"); popup.querySelector(".test-popup__blur-wrap").classList.add("is-clear"); popup.querySelector("[data-test-unlock]").hidden = true; } else { note.textContent = "Merci de saisir un e-mail valide."; }
      });
    })();
    