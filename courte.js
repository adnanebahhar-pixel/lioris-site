(function(){
// Après une réponse, une phrase relie la question au test.
var a=document.querySelector('.apres');
Array.prototype.forEach.call(document.querySelectorAll('.choix button'),function(b){b.addEventListener('click',function(){a.hidden=false;});});
// Bouton collant du téléphone : caché tant qu'un bouton de la page est à l'écran.
var c=document.querySelector('.collant');if(!c||!('IntersectionObserver' in window))return;
var vus=new Set();
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?vus.add(e.target):vus.delete(e.target);});c.hidden=vus.size>0;});
Array.prototype.forEach.call(document.querySelectorAll('main .btn, .finc .btn'),function(b){io.observe(b);});
})();
