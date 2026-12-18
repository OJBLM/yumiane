/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
(function () {
  var QUESTIONS = [{"q": "Le gras sur les cuisses et les fesses, c'est juste un stock de calories passif ?", "a": ["Oui, ça ne sert qu'à stocker de l'énergie en trop.", "Non, le tissu adipeux est un véritable organe endocrinien qui sécrète des hormones.", "Uniquement chez les femmes sportives."], "good": 1, "why": "Depuis la découverte de la leptine en 1994 (Zhang et al., Nature) puis de l'adiponectine en 1995-1996 (Scherer et al. ; Hu et al., JBC), la science considère le tissu adipeux comme un organe endocrinien actif. Il dialogue en permanence avec le cerveau, l'insuline, l'inflammation et les vaisseaux sanguins."}, {"q": "Pourquoi distingue-t-on le gras des cuisses/fesses du gras du ventre ?", "a": ["Le gras du ventre (viscéral) entoure les organes et favorise l'inflammation, alors que le gras sous-cutané des cuisses et des fesses agit plutôt comme un tampon métabolique.", "C'est purement esthétique, biologiquement c'est exactement la même chose.", "Le gras des cuisses se transforme directement en muscle à l'effort."], "good": 0, "why": "Dès 1947-1956, le médecin français Jean Vague a montré que la répartition androïde (ventre) et gynoïde (hanches, cuisses, fesses) n'avait pas le même impact sur la santé. En 2010, la revue de référence de Manolopoulos, Karpe et Frayn (International Journal of Obesity) a synthétisé comment le tissu adipeux glutéo-fémoral capte des acides gras libres et limite leur dépôt vers le foie ou la graisse viscérale."}, {"q": "Que montrent vraiment les grandes études sur le tour de cuisse et la santé du cœur ?", "a": ["Que plus on a de grosses cuisses, plus on est 100 % immunisée contre les maladies cardiovasculaires.", "Que le tour de cuisse n'a jamais été étudié scientifiquement.", "Qu'il existe une association statistique entre un tour de cuisse plus élevé et un risque cardiovasculaire plus faible dans certaines cohortes, mais sans preuve de protection absolue."], "good": 2, "why": "L'analyse de la cohorte américaine NHANES (1999-2006) suivie jusqu'au 31 décembre 2015 et publiée en octobre 2020 (Chen et al., Risk Management and Healthcare Policy, 19 885 adultes) observe une association inverse entre tour de cuisse et mortalité cardiovasculaire. Mais il s'agit d'une étude observationnelle : elle montre une corrélation, pas un bouclier magique, et dépend aussi de la masse musculaire et du contexte global."}, {"q": "Dans la cuisse, qu'est-ce qui joue aussi un rôle majeur à côté de la graisse sous-cutanée ?", "a": ["Uniquement l'épaisseur de la peau.", "La masse musculaire des cuisses et l'absence d'infiltration graisseuse dans le muscle.", "La longueur du fémur."], "good": 1, "why": "Un tour de cuisse généreux reflète à la fois la graisse sous-cutanée et le volume musculaire (les quadriceps et ischio-jambiers sont de gros consommateurs de glucose). À l'inverse, lorsque de la graisse s'infiltre entre les fibres musculaires (graisse intermusculaire), le profil métabolique devient nettement moins favorable."}, {"q": "Si vous avez des cuisses et des fesses marquées, vous pouvez fumer, ne pas bouger et manger n'importe quoi sans risque cardiaque ?", "a": ["Non, c'est du flan : aucun bourrelet ne compense le tabac, la sédentarité, l'hypertension ou un bilan lipidique/glycémique déréglé.", "Oui, vos formes compensent tout.", "Seulement avant 40 ans."], "good": 0, "why": "C'est le piège classique des titres raccourcis. Les maladies cardiovasculaires dépendent de multiples facteurs : tension artérielle, tabac, cholestérol, glycémie, sédentarité, stress chronique, sommeil et antécédents familiaux. La graisse glutéo-fémorale est un facteur modérateur parmi d'autres, jamais un passe-droit."}, {"q": "Quel rôle jouent les hormones féminines dans cette répartition sur les cuisses et les fesses ?", "a": ["Aucun, c'est uniquement lié à ce qu'on mange.", "La progestérone fait disparaître tout tissu adipeux.", "Les œstrogènes favorisent le stockage sous-cutané sur le bas du corps avant la ménopause ; quand ils chutent, la graisse migre plus facilement vers le ventre."], "good": 2, "why": "Sous l'influence des œstrogènes, l'organisme féminin oriente préférentiellement les réserves vers les hanches, les fesses et les cuisses (stockage plus sûr en prévision des besoins énergétiques et reproductifs). À la périménopause et à la ménopause, la baisse des œstrogènes modifie cette répartition au profit de la graisse abdominale, d'où l'importance de réévaluer ses repères cardiométaboliques."}, {"q": "Pourquoi cherche-t-on parfois à « éliminer localement » la graisse des cuisses par des régimes stricts ?", "a": ["Par pression esthétique, alors que le corps ne choisit pas où il perd et que la graisse glutéo-fémorale est souvent plus tenace et métaboliquement utile.", "Parce que le corps fait fondre en priorité la zone qu'on cible.", "Parce que la graisse des cuisses est la plus dangereuse pour les artères."], "good": 0, "why": "Le tissu adipeux glutéo-fémoral libère ses acides gras plus lentement que la graisse abdominale (Manolopoulos et al., 2010) : c'est précisément ce qui en fait un « stockage tampon » protecteur, mais aussi ce qui le rend plus résistant aux régimes restrictifs. Chercher à l'affamer à tout prix entraîne souvent une perte musculaire avant même de toucher au bas du corps."}, {"q": "Quel est le meilleur réflexe pour transformer vos cuisses et vos fesses en vrais alliés pour votre cœur ?", "a": ["Ne rien changer et compter uniquement sur sa morphologie.", "Entretenir la masse musculaire du bas du corps (marche rapide, escaliers, renforcement) et surveiller ses constantes médicales (tension, glycémie, lipides).", "Supprimer totalement les lipides et les glucides."], "good": 1, "why": "Associer un tissu adipeux sous-cutané fonctionnel à des muscles actifs améliore la sensibilité à l'insuline, la sécrétion d'adiponectine et la santé vasculaire. Couplé à un suivi médical régulier, c'est le duo le plus solide."}];
  var popup = document.getElementById("quiz-cuisses-popup");
  var body = document.getElementById("quiz-cuisses-body");
  var step = document.getElementById("quiz-cuisses-step");
  var index = 0, score = 0;
  function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML;}
  function open(){popup.hidden=false;document.body.style.overflow="hidden";intro();}
  function close(){popup.hidden=true;document.body.style.overflow="";}
  function intro(){
    step.textContent="Quiz éducatif";
    body.innerHTML='<p class="test-popup__question">On entend tout et son contraire sur les formes du bas du corps : défaut esthétique pour les uns, gilet pare-balles anti-infarctus pour les autres. Testez vos réflexes en 8 questions pour démêler la physiologie endocrinienne des raccourcis santé.</p>'
      +'<div class="test-popup__answers"><button type="button" class="test-popup__answer" id="quiz-start" style="background:#111827;color:#FFE4F1;">Démarrer le quiz</button></div>';
    document.getElementById("quiz-start").addEventListener("click",function(){index=0;score=0;show();});
  }
  function show(){
    var item=QUESTIONS[index];
    step.textContent="Question "+(index+1)+"/"+QUESTIONS.length;
    var html='<p class="test-popup__question">'+esc(item.q)+'</p><div class="test-popup__answers">';
    item.a.forEach(function(ans,i){html+='<button type="button" class="test-popup__answer test-popup__answer--'+(i+1)+'" data-i="'+i+'">'+esc(ans).replace(/\n/g,'<br>')+'</button>';});
    body.innerHTML=html+'</div>';
    body.querySelectorAll(".test-popup__answer").forEach(function(btn){
      btn.addEventListener("click",function(){answer(parseInt(btn.dataset.i,10));});
    });
  }

  function confetti(){
    var c=document.createElement("canvas");
    c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;";
    document.body.appendChild(c);
    var ctx=c.getContext("2d"); c.width=innerWidth; c.height=innerHeight;
    var colors=["#FF407F","#FF407F","#FFE4F1","#111827","#FFE4F1"];
    var parts=[];
    for(var i=0;i<140;i++)parts.push({x:innerWidth/2+(Math.random()-0.5)*300,y:innerHeight*0.35,vx:(Math.random()-0.5)*14,vy:-Math.random()*11-4,s:Math.random()*9+5,r:Math.random()*Math.PI,vr:(Math.random()-0.5)*0.3,col:colors[i%colors.length]});
    var start=performance.now();
    (function frame(t){
      ctx.clearRect(0,0,c.width,c.height);
      parts.forEach(function(pt){pt.x+=pt.vx;pt.y+=pt.vy;pt.vy+=0.35;pt.r+=pt.vr;
        ctx.save();ctx.translate(pt.x,pt.y);ctx.rotate(pt.r);ctx.fillStyle=pt.col;ctx.fillRect(-pt.s/2,-pt.s/2,pt.s,pt.s*0.6);ctx.restore();});
      if(t-start<2200)requestAnimationFrame(frame);else c.remove();
    })(start);
  }
  function answer(choice){
    var item=QUESTIONS[index], good=choice===item.good;
    if(good){score++;confetti();}
    step.textContent="Question "+(index+1)+"/"+QUESTIONS.length;
    body.innerHTML='<p class="test-popup__question">'+(good?"Bonne réponse.":"Pas tout à fait.")+'</p>'
      +'<div class="test-result__section"><h4>Le décryptage</h4><p>'+esc(item.why).replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>')+'</p></div>'
      +'<div class="test-popup__answers"><button type="button" class="test-popup__answer" id="quiz-next" style="background:#111827;color:#FFE4F1;">'+(index+1<QUESTIONS.length?"Question suivante":"Voir mon résultat")+'</button></div>';
    document.getElementById("quiz-next").addEventListener("click",function(){
      index++; if(index<QUESTIONS.length)show(); else result();
    });
  }
  function result(){
    var title, verdict;
    if(score<=2){title="Piégée par les raccourcis 💀";verdict="Entre le culte du « zéro gras » et le mythe des cuisses qui sauvent de tout, vous êtes tombée dans les idées reçues. Retenez l'essentiel : le tissu adipeux est un organe endocrinien, sa localisation compte, mais il ne remplace jamais une bonne hygiène de vie ni un suivi médical.";}
    else if(score<=5){title="Sur la bonne piste, encore quelques angles morts 🤓";verdict="Vous avez saisi que tout le gras ne se vaut pas et que les hormones jouent un rôle clé, mais quelques nuances sur les études observationnelles ou le rôle du muscle restent à affiner.";}
    else{title="Lucide sur le terrain 😈";verdict="Vous savez faire la part des choses entre la réalité endocrinienne du tissu glutéo-fémoral et le flan marketing/médiatique. Vous avez les bons repères pour protéger votre cœur sans faire la guerre à votre morphologie.";}
    step.textContent="Votre résultat";
    body.innerHTML='<div class="test-result"><h3 class="test-result__name">'+score+" / "+QUESTIONS.length+" : "+esc(title)+'</h3>'
      +'<div class="test-result__section"><h4>Le verdict</h4><p>'+esc(verdict)+'</p></div>'
      +'<p class="test-result__note">Ce quiz a une vocation strictement éducative et ludique ; il ne constitue pas un avis ni un diagnostic médical. Pour évaluer votre risque cardiovasculaire personnel (tension artérielle, bilan lipidique, glycémie, antécédents), consultez un professionnel de santé.</p>'
      +'<p style="text-align:center;margin:1.4rem 0 0.4rem;"><a href="annuaire.html" style="display:inline-block;background:#111827;color:#FFE4F1;font-weight:800;padding:0.95rem 1.8rem;border-radius:999px;text-decoration:none;">Trouvez votre allié santé</a></p>'+'<p class="test-result__blog-link">Pour aller plus loin, lisez le décryptage : <a href="blog-cuisses-coeur.html">grosses cuisses et cœur</a></p>' + '</div>';
  }
  document.querySelectorAll('a[href="#quiz-cuisses"]').forEach(function(a){
    a.addEventListener("click",function(e){e.preventDefault();open();});
  });
  popup.querySelectorAll("[data-quiz-close]").forEach(function(el){el.addEventListener("click",close);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!popup.hidden)close();});
})();
