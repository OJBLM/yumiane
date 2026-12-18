/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
(function () {
  var QUESTIONS = [{"q": "Une hormone, c'est quoi exactement ?", "a": ["Un messager chimique produit par une glande ou un tissu, libéré dans le sang pour agir sur des cellules cibles équipées des bons récepteurs.", "Un nerf électrique qui envoie des ordres en quelques millisecondes.", "Une vitamine fabriquée uniquement quand on dort."], "good": 0, "why": "Contrairement à l'influx nerveux très rapide, une hormone agit via la circulation sanguine et se lie à des récepteurs spécifiques. Ses effets sont plus gradués et durables, de quelques minutes à plusieurs heures selon la molécule."}, {"q": "Comment l'organisme évite-t-il que les hormones s'emballent en permanence ?", "a": ["Il coupe définitivement la glande après le premier pic de la journée.", "Il détruit toutes les hormones toutes les 5 minutes dans les poumons.", "Grâce aux boucles de rétrocontrôle (souvent négatif), où le taux d'hormone en aval freine la sécrétion en amont (hypothalamus / hypophyse)."], "good": 2, "why": "Quand le niveau hormonal monte, le signal revient vers l'hypothalamus ou l'hypophyse pour réduire la stimulation, un mécanisme central dans les axes thyroïdien, surrénalien et gonadique."}, {"q": "Le cortisol, c'est « l'hormone du stress » et rien d'autre ?", "a": ["Oui, il n'existe que quand on panique.", "Non, il suit d'abord un rythme circadien normal (pic au réveil pour mobiliser l'énergie) et régule aussi le métabolisme et l'inflammation, en plus de répondre au stress.", "C'est une hormone produite par la thyroïde."], "good": 1, "why": "Le cortisol monte naturellement en fin de nuit et au réveil pour préparer l'éveil et l'activité métabolique. Le stress chronique ou les décalages de rythme viennent perturber cette courbe plutôt que de créer le cortisol ex nihilo."}, {"q": "Quel est le rôle principal de l'insuline après un repas ?", "a": ["Permettre au glucose circulant d'entrer dans les cellules (muscles, foie, tissu adipeux) pour faire baisser la glycémie.", "Faire monter le taux de sucre dans le sang à jeun.", "Déclencher le sommeil profond."], "good": 0, "why": "L'insuline agit comme une clé d'ouverture vers l'utilisation et le stockage énergétique du glucose. Une sensibilité à l'insuline altérée oblige le pancréas à en sécréter davantage pour maintenir une glycémie stable."}, {"q": "La mélatonine est un somnifère puissant qui endort n'importe qui à toute heure ?", "a": ["Oui, elle agit comme un anesthésiant dès qu'on la prend.", "Elle est sécrétée surtout en plein midi quand il y a du soleil.", "Non, elle signale surtout l'obscurité biologique au cerveau et synchronise le rythme veille-sommeil, sans forcer le sommeil à contresens."], "good": 2, "why": "Contrôlée par l'horloge circadienne de l'hypothalamus (noyau suprachiasmatique), la mélatonine monte le soir dans l'obscurité et calque le rythme biologique. La lumière vive tardive freine cette montée."}, {"q": "Que fait la thyroïde dans la régulation de l'énergie ?", "a": ["Elle produit de l'insuline et de l'adrénaline.", "Elle sécrète des hormones thyroïdiennes (notamment T4 et T3) qui règlent le métabolisme de base, la thermorégulation et la vitesse de fonctionnement de nombreux tissus.", "Elle ne fonctionne que pendant la grossesse."], "good": 1, "why": "Pilotée par l'axe hypothalamo-hypophyso-thyroïdien (TRH / TSH), la thyroïde ajuste le rythme métabolique général. Un dérèglement thyroïdien se juge sur un bilan biologique et un examen clinique, pas sur un simple ressenti isolé."}, {"q": "Pourquoi le manque de sommeil bouscule-t-il l'appétit et la glycémie ?", "a": ["Parce que dormir peu fait disparaître toutes les hormones de la faim.", "Parce que la thyroïde s'arrête dès qu'on dort moins de 8 heures.", "Parce que la dette de sommeil et le désalignement circadien perturbent les signaux d'appétit, le cortisol et la sensibilité à l'insuline."], "good": 2, "why": "Les études sur le sommeil et les rythmes circadiens montrent qu'un décalage ou un manque de sommeil favorise une moins bonne sensibilité à l'insuline et des variations de signaux métaboliques et de cortisol."}, {"q": "Peut-on « diagnostiquer » un déséquilibre hormonal uniquement avec un quiz en ligne ?", "a": ["Non : un quiz éduque et aide à repérer des pistes, mais seul un médecin avec l'interrogatoire clinique et des examens adaptés peut poser un diagnostic.", "Oui, si on répond vite et qu'on a plus de 5 bonnes réponses.", "Oui, les symptômes ressentis suffisent toujours à identifier l'hormone exacte."], "good": 0, "why": "Beaucoup de symptômes (fatigue, variations de poids, irritabilité, troubles du sommeil) sont communs à plusieurs causes hormonales, psychologiques ou nutritionnelles. Un dosage sanguin ou un avis médical reste indispensable en cas de doute."}, {"q": "Voici trois cartes hormonales. Laquelle correspond à celle d'une femme adulte, cycle compris ?", "a": ["🌸 Reproduction : œstrogènes, progestérone, FSH, LH, prolactine, ocytocine, AMH, relaxine, hCG en grossesse\n🔥 Androgènes présents mais modérés : testostérone, DHEA, androstènedione\n⚖️ Équilibre général : insuline, cortisol, T3, T4, mélatonine, leptine, ghréline", "🌸 Reproduction : testostérone élevée, DHT, inhibine B, AMH, FSH, LH\n🔥 Androgènes dominants, pas de cycle ovulatoire\n⚖️ Équilibre général : insuline, cortisol, T3, T4, mélatonine, leptine, ghréline", "🌸 Reproduction : ghréline, leptine, adiponectine, résistine\n🔥 Androgènes : sérotonine, dopamine, endorphines\n⚖️ Équilibre général : insuline, glucagon, cortisol, mélatonine"], "good": 0, "why": "💅 Hormones chez la femme :\n🌸 Cycle : œstrogènes (œstradiol, estrone, estriol), progestérone, FSH, LH, prolactine, ocytocine, AMH, relaxine\n🤰 Grossesse : hCG\n🔥 Androgènes en douceur : testostérone, DHEA, androstènedione, en quantités plus faibles que chez l'homme\n⚖️ Équilibre général : insuline, glucagon, cortisol, adrénaline, noradrénaline, T3, T4, TSH, mélatonine, leptine, adiponectine, ghréline, vasopressine, PTH\n\n🎩 Hormones chez l'homme :\n🎩 Androgènes dominants : testostérone testiculaire, DHT, inhibine B associée à la spermatogenèse\n🧭 Pilotage : FSH, LH, prolactine, ocytocine, petites quantités d'œstrogènes\n🚫 Pas d'hCG en situation physiologique, pas de cycle calqué sur l'ovulation et la menstruation\n\nClôture : si nos hormones, nos cycles et nos régulations ne fonctionnent pas sur le même modèle, pourquoi s'imposer les mêmes horaires, les mêmes assiettes et le même rythme de vie ?"}];
  var popup = document.getElementById("quiz-hormones-popup");
  var body = document.getElementById("quiz-hormones-body");
  var step = document.getElementById("quiz-hormones-step");
  var index = 0, score = 0;
  function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML;}
  function open(){popup.hidden=false;document.body.style.overflow="hidden";intro();}
  function close(){popup.hidden=true;document.body.style.overflow="";}
  function intro(){
    step.textContent="Quiz éducatif";
    body.innerHTML='<p class="test-popup__question">On blâme souvent « les hormones » dès qu\'il y a un coup de mou, une fringale ou un coup de chaud, sans savoir qui commande vraiment quoi dans le corps. Testez vos réflexes en 9 questions pour séparer la vraie physiologie endocrinienne des clichés.</p>'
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
    if(score<=3){title="Brouillard hormonal 😶‍🌫️";verdict="Vous mélangez encore les messagers, les glandes et les effets de mode. Vous avez maintenant les bases claires pour comprendre comment les axes hormonaux communiquent sans tout mettre dans le même sac.";}
    else if(score<=6){title="Bon radar physiologique 🎯";verdict="Vous connaissez les grands réflexes (rétrocontrôle, rythme circadien, insuline, cortisol), avec encore quelques nuances fines à consolider entre mécanismes normaux et situations pathologiques.";}
    else{title="Maîtrise solide du terrain 👑";verdict="Vous ne tombez pas dans les raccourcis faciles et distinguez bien la régulation hormonale fine des idées reçues.";}
    step.textContent="Votre résultat";
    body.innerHTML='<div class="test-result"><h3 class="test-result__name">'+score+" / "+QUESTIONS.length+" : "+esc(title)+'</h3>'
      +'<div class="test-result__section"><h4>Le verdict</h4><p>'+esc(verdict)+'</p></div>'
      +'<p class="test-result__note">Ce quiz a une vocation strictement éducative et ludique ; il ne constitue pas un avis ni un diagnostic médical. Pour évaluer votre situation hormonale personnelle, consultez un professionnel de santé.</p>'
      +'<p style="text-align:center;margin:1.4rem 0 0.4rem;"><a href="annuaire.html" style="display:inline-block;background:#111827;color:#FFE4F1;font-weight:800;padding:0.95rem 1.8rem;border-radius:999px;text-decoration:none;">Trouvez votre allié santé</a></p>'+'<p class="test-result__blog-link">Pour aller plus loin, lisez le décryptage : <a href="blog-hormones.html">vos hormones</a></p>' + '</div>';
  }
  document.querySelectorAll('a[href="#quiz-hormones"]').forEach(function(a){
    a.addEventListener("click",function(e){e.preventDefault();open();});
  });
  popup.querySelectorAll("[data-quiz-close]").forEach(function(el){el.addEventListener("click",close);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!popup.hidden)close();});
})();
