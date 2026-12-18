/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
(function(){var gate=document.getElementById('gate'),box=document.getElementById('slides'),slides=[].slice.call(document.querySelectorAll('.slide')),dots=document.getElementById('dots'),counter=document.getElementById('counter'),i=0;
slides.forEach(function(_,n){var s=document.createElement('span');if(n===0)s.className='on';dots.appendChild(s);});
function show(n){i=Math.max(0,Math.min(slides.length-1,n));slides.forEach(function(s,k){s.classList.toggle('active',k===i);dots.children[k].classList.toggle('on',k===i);});counter.textContent=(i+1)+' / '+slides.length;window.scrollTo({top:0,behavior:'smooth'});}
document.getElementById('prev').onclick=function(){show(i-1);};
document.getElementById('next').onclick=function(){show(i+1);};
document.getElementById('gateForm').addEventListener('submit',function(e){e.preventDefault();try{sessionStorage.setItem('meno_resultat_a','1');}catch(_){}gate.style.display='none';box.style.display='block';show(0);});
try{if(sessionStorage.getItem('meno_resultat_a')==='1'){gate.style.display='none';box.style.display='block';show(0);}}catch(_){}
})();
