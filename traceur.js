// Traceur publicitaire de Meta (pixel), pose le 2026-12-16 sur decision d'ad.
// Regle : rien ne part chez Meta, et aucun programme de Meta n'est charge, tant que le visiteur n'a pas appuye sur « Accepter ».
// Sans reponse ou apres « Refuser » : rien. Le choix est garde six mois dans le navigateur (cle lio_traceur). Le lien « Traceurs » du pied
// de page rouvre la barre pour changer d'avis. Pour tout couper : vider PIXEL ci-dessous et republier.
(function(){try{
 var PIXEL='2402296016841665',CLE='lio_traceur',SIX_MOIS=183*24*3600*1000;
 if(!PIXEL||/bot|crawl|spider|headless|preview|lighthouse/i.test(navigator.userAgent))return;
 if(!/(^|\.)lioris\.fr$|^localhost$|^127\.0\.0\.1$/.test(location.hostname))return;
 var charge=false;
 function lire(){try{var c=JSON.parse(localStorage.getItem(CLE)||'null');if(c&&c.t&&Date.now()-c.t<SIX_MOIS&&(c.c==='oui'||c.c==='non'))return c.c;}catch(e){}return '';}
 function garder(c){try{localStorage.setItem(CLE,JSON.stringify({c:c,t:Date.now()}));}catch(e){}}
 function charger(){if(charge)return;charge=true;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('set','autoConfig',false,PIXEL);   // pas de clics ni de contenu de page envoyes d'office
  window.fbq('init',PIXEL);window.fbq('track','PageView');}
 // Appele par le site a un moment precis (inscription envoyee). Ne fait rien sans accord.
 // email : celui de la personne qui s'inscrit, code par le programme de Meta avant l'envoi. Le choix est relu : un refus donne dans un autre onglet compte.
 window.lioTrace=function(nom,email){try{if(!charge||!window.fbq||lire()!=='oui')return;if(email)window.fbq('init',PIXEL,{em:String(email).trim().toLowerCase()});window.fbq('track',nom);}catch(e){}};
 function fermer(){var b=document.getElementById('lio-traceur');if(b)b.parentNode.removeChild(b);document.body.style.paddingBottom='';document.documentElement.style.scrollPaddingBottom='';}
 function barre(){if(document.getElementById('lio-traceur'))return;
  var s=document.createElement('style');
  s.textContent='#lio-traceur{position:fixed;left:0;right:0;bottom:0;z-index:50;background:#17203A;color:#FFFEFB;font:12.5px/1.35 Figtree,system-ui,sans-serif;padding:7px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 14px}'+
   '#lio-traceur a{color:#FFFEFB;text-decoration:underline}#lio-traceur span.b{display:flex;gap:8px}'+
   '#lio-traceur button{font:inherit;font-weight:600;min-width:120px;padding:8px 16px;border-radius:6px;border:1px solid #FFFEFB;background:#FFFEFB;color:#17203A;cursor:pointer}#lio-traceur button#lio-non{background:transparent;border:0;color:#C9CFE0;min-width:0;padding:8px 4px;font-weight:400;text-decoration:underline}';
  var d=document.createElement('div');d.id='lio-traceur';d.setAttribute('role','region');d.setAttribute('aria-label','Cookies');
  d.innerHTML='<span>Nous utilisons des cookies pour améliorer votre expérience. <a href="confidentialite.html">En savoir plus</a></span><span class="b"><button type="button" id="lio-non">Continuer sans accepter</button><button type="button" id="lio-oui">Accepter</button></span>';
  document.head.appendChild(s);document.body.appendChild(d);
  // la barre se pose au-dessus du bouton fixe de certaines pages, et laisse la place de lire le bas de la page
  var f=document.querySelector('.barre'),h=0;if(f&&getComputedStyle(f).position==='fixed'&&getComputedStyle(f).display!=='none')h=f.offsetHeight;
  d.style.bottom=h+'px';var t=(h+d.offsetHeight+8)+'px';document.body.style.paddingBottom=t;document.documentElement.style.scrollPaddingBottom=t;
  document.getElementById('lio-non').addEventListener('click',function(){garder('non');fermer();if(charge){try{window.fbq('consent','revoke');}catch(e){}['_fbp','_fbc'].forEach(function(n){['','; domain=.lioris.fr'].forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d;});});location.reload();}});
  document.getElementById('lio-oui').addEventListener('click',function(){garder('oui');fermer();charger();});}
 function lien(){if(document.getElementById('lio-traceur-lien'))return;
  // a cote du dernier lien du pied de page ; sans pied de page a liens, a la fin de la page
  var ls=document.querySelectorAll('footer a'),n=document.querySelector('footer nav')||(ls.length?ls[ls.length-1].parentNode:document.querySelector('footer')||document.body),sep=n.tagName!=='NAV';
  var a=document.createElement('a');a.id='lio-traceur-lien';a.href='#';a.textContent='Cookies';
  a.addEventListener('click',function(e){e.preventDefault();barre();document.getElementById('lio-oui').focus();});if(n===document.body){a.style.cssText='display:block;text-align:center;font-size:13px;padding:14px;color:inherit';}else if(sep)n.appendChild(document.createTextNode(' · '));n.appendChild(a);}
 function demarrer(){var c=lire();lien();if(c==='oui')charger();else if(c!=='non')barre();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',demarrer);else demarrer();
}catch(e){}})();
